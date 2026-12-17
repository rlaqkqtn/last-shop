import test from 'node:test'
import assert from 'node:assert/strict'
import {newWorld,relocate,world,weekendTick,skipRest,workTick,workSeconds,isNight,REST_END} from '../src/world64.js'
import {districts,guardLine,wallAt,rememberNPC} from '../src/districts.js'
import {guardPosition,guardNear,sentries,fences,fieldBlocked,homeServiceNPCs,localNear,PATHS,doorOf,spawnAt,stepField,fieldNPCs,trees,buildings,fenceSegments} from '../src/field65.js'
import {signs,signNear} from '../src/signs.js'
import {rollWedding,attendWedding} from '../src/town.js'
import {ageLoot,lootCount} from '../src/loot.js'
import {restAdvance,nextDayState} from '../src/transactions.js'
import {markets,discoverMarket,connected,marketRollover} from '../src/dealer67.js'
import {shopRegion} from '../src/shopRegion67.js'
const base={day:6,world64:newWorld(),rating:4,gold:2700,rent:150,orders:[],lootItems:[],party:[]}
const inTown=(home,day)=>({...base,day,world64:{...newWorld(),home,location:home}})
test('residential gates block every workday and the entire outer boundary, not rest days',()=>{
  for(const id of districts){
    const f=fences.find(v=>v.id===id)
    for(const day of [1,2,3,4,5,6,7,8]){
      const s=inTown(id,day),locked=(day-1)%7<5
      assert.ok(!fieldBlocked(s,spawnAt(s)))
      for(const g of sentries.filter(g=>g.area===id)){
        assert.equal(guardPosition(s,g)===g.post,locked)
        assert.equal(fieldBlocked(s,g.post),locked,g.id+' on '+day)
        assert.equal(guardNear(s,guardPosition(s,g))?.area,id)
      }
      if(!locked)continue
      for(let x=f.left;x<=f.right;x+=3)for(const y of [f.top,f.bottom])assert.ok(fieldBlocked(s,[x,y]))
      for(let y=f.top;y<=f.bottom;y+=3)for(const x of [f.left,f.right])assert.ok(fieldBlocked(s,[x,y]))
      assert.deepEqual(stepField(s,[f.x,f.bottom-14],0,1,.05),[f.x,f.bottom-14])
    }
  }
  assert.equal(new Set([1,2,3,6].map(day=>guardLine({...base,day}))).size,4)
  assert.match(guardLine({...base,world64:{restElapsed:300}}),/너무 늦게/)
})
test('independent residents stay in their own towns after both moves and save restore',()=>{
  const all=homeServiceNPCs(base)
  assert.equal(new Set(all.map(n=>n.id)).size,all.length)
  const old=all.find(n=>n.id==='local-walker')
  for(const home of ['move1','move2','central']){
    const site={...base,world64:{...newWorld(),pledged:true,faction:home==='move1'?'kingdom':home==='central'?'neutral':'demon',location:home}}
    const agent=all.find(n=>n.area===home&&n.role==='agent')
    assert.equal(localNear(site,[agent.x,agent.y]).id,agent.id)
    const moved=JSON.parse(JSON.stringify(relocate(rememberNPC(site,old),home)))
    assert.equal(moved.gold,1800)
    assert.equal(shopRegion(moved),home==='move1'?1:home==='central'?3:2)
    assert.equal(world(moved).residents[old.id].visits,1)
    const current=homeServiceNPCs(moved)
    for(const n of all){
      const same=current.find(v=>v.id===n.id)
      if(n.role==='agent'){assert.equal(same,undefined);continue}
      assert.deepEqual([same.name,same.area,same.sprite],[n.name,n.area,n.sprite])
    }
    assert.match(current.find(n=>n.id===old.id).line,/이사/)
    assert.equal(relocate(moved,home==='move1'?'move2':'move1'),moved)
  }
  for(const role of ['hero','wedding']){
    const n=all.find(n=>n.area==='kingdom'&&n.role===role)
    assert.ok(!fieldBlocked(base,[n.x,n.y]))
    assert.equal(localNear(base,[n.x,n.y]).id,n.id)
  }
})
test('readable signs stand clear of structures, trees and residents',()=>{
  for(const id of ['place-home','place-move1','place-move2','place-central','place-kingdom','place-castle','place-tree','place-witch','lake-west','lake-east','fork-0'])assert.ok(signs.some(s=>s.id===id))
  for(const n of signs){
    const p=[n.x,n.y+21]
    assert.equal(signNear(p).id,n.id)
    assert.ok(!fieldBlocked(inTown('move1',6),p),n.id)
    for(const b of buildings)assert.ok(Math.abs(n.x-b.x)>b.w/2+39||Math.abs(n.y-b.y)>b.h/2+48)
    for(const {p:[x,y,a,b]} of fenceSegments)assert.ok(n.x<x-40||n.x>a+40||n.y<y-30||n.y>b+60)
    for(const v of [...trees,...fieldNPCs,...homeServiceNPCs(base)])assert.ok(Math.abs(n.x-v.x)>=60||Math.abs(n.y-v.y)>=73)
  }
})
test('permanent pig divider survives tree removal, both original royal roads stay open',()=>{
  const s=inTown('move1',6)
  s.world64.felled=Object.fromEntries(trees.map(t=>[t.id,{day:6}]))
  for(const p of [[200,3040],[822,3010],[896,2000]]){
    assert.ok(wallAt(p))
    assert.ok(fieldBlocked(s,p))
  }
  for(const id of ['pig','carrot']){
    const route=PATHS.find(e=>e.a==='kingdom'&&e.b===id)
    for(const p of route.samples)assert.ok(!fieldBlocked(s,p),id+' '+p)
  }
})
test('workday and weekend nights are 240 seconds, clock ticks cannot advance twice',()=>{
  let s={...base,day:2,dayResult:'win'}
  for(let i=0;i<240;i++)s=workTick(s,2)
  assert.equal(workSeconds(s),240)
  assert.equal(workTick(s,2),s)
  const advance=x=>nextDayState(x,v=>v,()=>.99)
  const next=advance(s)
  assert.equal(workTick(next,2),next)
  assert.equal(advance(next),next)
  assert.equal(next.gold,s.gold-s.rent)
  s=base
  for(let i=0;i<300;i++){assert.ok(!isNight(s));s=weekendTick(s,false,advance)}
  assert.equal(REST_END,540)
  const skipped=skipRest(s,false,advance)
  for(let i=0;i<240;i++){assert.ok(isNight(s));s=weekendTick(s,false,advance)}
  assert.deepEqual(s,skipped)
  assert.equal(s.day,7)
})
test('alley tunnel stays in the starter town, remote tunnels expire once per cycle',()=>{
  assert.deepEqual(marketRollover(inTown('home',4)),{})
  const s=inTown('move2',6)
  const found=discoverMarket(s,'loot')
  assert.equal(connected(found).length,1)
  const after={...found,...marketRollover({...found,day:12})}
  assert.equal(connected(after).length,0)
  assert.equal(after.tunnelOpen,false)
  for(const m of markets(found))assert.notEqual(markets(after)[m.index].x,m.x)
})

test('royal contacts do not generate weddings or duplicate gifts',()=>{
  const n=homeServiceNPCs(base).find(n=>n.role==='wedding')
  const met=rememberNPC(base,n)
  assert.equal(rollWedding(met,()=>0),met)
  const invited=rollWedding({...met,day:8,dayResult:'win',firstBossCleared:true},()=>0)
  assert.equal(rollWedding(invited,()=>0),invited)
  const attended=attendWedding(invited)
  assert.equal(attended.gold,base.gold-50)
  assert.equal(attended.rating,base.rating+.5)
  assert.equal(attendWedding(attended),attended)
})
test('skipping applies ageing and parcel delivery just once with the same roll',()=>{
  const s={...base,orders:[{id:3,day:6}],lootItems:[{id:'horn',acquiredDay:1,qty:10,value:100}]}
  const advance=v=>restAdvance(v,ageLoot)
  const a=skipRest(s,false,advance)
  const b=weekendTick({...s,world64:{...s.world64,restElapsed:539}},false,advance)
  assert.deepEqual(a,b)
  assert.equal(a.parcelOrders.length,1)
  assert.equal(lootCount(a.lootItems),10)
  assert.equal(a.lootItems[0].lastChecked,7)
  assert.equal(advance(a),a)
})
test('signs avoid wandering residents and merchant routes',()=>{
  for(let tick=1;tick<76000;tick+=800){
    const people=homeServiceNPCs({...base,fieldClock:tick})
    for(const p of people)assert.ok(!signs.some(n=>Math.abs(p.x-n.x)<53&&Math.abs(p.y-n.y)<58),p.id)
  }
})
