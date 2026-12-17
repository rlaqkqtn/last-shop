import test from 'node:test'
import assert from 'node:assert/strict'
import {catalog,rentFor} from '../src/items.js'
import {newWorld,isRest,chooseFaction,declineKing,chooseTrade,relocate,world,warEndings,prepareWar,finishWar,saleWorld,warStep,hasPass,changeWorld} from '../src/world64.js'
import {bossFor} from '../src/campaign.js'
import {shopRegion} from '../src/shopRegion67.js'
import {officialGoods,demandGoods,forgeInventory,regionTier} from '../src/marketRules.js'
import {cartQuote,ENDINGS} from '../src/adventure.js'
import {eligibleJobs} from '../src/jobDemand.js'
import {dealerStock,dealers67,markets,marketRollover,discoverMarket,knownMarkets} from '../src/dealer67.js'
import {fieldBlocked,fences,insideFence,serviceNear,homeServiceNPCs} from '../src/field65.js'
import {requestPizza,donatePizza} from '../src/secretRoute.js'
import {recordRaid,nextDayState,assistDelivery} from '../src/transactions.js'
import {carryLimit,skillBalance,wallet} from '../src/progression66.js'
import {guestVisit} from '../src/calendar.js'
import {learnRecipe,craft,restoreUsed} from '../src/workshop.js'
import {installPortal,transit} from '../src/journey.js'
import {lootQuantity} from '../src/raidLoot.js'
const fresh=()=>({day:5,world64:newWorld(),gold:1300,rating:4,rent:250,party:[],orders:[],items:catalog.map(x=>({...x,stock:0})),lootItems:[]})
const reload=s=>JSON.parse(JSON.stringify(s))
const choose=(faction,result='win')=>faction==='kingdom'?chooseFaction(fresh(),faction):chooseFaction({...declineKing(fresh()),dayResult:result},faction)
const move=(s,to)=>relocate(changeWorld({...s,day:6,dayResult:null},{location:to}),to)
const dates={sword:1,shield:1,banana:1,armor:3,'potion-red':4,staff:8,'potion-blue':8,book:10,shuriken:12,talisman:15,mace:17,pizza:19,ticket:22,warblade:25,ward:25}
test('all dates, all grades, no early commercial pizza or job requests',()=>{
 for(let r=0;r<4;r++)for(let day=1;day<=30;day++){
  const s={...fresh(),day,region:r,pizzaUnlocked:true,secretRoute:'hungry'}
  const pool=officialGoods(day,r,false,true)
  const wants=demandGoods(day,r)
  assert.equal(pool.length,Object.values(dates).filter(v=>v<=day).length)
  for(const [id,start] of Object.entries(dates)){
   const icon='icon-'+id
   assert.equal(pool.some(v=>v.icon===icon),day>=start)
   assert.equal(wants.some(v=>v.icon===icon),start===1||day>start)
   if(day<start){
    assert.ok(eligibleJobs(day,r).every(j=>!j.goods.includes(icon)))
    assert.ok(dealers67.every(d=>!dealerStock(s,d).some(x=>x.icon===icon)))
    assert.ok(forgeInventory(s.items,day,r,true).every(x=>x.icon!==icon||x.locked))
   }
  }
  assert.equal(pool.find(x=>x.id===3||x.icon==='icon-sword').tier,regionTier(r))
  assert.equal(cartQuote(s,{13:1},false).count,Number(day>=19))
 }
 assert.ok(!demandGoods(8,1,6).some(x=>x.icon==='icon-sword'))
 assert.ok(demandGoods(9,1,6).some(x=>x.icon==='icon-sword'))
})
test('faction is permanent, 900 G once, demon refusal and insolvency',()=>{
 for(const [f,target,r] of [['kingdom','move1',1],['demon','move2',2],['neutral','central',3]]){
  const s=choose(f,'loss')
  assert.ok(world(s).pledged)
  assert.equal(world(s).faction,f)
  assert.equal(chooseFaction(s,'kingdom'),s)
  const m=reload(move(s,target))
  assert.equal(shopRegion(m),r)
  assert.equal(m.gold,400)
  assert.equal(relocate(m,target),m)
  assert.equal(chooseTrade({...m,day:8},false).gold,400)
  const refused=chooseTrade({...s,day:8},false)
  assert.equal(refused.gold,f==='demon'?400:1300)
  assert.equal(world(refused).choice,f==='demon'?'monster':'hero')
  assert.equal(chooseTrade(refused,true),refused)
 }
 const p=chooseTrade({...choose('demon'),day:8,gold:899,rescueTickets:1},false)
 assert.ok(p.ended&&p.bankrupt&&p.forcedBankruptcy)
 const poor={...fresh(),dayResult:'loss',gold:0,rescueTickets:2}
 const rescued=nextDayState(poor,x=>x)
 assert.ok(rescued.rescueUsed&&!rescued.ended)
 assert.ok(nextDayState({...rescued,dayResult:'loss'},x=>x).bankrupt)
})
test('calendar, boss rolls, SP, carry, retained equipment, reputation',()=>{
 assert.deepEqual(Array.from({length:30},(_,i)=>i+1).filter(d=>bossFor(d).isBoss),[5,12,19,26])
 assert.deepEqual([1,2,3,4,5,6,7].map(isRest),[false,false,false,false,false,true,true])
 assert.deepEqual([1,4,30,301].map(d=>rentFor(d)),[150,250,1050,10150])
 const s={...fresh(),party:[{i:1,equipped:true,gearId:3}]}
 const lost=recordRaid(s,bossFor(5),false)
 assert.equal(lost.rating,1.5)
 assert.equal(lost.retained[1].durability,2)
 assert.equal(recordRaid(lost,bossFor(5),true),lost)
 assert.equal(skillBalance(recordRaid(s,bossFor(5),true)),3)
 assert.equal(carryLimit({carryLevel:10}),14)
 assert.equal(carryLimit({carryLevel:10,endless:true}),24)
 assert.deepEqual([1,2,3,4].map(n=>wallet({gold:200},n)),['50~350 G','100~300 G','150~250 G','200 G'])
 let hits=0
 for(let i=0;i<100000;i++)hits+=guestVisit({day:4,patternSeed:i})
 assert.ok(hits>2700&&hits<3300)
 assert.equal(Array.from({length:10000},(_,i)=>lootQuantity(i/10000)).reduce((a,b)=>a+b),46720)
})
test('six dispersed markets across seeds, after reload, rollover and discovery',()=>{
 for(let patternSeed=0;patternSeed<100;patternSeed++){
  const s={...move(choose('neutral'),'central'),patternSeed}
  const stalls=markets(s)
  assert.equal(stalls.length,6)
  assert.equal(knownMarkets(s).length,0)
  assert.deepEqual(markets(reload(s)),stalls)
  assert.equal(new Set(stalls.map(x=>x.x+','+x.y)).size,6)
  for(const d of stalls){
    const p=[d.x,d.y]
    assert.ok(!fieldBlocked(s,p)&&!fences.some(f=>insideFence(p,f)))
    assert.equal(serviceNear(s,p).id,d.id)
  }
  const discovered=reload(discoverMarket(s,stalls[0].id))
  assert.deepEqual(knownMarkets(discovered),[stalls[0]])
  const after={...discovered,...marketRollover({...discovered,day:12})}
  assert.equal(knownMarkets(after).length,0)
  assert.notDeepEqual(markets(after),stalls)
 }
 assert.equal(homeServiceNPCs({...fresh(),day:6,fieldClock:600}).filter(n=>n.role==='roamer').length,3)
})
test('quest pizza, pass, workshop, boat, taxi and portal',()=>{
 let s={...fresh(),secretRoute:'hungry',firstBossCleared:true}
 for(let i=0;i<10;i++)s=donatePizza(requestPizza(s))
 assert.equal(s.secretRoute,'open')
 assert.equal(s.items.find(x=>x.id===13).stock,0)
 const pass={...s,items:[{icon:'icon-ticket',stock:1}]}
 assert.ok(!hasPass({...pass,day:21})&&hasPass({...pass,day:22}))
 for(let i=0;i<4;i++)s=learnRecipe(s)
 const ship=craft({...s,wood:6,iron:3},'boat')
 assert.ok(ship.boat&&!ship.iron&&!ship.wood)
 assert.equal(craft(ship,'boat'),ship)
 const repaired=restoreUsed({...s,usedItems:[{uid:'a',itemId:3,condition:50,basePrice:125}]},'a')
 assert.equal(restoreUsed(repaired,'a'),repaired)
 assert.equal(repaired.items.find(x=>x.id===3).stock,1)
 const moved=move(choose('neutral'),'central')
 const home=changeWorld({...moved,gold:21000},{flags:{portal:true}})
 const installed=installPortal(home)
 assert.equal(installPortal(installed),installed)
 assert.equal(transit(installed,'home').gold,800)
 assert.equal(world(transit(installed,'city',true)).location,'city')
 const closed={...installed,day:8}
 assert.equal(transit(closed,'city',true),closed)
})
test('war priority and both outcomes for all three factions',()=>{
 const raidResults=Object.fromEntries(Array.from({length:29},(_,i)=>[i+1,'win']))
 for(const [side,win,loss] of [['kingdom','warKingdom','warDemon'],['demon','treeRestored','conquest'],['neutral','neutral','neutral']]){
  const s=choose(side)
  const war={done:true,winner:side==='demon'?'demon':'kingdom',hero:12,monster:2}
  const final=changeWorld({...s,day:30,raidResults},{war})
  assert.deepEqual(warEndings(final),['good',win])
  assert.deepEqual(warEndings({...final,raidResults:{}}),['lastCustomer',win])
  assert.deepEqual(warEndings({...final,bankrupt:true}),['bankrupt'])
  assert.deepEqual(warEndings(changeWorld(final,{war:{...war,winner:war.winner==='kingdom'?'demon':'kingdom'}})),[loss])
  assert.deepEqual(finishWar(final).endingQueue,[win])
  assert.ok(ENDINGS.some(([id])=>id===win))
 }
 let s={...choose('neutral'),day:20}
 const sword=officialGoods(20,1).find(x=>x.icon==='icon-sword')
 s=saleWorld(s,true,sword)
 assert.deepEqual(world(saleWorld(s,true,sword)).supply,world(s).supply)
 s=prepareWar({...s,day:30})
 while(!world(s).war.done)s=warStep(s)
 assert.ok(finishWar(s).ended)
})

test('spouse unloads only one delivered unit per day',()=>{
 const s={...fresh(),spouse:true,parcelOrders:[{id:3,qty:2,day:6},{id:4,qty:3,day:5}]}
 const a=assistDelivery(s)
 assert.equal(a.items.find(x=>x.id===4).stock,1)
 assert.deepEqual(a.parcelOrders.map(x=>x.qty),[2,2])
 const saved=reload(a)
 assert.equal(assistDelivery(saved),saved)
 const b=nextDayState({...saved,dayResult:'win'},x=>x,()=>.9)
 assert.deepEqual(b.parcelOrders.map(x=>x.qty),[1,2])
})
