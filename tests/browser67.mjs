import {integratedScenario} from './browser04.mjs'
const integration=process.argv.includes('--integration')
// Windows smoke test. Inject a synthetic night customer only in this Vite test server.
import {createServer} from 'vite'
import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
import {mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import assert from 'node:assert/strict'

const scenario = `
  useEffect(()=>{
    const s={...fresh(),day:8,dayResult:'win',items:catalog.map(x=>({...x,stock:2})),
      world64:{...newWorld(),choice:'both',nightDay:8,nightArrivals:1,home:'move2',location:'move2',moveDay:5,marketCycle:1}}
    const h=monsterVisitor(s,{uid:'night-test',gold:5000,phase:'wait',x:200,y:178,step:4},()=>.01)
    const products=officialGoods(s.day,shopRegion(s))
    const first=products.find(x=>x.icon===h.preference)
    const second=products.find(x=>x.icon===h.secondary)
    setStoryData(s)
    setScreen('shop')
    updateVisitors([h])
    setActiveId(h.uid)
    setItemId(first.id)
    setPrice(50)
    setModal('trade')
    const raise=setTimeout(()=>[...document.querySelectorAll('button')].find(b=>b.textContent.includes('가격 증가'))?.click(),180)
    const timer=setTimeout(()=>{
      const button=[...document.querySelectorAll('button')].find(b=>b.textContent.includes('포함 2개 판매'))
      if(!button){document.title='NO_BUNDLE';return}
      const amount=Number(button.textContent.match(/([0-9]+) G/)[1])
      if(amount!==50+stepFor(first.price,s.haggle)+initialSale(second,shopRegion(s))){document.title='RAISE_FAILED';return}
      button.click()
      setTimeout(()=>{
        const saved=load(false)
        document.title= saved?.gold===s.gold+amount && saved.soldCount===2 &&
          [first,second].every(v=>saved.items.find(x=>x.id===v.id)?.stock===1) &&
          saved.world64.marketCycle===1 && saved.world64.monsterSales===1 &&
          saved.party.length===0 && shopRegion(saved)===2 ? 'BUNDLE_OK':'SAVE_FAILED'
        if(document.title!=='BUNDLE_OK')return
        setModal('layout67')
        setTimeout(()=>{
          const click=label=>[...document.querySelectorAll('.layout67 button')].find(b=>b.textContent===label)?.click()
          click('게시판')
          setTimeout(()=>{
            click('장비')
            setTimeout(()=>{
              click('배치 저장')
              setTimeout(()=>{
                if(load(false)?.world64?.furniture?.[0]!=='board'||document.querySelector('.board')?.style.left!=='16px'){
                  document.title='LAYOUT_FAILED';return
                }
                document.title='LAYOUT_OK'
                setStoryData(v=>({...v,day:13,dayResult:null,world64:{...v.world64,exploring:true}}))
                setModal('world64')
                setTimeout(()=>{
                  const scene=document.querySelector('.field65-scene')
                  if(scene?.querySelector('path[d^="M"]')&&scene.querySelector('g[aria-label]'))document.title='FIELD_OK'
                },650)
              },180)
            },90)
          },90)
        },180)
      },350)
    },900)
    return ()=>{clearTimeout(raise);clearTimeout(timer)}
  },[])
`
const server=await createServer({server:{host:'127.0.0.1',port:5194},plugins:[{
  name:'night-test',enforce:'pre',
  transform(code,id){
    // Headless virtual time may skip animation frames while timers keep running.
    if(integration&&id.endsWith('/src/WorldWalk.jsx')){
      return 'const requestAnimationFrame=fn=>setTimeout(()=>fn(performance.now()),32),cancelAnimationFrame=clearTimeout;\n'+code
    }
    if(id.endsWith('/src/App.jsx')){
      if(integration){
        const source=integratedScenario.toString()
        return "import {markets} from './dealer67.js'\nimport {signs} from './signs.js'\nimport {sentries,FIELD_W,FIELD_H} from './field65.js'\n"+code.replace('  const state = data || fresh()',source.slice(source.indexOf('{')+1,source.lastIndexOf('}'))+'  const state = data || fresh()')
      }
      return code.replace('  const state = data || fresh()',scenario+'  const state = data || fresh()')
    }
  }
}]})
await server.listen()
try{
  const chrome=process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe'
  const {stdout}=await promisify(execFile)(chrome,['--headless',process.argv.includes('--mobile')?'--window-size=420,860':'--window-size=1440,800','--disable-gpu','--disable-background-networking',
    '--no-first-run','--user-data-dir='+mkdtempSync(join(tmpdir(),'last-shop-67-')),
    integration?'--virtual-time-budget=35000':'--virtual-time-budget=4500','--dump-dom',server.resolvedUrls.local[0]],
    {windowsHide:true,timeout:55000,maxBuffer:12000000})
  assert.equal(stdout.match(/<title>(.*?)<\/title>/)?.[1],integration?'INTEGRATION_OK':'FIELD_OK')
  console.log(integration?'PASS relocation, tool, merchant, guard, HUD, night rollover, demon succession':'PASS monster bundle, stock, income, save reload, layout, field')
}finally{await server.close()}
