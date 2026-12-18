import {rentFor} from './items.js'
import {marketRollover} from './dealer67.js'
import {dealerRating} from './dealerRating.js'
import {dayProgress} from './achievements.js'
import {rollWedding} from './town.js'
import {canMeetOldWoman} from './secretRoute.js'
import { dealerPrice, lootNames } from './loot.js'
export function recordRaid(s,boss,won,offers=[],rng=Math.random){
 if(s.ended||s.dayResult)return s
 const retained={...s.retained}
 for(const hero of s.party||[]){
   if(hero.monster||hero.poor||hero.innate||hero.utility||hero.potion)continue
   const durability=(hero.durability??3)-1
   if(hero.equipped&&hero.gearId&&durability>0)retained[hero.i]={...hero,durability}
   else delete retained[hero.i]
 }
 return rollWedding({...s,retained,rating:!won&&boss.isBoss?Math.max(0,(s.rating||0)-2.5):s.rating,
  raidResults:{...s.raidResults,[s.day]:won?'win':'loss'},dayResult:won?'win':'loss',party:[],wins:(s.wins||0)+Number(won),losses:(s.losses||0)+Number(!won),bossWins:(s.bossWins||0)+Number(won&&boss.isBoss),firstBossCleared:!!s.firstBossCleared||!!(won&&boss.isBoss&&(boss.g===1||s.firstBossPending)),firstBossPending:!boss.isBoss&&!!s.firstBossPending,gold:s.gold+(won?100+boss.g*80:0),pendingOffers:won?offers:[],lootDraft:null},rng)
}
export function purchaseQuantity(offer,gold,price=offer.market){
 return Math.max(1,Math.min(offer.quantity,Math.floor(gold/price)))
}
export function resolveOffer(s,offer,quantity=0,price=0,ratingDelta=0){
 if(s.ended||!offer||s.pendingOffers?.[0]!==offer||!Number.isInteger(quantity)||quantity<0||quantity>offer.quantity||!Number.isSafeInteger(price)||price<0||quantity>0&&price===0||s.gold<quantity*price)return s
 return {...s,pendingOffers:s.pendingOffers.slice(1),lootDraft:null,gold:s.gold-quantity*price,rating:Math.max(0,Math.min(5,s.rating+ratingDelta)),lootIntroSeen:s.lootIntroSeen||quantity>0,lootItems:quantity?[...s.lootItems,{id:offer.id,name:lootNames[offer.id],value:offer.market,qty:quantity,acquiredDay:s.day}]:s.lootItems}
}
export function sellBatch(s,batch,qty,official,dealerIndex){
 const i=s.lootItems.indexOf(batch)
 if(s.ended||i<0||!Number.isSafeInteger(qty)||qty<1||qty>batch.qty)return s
 const value=official?(batch.id==='trash'?10:batch.value):dealerPrice(batch,s.day,s.patternSeed+dealerIndex,s.haggle)
 return {...s,gold:s.gold+value*qty,rating:official?s.rating:dealerRating(s.rating,qty),lootItems:s.lootItems.flatMap((v,j)=>j!==i?[v]:v.qty>qty?[{...v,qty:v.qty-qty}]:[])}
}
// A skip and natural expiry on the same day must use the same loot roll.
export function restAdvance(s,ageLoot){
 let seed=((s.patternSeed||0)+s.day*65537)>>>0
 return nextDayState(s,ageLoot,()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296))
}
export function nextDayState(s,ageLoot,rng){
 if(s.ended||!s.dayResult||s.pendingOffers?.length||s.wedding&&!s.wedding.attended)return s
 const next=s.day+1, nextDay=s.endless?next:Math.min(next,30), missed=canMeetOldWoman(s)&&['new','hungry'].includes(s.secretRoute)&&s.oldTalkDay!=null&&next-s.oldTalkDay>=3&&!s.pizzaGiven
 const fine=missed?200:0, afterFine=s.gold-fine
 const rescue=!s.rescueUsed&&afterFine>=0&&afterFine<s.rent&&(s.rescueTickets||0)>0
 const net=afterFine-(rescue?0:s.rent), bankrupt=net<0
 const due=s.orders.filter(o=>o.day<=next)
 return assistDelivery({...s,...marketRollover(s),rent:rentFor(nextDay),progress:dayProgress(s),endingId:bankrupt?'bankrupt':s.endingId,day:nextDay,dayResult:null,ended:(!s.endless&&next>30)||bankrupt,bankrupt,rescueUsed:s.rescueUsed||rescue,rescueTickets:Math.max(0,(s.rescueTickets||0)-Number(rescue)),rescueDay:rescue?nextDay:s.rescueDay,gold:net,rescueEvent:rescue?{day:nextDay,amount:s.rent}:null,dailyVisitors:0,secretRoute:missed?'closed':s.secretRoute,rating:Math.max(0,Math.min(5,s.rating+(s.dayResult==='win'?.15:s.dayResult==='loss'&&s.day%7!==5?-.1:0))),party:[],lootItems:s.fridge?s.lootItems:ageLoot(s.lootItems,nextDay,rng),orders:s.orders.filter(o=>o.day>next),parcelOrders:[...(s.parcelOrders||[]),...due.map(o=>({id:o.id,qty:1,day:o.day}))]})
}

export function sellGroupedLoot(s,id,qty,official,dealerIndex){const batches=s.lootItems.filter(x=>x.id===id).sort((a,b)=>a.acquiredDay-b.acquiredDay);if(!Number.isSafeInteger(qty)||qty<1||qty>batches.reduce((n,x)=>n+x.qty,0)||s.ended)return s;let next=s,remaining=qty;for(const b of batches){if(!remaining)break;const n=Math.min(b.qty,remaining);next=sellBatch(next,b,n,official,dealerIndex);remaining-=n}return next}

// The spouse stocks one arrived unit at dawn, independently of the player's carry limit.
export function assistDelivery(s){
 if(!s.spouse||s.ended||s.assistedDay===s.day)return s
 const order=s.parcelOrders?.find(p=>p.qty>0&&p.day<=s.day&&s.items.some(x=>x.id===p.id))
 if(!order)return s
 return {...s,assistedDay:s.day,
   parcelOrders:s.parcelOrders.flatMap(p=>p!==order?[p]:p.qty>1?[{...p,qty:p.qty-1}]:[]),
   items:s.items.map(x=>x.id===order.id?{...x,stock:x.stock+1}:x)}
}
