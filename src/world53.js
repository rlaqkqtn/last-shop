import {rentFor} from './items.js'
import {shopRegion} from './shopRegion67.js'
import {regionAllows,canEnchant,unlocked} from './marketRules.js'
import {catalog} from './items.js'
import {cityLife} from './cityLife.js'
export const food=x=>['icon-potion-red','icon-potion-blue','icon-pizza','icon-banana'].includes(x?.icon)
export const localUsed=(x,r)=>regionAllows(catalog.find(v=>v.id===x.itemId),r)
export const weddingFor=(s,r=s.region||0)=>r===(s.region||0)?s.wedding||null:s.weddings?.[r]||(s.wedding?.region===r?s.wedding:null)||null
export function moveRegion(s,r,cost,rent){if(r<=s.region||s.gold<cost||s.wedding&&!s.wedding.attended)return s;return {...s,region:r,regionSince:s.day,gold:s.gold-cost,rent:rentFor(s.day),weddings:{...s.weddings,[s.region||0]:s.wedding},wedding:s.weddings?.[r]||null,weddingRollDay:null}}
export const weddingTitle=r=>r===0?'용사와 마왕의 딸의 결혼식':r===1?'용사와 마왕의 손녀의 결혼식':'왕가의 결혼식'
export const serviceAt=(room,r,p)=>cityLife(room,r).buildings.find(b=>Math.abs(p.x-b.x)<=Math.max(22,b.w/2-8)&&p.y>=b.y+b.h+5&&p.y<=b.y+b.h+34)||null
export const COFFEE_COST=30,REPAIR_COST=300
export const coffee=(s,now=Date.now())=>s.gold>=COFFEE_COST?{...s,gold:s.gold-COFFEE_COST,coffeeUntil:now+300000}:s
export const speedBoost=(s,now=Date.now())=>s.coffeeUntil>now?1.35:1
export const computerUse=(s,rng=Math.random)=>s.computer&&!s.computerBroken&&rng()<.4?{...s,computerBroken:true}:s
export const repair=s=>s.computerBroken&&s.gold>=REPAIR_COST?{...s,computerBroken:false,gold:s.gold-REPAIR_COST}:s
export const pigAccess=s=>!!s.pigPizza
export function feedPig(s,id,free=true){const x=s.items.find(v=>v.id===id);if(!food(x)||s.day&&!unlocked(x,s.day)||!regionAllows(x,1)||!x.stock||s.ended)return s;return {...s,pigPizza:s.pigPizza||x.icon==='icon-pizza',gold:s.gold+(free?0:x.price),rating:Math.min(5,s.rating+.1),soldCount:(s.soldCount||0)+Number(!free),items:s.items.map(v=>v.id===id?{...v,stock:v.stock-1}:v)}}
export const returned=s=>{const w=weddingFor(s,0);return !!w?.departureSeen&&Number.isFinite(w.departureDay)&&s.day>=w.departureDay+1}
export const rearChoice=s=>returned(s)&&(s.equipment?.weapon===14||s.items.some(x=>x.id===s.equipment?.weapon&&canEnchant(x)&&!['icon-shield','icon-ward','icon-armor'].includes(x.icon)))?(s.equipment.weapon===14?'bananaLast':'lineage'):null

export const oldStockValue=x=>Math.floor(x.price*.6)
export function sellOldStock(s,id){const x=s.items.find(v=>v.id===id);if(!x?.stock||s.ended||s.day&&!unlocked(x,s.day)||regionAllows(x,shopRegion(s)))return s;return {...s,gold:s.gold+oldStockValue(x)*x.stock,items:s.items.map(v=>v.id===id?{...v,stock:0}:v),equipment:Object.fromEntries(Object.entries(s.equipment||{}).filter(([,v])=>v!==id))}}
