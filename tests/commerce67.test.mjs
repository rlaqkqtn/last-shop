import assert from 'node:assert/strict'
import {test} from 'node:test'
import {newWorld,relocate} from '../src/world64.js'
import {shopRegion} from '../src/shopRegion67.js'
import {officialGoods,demandPool,regionAllows} from '../src/marketRules.js'
import {cartQuote} from '../src/adventure.js'
import {sellOldStock} from '../src/world53.js'
import {monsterVisitor,bundleQuote,extraOffer} from '../src/monster67.js'
import {acceptsItem} from '../src/visitors.js'
import {discoverMarket,markets,connected} from '../src/dealer67.js'
import {nextDayState} from '../src/transactions.js'
import {serviceNear,spawnAt,fieldBlocked,buildings} from '../src/field65.js'
const base={day:6,region:0,rent:150,gold:5000,world64:newWorld(),equipment:{},orders:[],lootItems:[],party:[]}
const stock=(region,day=11)=>officialGoods(day,region).map(x=>({...x,stock:2}))
test('all three moves, restored saves, old stock and PC delivery use one catalogue',()=>{
  const ids=new Set()
  for(const home of ['move1','move2','central']){
    const s=JSON.parse(JSON.stringify(relocate({...base,items:stock(0),world64:{...newWorld(),pledged:true,faction:home==='move1'?'kingdom':home==='move2'?'demon':'neutral',location:home}},home)))
    const r=shopRegion(s)
    assert.equal(r,home==='move1'?1:home==='move2'?2:3)
    assert.equal(s.region,0)
    assert.equal(s.rent,150)
    const old=s.items.find(x=>x.icon==='icon-sword')
    const next=stock(r).find(x=>x.icon===old.icon)
    ids.add(next.id)
    assert.ok(!regionAllows(old,r))
    assert.deepEqual(cartQuote(s,{[old.id]:1,[next.id]:2},false).lines.map(x=>x.id),[next.id])
    assert.equal(sellOldStock(s,old.id).items.find(x=>x.id===old.id).stock,0)
    assert.equal(old.stock,2)
  }
  assert.equal(ids.size,3)
})
test('night orders stay within job, unlocks, stock and gold',()=>{
  let seed=13
  const rng=()=>((seed=seed*16807%2147483647)/2147483647)
  const preferences=new Set(),jobs=new Set(),names=new Set()
  for(const home of ['home','move1','move2','central']){
    const s={...base,day:26,world64:{...newWorld(),home,moveDay:5}}
    const region=shopRegion(s)
    s.items=stock(region,26)
    for(let i=0;i<100;i++){
      const h=monsterVisitor(s,{gold:300},rng)
      const item=s.items.find(x=>x.icon===h.preference)
      assert.ok(acceptsItem(h,item))
      preferences.add(h.preference); jobs.add(h.job); names.add(h.name)
      if(!h.secondary)continue
      assert.ok(demandPool(26,region,5).includes(h.secondary))
      const extra=extraOffer(s,h,item,1)
      assert.ok(extra && extra.id!==item.id)
      const over=bundleQuote(s,h,item,h.gold)
      assert.equal(over.id,extra.id)
      assert.equal(over.affordable,false)
      assert.equal(extraOffer(s,h,item,h.gold),null)
      assert.equal(extraOffer({...s,items:[item]},h,item,1),null)
    }
  }
  assert.ok(preferences.size>5 && jobs.size>5 && names.size===3)
})
test('fifth workday resets the tunnel and rest discovery survives reload',()=>{
  let s={...base,world64:{...newWorld(),home:'move2',location:'move2'},day:5,tunnelFund:500,tunnelOpen:true}
  for(let d=5;d<=12;d++){
    s=nextDayState({...s,dayResult:'win'},x=>x,()=>.99)
    assert.equal(s.day,d+1)
    assert.equal(s.tunnelOpen,d!==5&&d!==12)
    if(d===5)s=discoverMarket(s,'food')
    s=JSON.parse(JSON.stringify(s))
    assert.equal(s.world64.marketCycle,d===12?2:1)
    if(d<12)assert.ok(s.tunnelOpen)
  }
  assert.equal(s.tunnelFund,0)
  assert.equal(discoverMarket({...s,day:15},'food').tunnelOpen,false)
})
test('initial market stays in the alley; all remote merchants can be rediscovered',()=>{
  const homeMarket=buildings.find(b=>b.area==='home'&&b.service==='bazaar')
  const initial={...base,day:8,tunnelOpen:true,world64:{...base.world64,marketCycle:1}}
  assert.equal(serviceNear(initial,[homeMarket.x,homeMarket.y+homeMarket.h/2+17]).service,'bazaar')
  assert.deepEqual(markets(initial),[])
  for(const home of ['move1','move2','central']){
    const s={...base,day:13,world64:{...newWorld(),home,location:home}}
    let saved=discoverMarket(discoverMarket(s,'gear'),'used')
    assert.equal(connected(JSON.parse(JSON.stringify(saved))).length,2)
    const targets=Array.from({length:13}).flatMap((_,i)=>{
      const state={...s,world64:{...s.world64,marketCycle:i}}
      const stalls=markets(state)
      assert.equal(new Set(stalls.map(d=>d.x+','+d.y)).size,6)
      for(const d of stalls)assert.equal(serviceNear(state,[d.x,d.y]).id,d.id)
      return stalls.map(d=>[d.x,d.y])
    })
    const queue=[spawnAt(s)],seen=new Set()
    for(let i=0;i<queue.length&&targets.length;i++){
      const [x,y]=queue[i]
      for(let k=targets.length-1;k>=0;k--)if(Math.hypot(x-targets[k][0],y-targets[k][1])<24)targets.splice(k,1)
      for(const [a,b] of [[x+12,y],[x-12,y],[x,y+12],[x,y-12]]){
        const key=a+','+b
        if(seen.has(key))continue
        seen.add(key)
        if(!fieldBlocked(s,[a,b]))queue.push([a,b])
      }
    }
    assert.deepEqual(targets,[],home)
  }
})
