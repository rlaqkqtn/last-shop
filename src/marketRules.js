import {shopRegion} from './shopRegion67.js'
import {stats} from './achievements.js'
import {stallPositions} from './officialLayout.js'
import {catalog,itemsData} from './items.js'
export const elementNames={ice:'냉기',fire:'화염',lightning:'번개'}
export const beats={ice:'fire',fire:'lightning',lightning:'ice'}
export const weakness=element=>Object.keys(beats).find(x=>beats[x]===element)
export const elementBonus=(a,b)=>!a||!b?0:beats[a]===b?12:beats[b]===a?-4:2
export const unlockDay=icon=>({'icon-sword':1,'icon-shield':1,'icon-armor':3,'icon-potion-red':5,'icon-potion-blue':7,'icon-staff':7,'icon-book':7,'icon-shuriken':10,'icon-talisman':10,'icon-mace':10,'icon-ticket':14,'icon-pizza':14,'icon-banana':1}[icon]||1)
export const unlocked=(x,day,region=0)=>day>=unlockDay(x.icon)||(region>=1&&['icon-armor','icon-potion-red','icon-potion-blue','icon-staff','icon-book'].includes(x.icon))||(region>=1&&x.icon==='icon-pizza')||(region>=2&&['icon-shuriken','icon-talisman','icon-mace','icon-ticket','icon-pizza'].includes(x.icon))
export const canEnchant=x=>['icon-sword','icon-shield','icon-armor','icon-staff','icon-book','icon-shuriken','icon-talisman','icon-mace'].includes(x.icon)
export const canDesign=x=>x&&x.icon!=='icon-ticket'
// Regional grades are sold as finished, unenchanted goods. Item IDs stay stable.
export const regionTier=region=>[1,4,5,6][region]||1
export const regionGrade=region=>['기본','용기사','성광','왕가'][region]||'기본'
export const regionAllows=(x,region=0)=>!!x&&regionalGoods(region).some(v=>v.id===(x.baseId||x.id)||v.id===x.id)
export const regionalGoods=region=>itemsData.filter(x=>!x.element).map(x=>{
 if(!canEnchant(x)||!region)return x
 return catalog.find(y=>!y.element&&y.family===x.family&&y.tier===regionTier(region))||x
})
export const officialGoods=(day,region,night=false,special=false)=>regionalGoods(region).filter(x=>unlocked(x,day,region)||special&&x.id===13)
export const demandGoods=(day,region=0,regionSince=1)=>officialGoods(day,region,false).filter(x=>x.icon==='icon-banana'||(['icon-sword','icon-shield'].includes(x.icon)&&region===0)||day>1&&unlocked(x,day-1,region)&&(!(region>0&&day<=regionSince)||!canEnchant(x)&&unlocked(x,day-1,Math.max(0,region-1))))
export const demandPool=(day,region,regionSince=1)=>[...new Set(demandGoods(day,region,regionSince).filter(x=>x.icon!=='icon-banana').map(x=>x.icon))]
export const dealerGoodsFor=(day,region,index,count,special=false)=>officialGoods(day,region,false,special).filter(x=>{
 if(count===1)return true
 if(index===1)return !canEnchant(x)
 if(index===0)return canEnchant(x)&&(count===2||['icon-sword','icon-shield','icon-armor'].includes(x.icon))
 if(index===2)return canEnchant(x)&&['icon-staff','icon-book','icon-shuriken','icon-talisman','icon-mace'].includes(x.icon)
 return canEnchant(x)
})
export const desiredElement=(icon,day,enemy,rng=Math.random)=>{
 if(day<2||!canEnchant({icon,type:'equipment'}))return ''
 const els=Object.keys(elementNames)
 if(rng()<.8)return weakness(enemy)||els[Math.floor(rng()*els.length)]||''
 return els[Math.floor(rng()*els.length)]||''
}
export const forgeChoices=(x,day,region,skill=0)=>{
 if(!x||!canEnchant(x))return []
 // Same exact unenchanted model, never a change of grade or family.
 return catalog.filter(y=>y.id!==x.id&&!!y.element&&y.element!==x.element&&(y.baseId||y.id)===(x.baseId||x.id)&&y.tier===x.tier&&unlocked(y,day,region))
}
export const forgeCost=(x,y,skill=0)=>Math.max(5,Math.round((Math.max(0,y.cost-x.cost)+(x.element!==y.element?25:15))*(1-.15*skill)))
export function forgeItem(s,sourceId,targetId){const x=s.items.find(v=>v.id===sourceId),y=s.items.find(v=>v.id===targetId);if(s.ended||!x?.stock||!y||!forgeChoices(x,s.day,shopRegion(s),s.smith||0).some(v=>v.id===targetId))return s;const cost=forgeCost(x,y,s.smith||0);if(s.gold<cost)return s;const design=s.designs?.[sourceId];return {...s,progress:{...stats(s),crafted:{...stats(s).crafted,[y.icon+':'+y.element]:true}},gold:s.gold-cost,items:s.items.map(v=>v.id===sourceId?{...v,stock:v.stock-1}:v.id===targetId?{...v,stock:v.stock+1}:v),designs:design?{...s.designs,[targetId]:[...design]}:s.designs}}
export const stalls=[{name:'무기 상인',icons:['icon-sword','icon-mace','icon-shuriken']},{name:'방어구 상인',icons:['icon-shield','icon-armor']},{name:'마법 상인',icons:['icon-staff','icon-book','icon-talisman','icon-ticket']},{name:'물약·식품 상인',icons:['icon-potion-red','icon-potion-blue','icon-pizza','icon-banana']}].map((stall,i)=>({...stall,...stallPositions[i]}))

// Base regional products first (including locked/empty slots); owned variants follow.
const forgeOrder=['icon-sword','icon-shield','icon-armor','icon-staff','icon-book','icon-shuriken','icon-talisman','icon-mace','icon-potion-red','icon-potion-blue','icon-pizza','icon-banana'];
export function forgeInventory(items,day,region=0,special=false){
 const baseIds=new Set(regionalGoods(region).filter(canDesign).map(x=>x.id));
 return items.filter(x=>canDesign(x)&&regionAllows(x,region)&&(baseIds.has(x.id)||x.stock>0)).map(x=>({...x,locked:!unlocked(x,day,region)&&!(special&&x.id===13)})).sort((a,b)=>Number(!baseIds.has(a.id))-Number(!baseIds.has(b.id))||forgeOrder.indexOf(a.icon)-forgeOrder.indexOf(b.icon)||a.tier-b.tier||a.id-b.id);
}
