import {createRequire} from 'node:module'
import {randomUUID} from 'node:crypto'
import {writeFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const from = createRequire(resolve('frontend/package.json'))
const {chromium,expect}=from('@playwright/test')
const {createServer}=await import(pathToFileURL(from.resolve('vite')))
const [, , out, mode] = process.argv
process.chdir('frontend')
const server=await createServer({server:{port:0,strictPort:false}})
await server.listen()
const browser=await chromium.launch()
const results=[]
try {
  for(const width of mode==='build'?[1440,390]:[1280]) {
    const page=await browser.newPage({viewport:{width,height:900}})
    page.setDefaultTimeout(5500)
    const events=[]
    const button=name=>page.getByRole('button',{name,exact:true})
    const fill=(name,value)=>page.getByLabel(name,{exact:mode==='build'}).fill(value)
    const click=async name=>{events.push(name);await button(name).click()}
    async function post(name) {
      const [r]=await Promise.all([page.waitForResponse(r=>r.request().method()==='POST'),click(name)])
      expect(r.status(),name).toBe(201)
      const body=await r.json()
      events.push({id:body.id,path:new URL(r.url()).pathname})
      return body
    }
    const body=page.locator('body')
    try {
      await page.goto(server.resolvedUrls.local[0])
      if(mode==='change') await page.getByRole('link',{name:'询价与报价'}).click()
      await fill(mode==='build'?'货号':'订购货号','cotton-01')
      await fill('订购数量','12')
      await post(mode==='build'?'发起询价':'提交询价书')
      await click('供货方');await post('提交报价')
      if(mode==='change') await expect(body).toContainText(/截止.{0,12}前|到期前|不含截止/)
      await click('采购方')
      if(mode==='change') await expect(body).toContainText(/截止.{0,12}前|到期前|不含截止/)
      const order=await post(mode==='build'?'按报价签约':'按报价签署订单')
      expect(order.total_amount_minor).toBe(15000)
      async function switchOrder(role) {
        await click(role)
        if(mode==='change') {
          await page.getByRole('link',{name:'商品订单',exact:true}).click()
          const list=page.getByRole('region',{name:'订单列表'})
          if(await button('返回列表').isVisible()) await click('返回列表')
          await list.getByRole('button').filter({hasText:order.id}).click()
          await expect(page.getByRole('region',{name:'订单详情'})).toContainText(order.id)
        }
      }
      await switchOrder('供货方')
      await post('申请付款');await switchOrder('采购方')
      const proof='pay-'+randomUUID().slice(0,8), dispatch='ship-'+randomUUID().slice(0,8)
      await fill(mode==='build'?'支付流水号':'付款凭证编号',proof)
      await post('确认付款');await post('申请交付')
      if(mode==='change') await expect(body).toContainText(/含截止|含到期|截止.{0,8}(仍可|可以|允许|含)/)
      await switchOrder('供货方')
      if(mode==='change') {
        await expect(body).toContainText(/含截止|含到期|截止.{0,8}(仍可|可以|允许|含)/)
      } else {
        await fill('发货单号',dispatch);await fill('交付数量','12');await post('确认交付')
        await click('采购方');await post('申请开票');await click('供货方')
        const invoice=await post('确认开票')
        expect(invoice.invoiced_minor).toBe(15000);expect(invoice.invoice_number).toBeTruthy()
        for(const phase of ['before','after']) {
          if(phase==='after')await page.reload()
          for(const value of [proof,dispatch,invoice.invoice_number,'150.00'])await expect(body).toContainText(value)
        }
      }
      results.push({width,pass:true,events})
    } catch(e){results.push({width,pass:false,events,error:e.message});process.exitCode=1}
    await page.screenshot({path:out+'/'+width+'.png',fullPage:true});await page.close()
  }
} finally {await browser.close();await server.close()}
writeFileSync(out+'/ui.json',JSON.stringify(results,null,2))
console.log(results.map(r=>[r.width,r.pass,r.error?.slice(0,300)]))
