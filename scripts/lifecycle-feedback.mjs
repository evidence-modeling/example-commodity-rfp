// Usage: node scripts/lifecycle-feedback.mjs SCORE_DIRECTORY FROZEN_PLAN
import {readFileSync,existsSync} from 'node:fs'
import {join} from 'node:path'
const [dir,plan]=process.argv.slice(2)
const read=name=>readFileSync(join(dir,name),'utf8')
const json=name=>existsSync(join(dir,name))?JSON.parse(read(name)):null
const results=Object.fromEntries(read('stages.txt').trim().split('\n').map(line=>line.split(' ')))
const feedback={}
function add(role,item){(feedback[role]??=[]).push(item)}
function failure(role,stage){
  const log=read(stage+'.log').replaceAll(dir,'<score>').replace(/(?:\/private)?\/var\/folders\/[^\s:]+/g,'<file>')
    .replace(/\/Users\/[^\s:]+/g,'<file>').trim().slice(0,1800)
  add(role,{stage,log})
}
for(const [stage,role] of [['java','Service'],['frontend','Client'],['self','Checks']]){
  if(Number(results[stage]))failure(role,stage)
}
for(const r of json('checks.json')??[])if(!r.pass)add('Service',{name:r.name,error:r.error,observation:r.trace.at(-1)})
for(const r of json('ui.json')??[])if(!r.pass)add('Client',{width:r.width,error:r.error,lastAction:r.events.at(-1)})
const regression=json('regression.json')
if(regression){
  const flows=JSON.parse(readFileSync(plan)).data.flows
  for(const group of regression.layers.business.checks){
    for(const d of group.defects??[]){
      if(!d.failed?.length && !(d.actual!=null && d.expected!==d.actual))continue
      const step=flows.find(f=>f.id===d.flow)?.steps.find(s=>s.occurrenceId===d.occurrenceId)
      if(!step)throw Error('Unknown failing step')
      add('Service',{flow:d.flow,occurrenceId:d.occurrenceId,role:step.actingRoleRef,
        expected:d.expected,actual:d.actual,assertions:d.failed?.map(({path,expected,actual})=>({path,expected,actual}))})
    }
  }
  for(const c of regression.layers.engineering.checks)if(c.status==='assertion_failed'){
    add(c.name==='frontend'?'Client':'Service',{name:c.name,failure:c.failure??c.reason})
  }
  for(const test of regression.layers.product.checks[0].cases??[])if(!test.passed)
    add(test.type==='api'?'Service':'Client',{id:test.id,title:test.title,passed:test.passed})
}
console.log(JSON.stringify(feedback,null,2))
