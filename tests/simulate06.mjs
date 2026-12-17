// Fixed policies to compare cash flow. No UI, inventory timing or player skill model.
import assert from 'node:assert/strict'
import {bossFor,action,enemiesFor,endlessMember} from '../src/campaign.js'
import {memberFor,attendWedding} from '../src/town.js'
import {isRest,newWorld,skipRest,chooseFaction,chooseTrade,prepareWar,warStep,finishWar} from '../src/world64.js'
import {recordRaid,nextDayState,resolveOffer,sellBatch} from '../src/transactions.js'
import {ageLoot} from '../src/loot.js'
import {makeLootOffers} from '../src/raidLoot.js'
import {initialSale,quoteRaise} from '../src/negotiation.js'
import {itemsData,rentFor} from '../src/items.js'

function random(seed){
 let v=seed
 return ()=>((v=(Math.imul(v,1664525)+1013904223)>>>0)/2**32)
}
function simulate(seed,steps=0,endless=false){
 const rng=random(seed)
 let s={world64:newWorld(),endless,patternSeed:seed,day:1,rent:rentFor(1),gold:1300,rating:4,party:[],orders:[],lootItems:[],items:itemsData}
 const advance=s=>nextDayState(s,ageLoot,rng)
 for(let day=1;day<=(endless?365:29)&&!s.ended;day++){
   assert.equal(s.day,day)
   if(!endless&&isRest(day)){s=skipRest(s,false,advance);continue}
   if(!endless&&day===5)s=chooseFaction(s,'kingdom')
   if(!endless&&day===8)s=chooseTrade(s,false)
   const boss=bossFor(day,seed,endless)
   const item=itemsData.find(x=>x.id===3)
   const team=Array.from({length:boss.party},(_,i)=>{
     let hero={name:'기사',i:0,preference:item.icon,personality:'일반적',max:100,left:100,gold:250}
     let price=initialSale(item)
     for(let k=0;k<steps;k++){
       const q=quoteRaise(hero,item,price,s.rating)
       if(!q.accepted)break
       price=q.price;hero={...hero,left:q.left}
     }
     s.gold+=price-item.cost
     const h=memberFor(hero,{atk:item.atk,equipped:true,gearId:item.id})
     return {...(endless?endlessMember(h,day):h),i}
   })
   let battle={team,enemies:enemiesFor(boss),boss,turn:0,log:[]}
   while(!battle.done)battle=action(battle,rng)
   const won=battle.done==='win'
   const offers=won?makeLootOffers(battle.team.filter(h=>h.hp>0),day,false,0,rng):[]
   s=recordRaid({...s,party:team},boss,won,offers,rng)
   for(const o of offers){
     const price=steps?o.suggested:o.market
     const q=Math.min(o.quantity,Math.floor(s.gold/price))
     s=resolveOffer(s,o,q,price)
     if(q)s=sellBatch(s,s.lootItems.at(-1),q,true)
   }
   if(s.wedding&&!s.wedding.attended)s=attendWedding(s)
   s=advance(s)
 }
 if(!endless&&!s.ended){
   s=prepareWar(s)
   while(!s.world64.war.done)s=warStep(s)
   s=finishWar(s)
   assert.ok(s.ended&&s.day===30)
 }
 return s
}
for(const [steps,endless,n] of [[0,false,500],[8,false,500],[8,true,30]]){
 const runs=Array.from({length:n},(_,i)=>simulate(i+1,steps,endless))
 const median=field=>runs.map(s=>s[field]||0).sort((a,b)=>a-b)[Math.floor(n/2)]
 console.log({steps,endless,n,bankrupt:runs.filter(s=>s.bankrupt).length,medianDay:median('day'),medianGold:median('gold'),medianWins:median('wins'),longest:Math.max(...runs.map(x=>x.day))})
}
// Optimistic upper scenario. All members survive, no costs or decay.
let hits=0,total=0
for(let i=1;i<=10000;i++){
 const rng=random(i),counts={}
 for(let day=1;day<=29;day++){
   if(isRest(day))continue
   const team=Array.from({length:bossFor(day).party},(_,i)=>({i}))
   for(const {id,quantity} of makeLootOffers(team,day,day>=6,0,rng)){
     total+=quantity
     counts[id]=(counts[id]||0)+quantity
   }
 }
 if(Object.values(counts).filter(q=>q>=40).length>=6)hits++
}
console.log({altarHits:hits,n:10000,meanQty:total/10000})
