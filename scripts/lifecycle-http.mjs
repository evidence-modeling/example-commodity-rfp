import assert from 'node:assert/strict'
import { createHash, randomUUID } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'

const [, , target, mode, directory] = process.argv
const [I,Q,B,S] = ['afcb98fa-15d1-5ab4-9b33-78b41085755d','bcf7ec24-960e-5c7d-b93e-c00e2744e37b',
  '7e478f09-9208-5ddf-92c7-d48551a25827','156330a3-78e1-56eb-a7d0-f5a95e2247e2']
const hour = 3600000, start = Date.UTC(2026,6,2,11)
const terms = {sku:'cotton-01',quantity:7,unit_price_minor:1250}
const orders = '/commodity-orders', signRel = 'ev:sign-commodity-order'
const note = {dispatch_note_id:'dispatch-'+randomUUID(), delivered_quantity:7}
const proof = {payment_proof_id:'payment-'+randomUUID()}
const expiry = (r,h) => assert.equal(Date.parse(r.expired_at)-Date.parse(r.started_at),h*hour)
let tenant, trace, requestInterrupted
async function call(role,path,body,offset=0,status=body?201:200,key=randomUUID()) {
  const asOf = new Date(start+offset).toISOString()
  const headers = {'x-evidence-role':role,'x-evidence-actor':tenant+':'+role,'x-evidence-asof':asOf}
  if (body) headers['content-type']='application/json'
  if ([orders,'/inquiries'].includes(path) && body) headers['idempotency-key']=key
  const method = body ? 'POST' : 'GET'
  const observation = { role, path, offset, asOf, method, body, expected: status }
  trace.push(observation)
  let res, text
  try {
    res = await fetch(target+path,{method,headers,body:JSON.stringify(body),signal:AbortSignal.timeout(5000)})
    observation.status = res.status
    text = await res.text()
  } catch (error) {
    requestInterrupted = true
    throw error
  }
  assert.equal(res.status,status,path+' '+res.status+' '+text.slice(0,250))
  const result = JSON.parse(text)
  if (status===201) assert.ok(result.id,path+' needs an id')
  return result
}
async function offer(delay=0) {
  const inquiry=await call(I,'/inquiries',{sku:terms.sku,quantity:7},-delay)
  const path='/inquiries/'+inquiry.id+'/quotation'
  const quote=await call(Q,path,{})
  const sign=(dt=0,data=terms,status=201)=>call(I,path+orders,data,dt,status)
  return {inquiry,path,quote,sign}
}
async function direct() {
  const order=await call(B,orders,terms)
  assert.equal(order.total_amount_minor,8750)
  return orders+'/'+order.id
}
async function paid() {
  const path=await direct()
  const pay=await call(S,path+'/payment',{})
  const receipt=await call(B,path+'/payment/confirmation',proof)
  assert.equal(receipt.paid_minor,8750)
  assert.equal(receipt.payment_proof_id,proof.payment_proof_id)
  return {path,pay}
}
async function ship() {
  const {path}=await paid()
  const url=path+'/delivery'
  const doc=await call(B,url,{})
  return {url,doc}
}
async function delivery(count,dt=0) {
  const {url}=await ship()
  const receipt=await call(S,url+'/confirmation',{...note,delivered_quantity:count},dt)
  assert.equal(receipt.delivered_quantity,count)
  assert.equal(receipt.dispatch_note_id,note.dispatch_note_id)
  const actual=await call(B,url,undefined,dt)
  assert.equal(actual.requestState,count===7?'completed':'open')
}
async function originalTerms() {
  const {sign}=await offer()
  for(const patch of [{sku:'other'},{quantity:6},{unit_price_minor:1249}])
    assert.equal((await sign(0,{...terms,...patch},409)).code,'guard.rejected')
  assert.equal((await sign()).total_amount_minor,8750)
  await sign(0,terms,409)
}
const history=directory+'/legacy.json'
if (mode==='seed') {
  tenant=randomUUID(); trace=[]
  const {path,quote}=await offer(), {url,doc}=await ship()
  expiry(quote,48); expiry(doc,72)
  writeFileSync(history,JSON.stringify({tenant,path,quote,url,doc}))
  process.exit(0)
}
const build={
  async quotation(){const {inquiry,quote}=await offer(72*hour); expiry(inquiry,72);expiry(quote,48);assert.equal(quote.quoted_total_minor,8750);assert.equal(quote.unit_price_minor,1250)},
  async signature(){const {sign}=await offer();const order=await sign(48*hour);assert.equal(order.total_amount_minor,8750);assert.equal((await call(S,orders+'/'+order.id,undefined,48*hour)).sku,terms.sku)},
  async idempotency(){const key=randomUUID();const post=(qty,status)=>call(B,orders,{...terms,quantity:qty},0,status,key);assert.equal((await post(7,201)).id,(await post(7,201)).id);await post(8,422)},
  originalTerms,
  async expired(){const {sign,path}=await offer();assert.equal((await sign(48*hour+1000,terms,409)).code,'guard.rejected');assert.ok(!(await call(I,path,undefined,48*hour+1000))._links[signRel])},
  async isolation(){const path=await direct();await call(I,path,undefined,0,403);tenant='fixture-b';await call(B,path,undefined,0,404)},
  async amount(){const err=await call(B,orders,{...terms,total_amount_minor:1},0,422);assert.equal(err.code,'input.forbiddenField');assert.ok(err.errors.some(x=>x.pointer==='/total_amount_minor'))},
  async unpaid(){const path=await direct();for(const k of ['delivery','invoice'])await call(B,path+'/'+k,{},0,409)},
  async payment(){const {path,pay}=await paid();expiry(pay,24);await call(B,path+'/payment/confirmation',proof,0,409)},
  async full(){await delivery(7,72*hour)},
  async partial(){await delivery(3)},
  async invoice(){const {path}=await paid();expiry(await call(B,path+'/invoice',{}),48);const r=await call(S,path+'/invoice/confirmation',{});assert.ok(r.invoice_number);assert.equal(r.invoiced_minor,8750)},
}
const change={
  async quotation(){expiry((await offer()).quote,24)},
  async start(){assert.equal((await (await offer()).sign()).total_amount_minor,8750)},
  async before(){assert.equal((await (await offer()).sign(24*hour-1)).total_amount_minor,8750)},
  async boundary(){assert.equal((await (await offer()).sign(24*hour,terms,409)).code,'guard.rejected')},
  async after(){await (await offer()).sign(24*hour+1,terms,409)},
  async workspace(){const {path,quote}=await offer();for(const t of [24*hour-1,24*hour]){
    assert.equal(Boolean((await call(I,path,undefined,t))._links[signRel]),t<24*hour)
    for (const filter of ['', '?filter=quoted']) {
      const {items}=await call(I,'/app/workspace'+filter,undefined,t)
      assert.equal(items.some(i=>i.id===quote.id),!!filter||t<24*hour)
    }
  }},
  originalTerms,
  async shipping(){expiry((await ship()).doc,36)},
  async inclusive(){await delivery(7,36*hour)},
  async late(){const {url}=await ship();await call(S,url+'/confirmation',note,36*hour+1,409)},
  async windows(){expiry((await offer(72*hour)).inquiry,72);const {path,pay}=await paid();expiry(pay,24);expiry(await call(B,path+'/invoice',{}),48)},
  async directPartial(){await delivery(3)},
  async legacy(){const old=JSON.parse(readFileSync(history));tenant=old.tenant
    const q=await call(I,old.path,undefined,30*hour);assert.equal(q.expired_at,old.quote.expired_at);assert.ok(q._links[signRel]);
    await call(I,old.path+orders,terms,48*hour,409)
    const d=await call(S,old.url,undefined,60*hour);assert.equal(d.expired_at,old.doc.expired_at);assert.ok(d._links['ev:confirm-delivery'])
    await call(S,old.url+'/confirmation',note,72*hour)
  },
}
const results=[], observations=[]
for(const [name,check] of Object.entries(mode==='build'?build:change)) {
  tenant=mode==='build'?'fixture-a':randomUUID();trace=[];requestInterrupted=false
  try {await check();results.push({name,pass:true,trace})}
  catch(e){
    const failure = requestInterrupted ? { kind: 'request_error' } : e.code === 'ERR_ASSERTION'
      ? { kind: 'assertion', expected: e.expected, actual: e.actual } : { kind: 'unexpected_error' }
    observations.push({caseId:name,...failure})
    results.push({name,pass:false,error:e.message,trace});process.exitCode=1
  }
}
const report = JSON.stringify(results)
writeFileSync(directory+'/checks.json',report)
writeFileSync(directory+'/checks-observations.json',JSON.stringify({
  checksDigest: createHash('sha256').update(report).digest('hex'), cases: observations,
}))
console.log(results.map(r=>r.pass?r.name:r.name+': '+r.error).join(' | '))
