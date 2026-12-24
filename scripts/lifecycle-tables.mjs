import {readFileSync} from 'node:fs'
const data=JSON.parse(readFileSync(0))
const num=(n,d=2)=>n==null?'—':n.toFixed(d)
const pct=x=>x==null?'—':num(x*100,1)+'%'
const show=(...values)=>console.log('| '+values.map(x=>x??'—').join(' | ')+' |')
function table(cols){show(...cols);show(...cols.map(()=> '---'))}
const roleNames={Product:'产品',Service:'后端',Client:'前端',Checks:'验收'}
const costs=t=>[t.input_tokens,t.output_tokens,t.cache_read_tokens,t.cache_write_tokens,t.processed,num(t.knownEstimateUSD,6),num(t.estimatedUSD,6),num(t.actualUSD,6)]
const costCols=['非缓存输入','输出','缓存读','缓存写','总处理量','已知估算小计','完整估算 USD','实付 USD']
const repeat=data.pairs[0].experiment==='1/change'
const unit=repeat?'两对':'两题'
console.log('# 同门槛交付成本与过程记录\n\nA：SDD；B：SDD + Evidence。— 表示不可用或不适用；停止消耗包含未通过题，不是 Cost-to-Green。金额来自 Magpie 网关估算而非结算。'+(repeat?'两对均来自同一题，原试跑不参加本次合计。':'每组每题只做一次，不能据此推断总体收益。')+'\n')
table(['方式','成功','首轮非绿率','自主率',...costCols,'估算 CTG'])
for(const group of ['A','B']){
  const t=data[group];show(group,t.green+'/2',pct(t.firstFailureRate),pct(t.autonomousRate),...costs(t),num(t.estimatedCTG,6))
}
console.log(data.estimatedComparison?'\n'+unit+'合计估算 CTG（B−A）：'+num(data.estimatedComparison.difference,6)+' USD，'+pct(data.estimatedComparison.relative):'\n合计 CTG 不具备配对比较条件。')
for(const pair of data.pairs){
  const title=repeat?'实验三 · 第 '+pair.experiment.split('/')[0]+' 对':pair.experiment==='build'?'二 · 从零交付':'三 · 存量变更'
  console.log('\n## '+title+'\n')
  table(['组','终局','首轮交付 s','至绿 s','观察至停止 s','首次失败/12','首轮未通过率','修复 s','返工轮数','返工提交率','返工 Token 占比','自主','估算 CTG USD'])
  for(const t of [pair.A,pair.B])show(t.base,t.green?'绿':'未通过',num(t.rounds[0].spanSeconds),num(t.deliverySeconds),num(t.elapsedSeconds),pct(t.rounds[0].failedFraction),pct(t.rounds[0].nonPassFraction),num(t.repairSeconds),t.repairRounds,pct(t.reworkRate),pct(t.reworkTokenShare),t.autonomous?'是':'否',num(t.estimatedCTG,6))
  if(!pair.A.comparable||!pair.B.comparable)console.log('\n**反馈偏差：** 本题有返工反馈超出实际失败证据，终局不作方法归因。详见[报告](report.md)。')
  const delta=pair.estimatedComparison
  if(pair.tokenComparison)console.log('\n同题达到门槛的已记录处理量（B−A）：'+pair.tokenComparison.difference+' Token，'+pct(pair.tokenComparison.relative)+'。含缓存读，不等价于金额。')
  console.log(delta?'\n同题估算 CTG（B−A）：'+num(delta.difference,6)+' USD，'+pct(delta.relative)+'。\n':'\n质量或金额计量条件不全，不比较货币 CTG。\n')
  table(['判定','业务通过/失败/未跑','协议通过/117','额外浏览器通过','自测','并行度代理','重叠 s','阻塞岗秒','交接物','岗间消息','澄清','工具错误/调用','人工','代写','反馈岗位'])
  for(const t of [pair.A,pair.B])for(const r of t.rounds)show('['+r.id+']('+r.id+'/verdict.json)',[r.passed,r.failed,r.notRun].join('/'),r.protocolPassed,r.uiPassed,r.teamCheck==null?'未跑':r.teamCheck?'通过':'失败',num(r.parallelism),num(r.overlapSeconds),num(r.blockedRoleSeconds),r.handoffs,r.peerMessages,r.clarifications,r.toolErrors+'/'+r.tools,r.interventions,r.coordinatorEdits,r.feedback)
  console.log('\n首轮不带后缀，R1/R2 是新会话返工。未派发岗位不产生该轮请求。每个阶段有完整补丁、原始表及协调记录。\n')
  table(['轮次与原始记录','岗位','配对/请求','工具调用',...costCols])
  for(const t of [pair.A,pair.B]){
    for(const r of t.rounds){
      for(const [role,m] of Object.entries(r.byRole))show('['+r.id+']('+r.id+'/meter.json)',roleNames[role],m.matched+'/'+m.requests,m.tools,...costs(m))
      show('[代码]('+r.id+'/submission.patch) · [反馈]('+r.id+'/coordination.json)','本轮',r.matched+'/'+r.requests,r.tools,...costs(r))
    }
    show(t.base,'累计',t.matched+'/'+t.requests,t.tools,...costs(t))
  }
}
