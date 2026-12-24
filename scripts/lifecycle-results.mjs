import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

const repeat=process.argv[2]==='--repeat'
const demand=process.argv[2]==='--demand'
const triad=demand||process.argv[2]==='--triad'
const root=fileURLToPath(new URL('../docs/experiment/lifecycle/',import.meta.url))+(demand?'demand/':triad?'triad/':repeat?'repeat/':'')
const json=path=>JSON.parse(readFileSync(root+path))
const roles=['Product','Service','Client','Checks']
const tokens=['input_tokens','output_tokens','cache_read_tokens','cache_write_tokens']
const sum=xs=>xs.reduce((a,b)=>a+b,0)
const ratio=(a,b)=>b?a/b:null
const money=n=>n==null?null:Math.round(n*1e6)/1e6
const allSum=xs=>xs.every(Number.isFinite)?sum(xs):null
const fingerprints=new Set(),toolIds=new Set(),sessions=new Set()
const unique=(set,id)=>{assert.ok(id&&!set.has(id),id);set.add(id)}
function aggregate(rows){
  const count=k=>sum(rows.map(r=>r[k]))
  const measured=Object.fromEntries(tokens.map(k=>[k,count(k)]))
  const knownEstimateUSD=money(count('knownEstimateUSD'))
  const estimatedUSD=money(allSum(rows.map(r=>r.estimatedUSD)))
  const actualUSD=null // No settlement field in the local gateway export.
  return {...measured,processed:sum(Object.values(measured)),requests:count('requests'),matched:count('matched'),
    gatewayOnly:count('gatewayOnly'),missingPrices:count('missingPrices'),
    tools:count('tools'),toolErrors:count('toolErrors'),toolErrorRate:ratio(count('toolErrors'),count('tools')),
    knownEstimateUSD,estimatedUSD,actualUSD}
}
function roleUsage(d){
  unique(sessions,d.gatewaySession)
  const requests=d.requests
  assert.ok(requests.length)
  for(const r of requests){
    assert.ok(tokens.every(k=>Number.isSafeInteger(r[k])&&r[k]>=0))
    assert.equal(sum(tokens.map(k=>r[k])),r.total_tokens)
    if(r.magpie){
      assert.ok(Math.abs(Date.parse(r.magpie.time)-r.startMs)<=2000)
      for(const k of tokens)assert.equal(String(r[k]),r.magpie[k])
    }
  }
  const linked=requests.map(r=>r.magpie).filter(Boolean)
  const gateway=[...linked,...d.unmatchedGateway]
  for(const g of gateway)unique(fingerprints,g.fingerprint)
  const prices=gateway.map(g=>g.cost_usd==null?null:Number(g.cost_usd))
  const complete=linked.length===requests.length&&!d.unmatchedGateway.length
  const tools=d.tools
  for(const t of tools)unique(toolIds,t.id)
  const usage=aggregate([{...Object.fromEntries(tokens.map(k=>[k,sum(requests.map(r=>r[k]))])),
    requests:requests.length,matched:linked.length,knownEstimateUSD:sum(prices.filter(Number.isFinite)),
    gatewayOnly:d.unmatchedGateway.length,missingPrices:prices.filter(x=>x==null).length,
    estimatedUSD:complete?allSum(prices):null,tools:tools.length,toolErrors:tools.filter(t=>t.error).length}])
  return {...usage,byTool:Object.fromEntries([...Map.groupBy(tools,t=>t.tool)].map(([k,v])=>[k,{calls:v.length,errors:v.filter(t=>t.error).length}]))}
}
function timeStats(data,aliases={}){
  const ticks=[],handoffs=new Set(),questions=new Set()
  let start=Infinity,end=0,known=true
  for(const [role,d] of Object.entries(data)){
    for(const r of d.requests){
      assert.ok(Number.isFinite(r.duration)&&r.duration>=0)
      const stop=r.startMs+r.duration
      ticks.push([r.startMs,role,1,0],[stop,role,-1,0]);start=Math.min(start,r.startMs);end=Math.max(end,stop)
    }
    const blocks=new Set()
    if(!d.events)known=false
    for(const e of d.events??[]){
      if(e.type==='handoff')handoffs.add(e.id)
      if(e.type==='clarification')questions.add(aliases[e.id]??e.id)
      if(e.type==='block'||e.type==='unblock'){
        const open=e.type==='block'
        assert.equal(blocks.has(e.id),!open)
        if(open)blocks.add(e.id);else blocks.delete(e.id)
        ticks.push([Date.parse(e.at),role,0,open?1:-1])
      }
    }
  }
  let last=start,busy=0,overlap=0,blocked=0
  const state=Object.fromEntries(roles.map(k=>[k,[0,0]]))
  ticks.push([end,'Product',0,0])
  for(const [at,key,active,block] of ticks.sort((a,b)=>a[0]-b[0])){
    const dt=Math.max(0,Math.min(end,at)-last),values=Object.values(state)
    const n=values.filter(([a,b])=>a>0&&!b).length
    busy+=dt*n;blocked+=dt*values.filter(([,b])=>b>0).length
    if(n>=2)overlap+=dt
    state[key][0]+=active;state[key][1]+=block;last=Math.max(last,at)
  }
  return {start,end,spanSeconds:(end-start)/1000,parallelism:busy/(end-start),overlapSeconds:overlap/1000,
    blockedRoleSeconds:known?blocked/1000:null,unclosedBlocks:Object.values(state).some(([,n])=>n>0),
    handoffs:known?handoffs.size:null,clarifications:known?questions.size:null}
}
function round(id){
  const data=json(id+'/meter.json'),events=json(id+'/coordination.json'),verdict=json(id+'/verdict.json')
  const byRole=Object.fromEntries(Object.entries(data).map(([k,d])=>[k,roleUsage(d)]))
  if(!id.includes('-R'))assert.deepEqual(Object.keys(data).sort(),roles.slice().sort())
  if(triad){
    assert.ok(Object.keys(data).length && Object.keys(data).every(role=>roles.includes(role)))
    if(id.includes('-R'))assert.deepEqual(Object.keys(events.feedback).sort(),Object.keys(data).sort())
    assert.equal(events.isolationViolation,false,'隔离未核对或有违规：不计为三组对照')
    assert.deepEqual(json(id+'/audit.json').feedback,json(id+'/feedback.json'))
  }
  if(demand){
    const keys={Service:'backend',Client:'frontend',Product:'product',Checks:'acceptance'}
    const reads=json(id+'/reads.json')
    const assisted=id.split('/')[1].split('-')[1]==='C'
    assert.ok(Array.isArray(reads) && (assisted || !reads.length))
    assert.deepEqual(Object.keys(events.toolBoundary).sort(),Object.keys(data).sort())
    for(const [role,usage] of Object.entries(byRole)){
      const calls=events.toolBoundary[role]
      assert.deepEqual(calls.map(c=>c.id).sort(),data[role].tools.map(t=>t.id).sort())
      const entries=reads.filter(row=>row.role===keys[role])
      const queries=calls.filter(c=>c.query).map(c=>c.query)
      assert.deepEqual(queries,entries.map(({key,page})=>({key,page})))
      if(assisted)assert.ok(entries.some(row=>row.ok && row.key==='start'))
      usage.retrievals=entries.length
      usage.returnedBytes=sum(entries.map(row=>row.bytes))
      usage.failedReads=entries.filter(row=>!row.ok).length
    }
    assert.equal(sum(Object.values(byRole).map(m=>m.retrievals)),reads.length)
  }
  const time=timeStats(data,events.clarificationAliases),change=triad||repeat||id.startsWith('change')
  assert.ok(Date.parse(verdict.at)>=time.end)
  const checks=verdict.business,ui=verdict.ui
  assert.equal(checks.length,12);assert.equal(new Set(checks.map(c=>c.name)).size,12)
  const failed=checks.filter(c=>c.pass===false).length,passed=checks.filter(c=>c.pass===true).length
  const green=time.spanSeconds<=4500&&passed===12&&verdict.java&&verdict.frontend&&verdict.deliverables&&
    ui.length===(change?1:2)&&ui.every(x=>x.pass)&&(!change||(verdict.legacy&&verdict.regression))
  return {id,green,at:verdict.at,passed,failed,notRun:12-passed-failed,failedFraction:failed/12,nonPassFraction:1-passed/12,
    uiPassed:ui.filter(x=>x.pass).length,protocolPassed:verdict.protocolPassed,teamCheck:verdict.self,
    interventions:events.human.length,coordinatorEdits:events.coordinatorEdits.length,feedback:Object.keys(events.feedback).length,
    feedbackDeviation:events.feedbackDeviation??null,
    peerMessages:sum(Object.values(data).map(d=>d.tools.filter(t=>t.peer&&t.peer!=='Main').length)),
    coordinatorContacts:sum(Object.values(data).map(d=>d.tools.filter(t=>t.peer==='Main').length)),
    ...time,byRole,...aggregate(Object.values(byRole))}
}
function trial(base){
  const rounds=[round(base)]
  for(const n of [1,2]){
    const id=base+'-R'+n
    if(!existsSync(root+id))continue
    assert.equal(rounds.length,n);assert.ok(!rounds.at(-1).green)
    const previous=rounds.at(-1)
    if(triad)assert.deepEqual(json(id+'/coordination.json').feedback,json(previous.id+'/feedback.json'))
    const next=round(id);assert.ok(next.start>=Date.parse(previous.at));rounds.push(next)
  }
  const first=rounds[0],last=rounds.at(-1),green=Boolean(last.green),totals=aggregate(rounds)
  const elapsedSeconds=(Date.parse(last.at)-first.start)/1000
  const comparable=rounds.every(r=>!r.feedbackDeviation)
  const autonomous=green&&rounds.every(r=>!r.interventions&&!r.coordinatorEdits)
  return {base,green,autonomous,comparable,firstGreen:!!first.green,elapsedSeconds,deliverySeconds:green?elapsedSeconds:null,
    repairSeconds:!first.green&&green?(Date.parse(last.at)-Date.parse(first.at))/1000:null,
    repairRounds:rounds.length-1,reworkRate:(rounds.length-1)/rounds.length,
    reworkTokenShare:ratio(totals.processed-first.processed,totals.processed),...totals,
    tokensToGreen:green?totals.processed:null,estimatedCTG:green?totals.estimatedUSD:null,actualCTG:null,rounds}
}
function compare(a,b,key='estimatedCTG'){
  if(!a.comparable||!b.comparable||a[key]==null||b[key]==null)return null
  const difference=money(b[key]-a[key])
  return {difference,relative:ratio(difference,a[key])}
}
function comparisons(trials){
  return ['BA','CA','CB'].map(([to,from])=>{
    const a=trials[from],b=trials[to]
    return {to,from,estimatedCTG:compare(a,b),tokens:compare(a,b,'tokensToGreen'),seconds:compare(a,b,'deliverySeconds')}
  })
}
function threeGroups(prefix){
  const trials=Object.fromEntries(['A','B','C'].map(group=>[group,trial(prefix+'change-'+group)]))
  for(const t of Object.values(trials)){
    const last=t.rounds.at(-1)
    if(!t.green && t.repairRounds<2)assert.deepEqual(json(last.id+'/feedback.json'),{},'仍有可派发的实测反馈')
  }
  return {trials,comparisons:comparisons(trials)}
}
if(demand){
  const cohorts=[threeGroups('1/'),threeGroups('2/')]
  const totals=Object.fromEntries(['A','B','C'].map(group=>{
    const runs=cohorts.map(c=>c.trials[group])
    const successes=runs.filter(t=>t.green).length
    return [group,{...aggregate(runs),successes,comparable:runs.every(t=>t.comparable),
      firstFailureRate:runs.filter(t=>!t.firstGreen).length/runs.length,
      autonomousRate:runs.filter(t=>t.autonomous).length/runs.length,
      tokensToGreen:allSum(runs.map(t=>t.tokensToGreen)),deliverySeconds:allSum(runs.map(t=>t.deliverySeconds)),
      estimatedCTG:money(allSum(runs.map(t=>t.estimatedCTG)))}]
  }))
  console.log(JSON.stringify({cohorts,totals,comparisons:comparisons(totals)},null,2))
}else if(triad){
  console.log(JSON.stringify(threeGroups(''),null,2))
}else{
const pairs=(repeat?['1/change','2/change']:['build','change']).map(experiment=>{
  const A=trial(experiment+'-A'),B=trial(experiment+'-B')
  return {experiment,A,B,estimatedComparison:compare(A,B),tokenComparison:compare(A,B,'tokensToGreen')}
})
function combined(group){
  const trials=pairs.map(p=>p[group]),ok=trials.filter(t=>t.green).length
  return {...aggregate(trials),comparable:trials.every(t=>t.comparable),green:ok,successRate:ok/trials.length,firstFailureRate:trials.filter(t=>!t.firstGreen).length/trials.length,
    autonomousRate:trials.filter(t=>t.autonomous).length/trials.length,
    tokensToGreen:allSum(trials.map(t=>t.tokensToGreen)),estimatedCTG:money(allSum(trials.map(t=>t.estimatedCTG))),actualCTG:null}
}
const A=combined('A'),B=combined('B')
console.log(JSON.stringify({A,B,estimatedComparison:compare(A,B),tokenComparison:compare(A,B,'tokensToGreen'),pairs},null,2))
}
