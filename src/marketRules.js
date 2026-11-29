import {catalog,itemsData} from './items.js'
export const elementNames={ice:'냉기',fire:'화염',lightning:'번개'}
export const beats={ice:'fire',fire:'lightning',lightning:'ice'}
export const weakness=element=>Object.keys(beats).find(x=>beats[x]===element)
export const elementBonus=(a,b)=>!a||!b?0:beats[a]===b?12:beats[b]===a?-4:2
export const unlockDay=icon=>({'icon-sword':1,'icon-shield':1,'icon-armor':3,'icon-potion-red':5,'icon-potion-blue':7,'icon-staff':7,'icon-book':7,'icon-shuriken':10,'icon-talisman':10,'icon-mace':10,'icon-ticket':14,'icon-pizza':14,'icon-banana':1}[icon]||1)
export const unlocked=(x,day,region=0)=>day>=unlockDay(x.icon)||(region>=1&&['icon-armor','icon-potion-red','icon-potion-blue','icon-staff','icon-book'].includes(x.icon))||(region>=2&&['icon-shuriken','icon-talisman','icon-mace','icon-ticket','icon-pizza'].includes(x.icon))
export const canEnchant=x=>['icon-sword','icon-shield','icon-armor','icon-staff','icon-book','icon-shuriken','icon-talisman','icon-mace'].includes(x.icon)
export const canDesign=x=>x&&x.icon!=='icon-ticket'
export const maxTier=(day,region)=>Math.min(6,Math.max(Math.ceil(day/7)+1,region+1))
export const officialGoods=(day,region,night=true,special=false)=>itemsData.filter(x=>!x.element&&(unlocked(x,day+Number(night),region)||special&&x.id===13))
export const demandPool=(day,region)=>[...new Set(officialGoods(day,region,false).filter(x=>x.icon!=='icon-banana'&&(day>1||['icon-sword','icon-shield'].includes(x.icon))&&catalog.some(y=>y.icon===x.icon&&(y.tier||1)>=region+1&&(y.tier||1)<=maxTier(day,region))).map(x=>x.icon))]
export const desiredElement=(icon,day,enemy,rng=Math.random)=>{
 if(day<2||!canEnchant({icon,type:'equipment'}))return ''
 const els=Object.keys(elementNames)
 if(rng()<.8)return weakness(enemy)||els[Math.floor(rng()*els.length)]||''
 return els[Math.floor(rng()*els.length)]||''
}
export const forgeChoices=(x,day,region)=>{if(!x||!canDesign(x))return [];return catalog.filter(y=>y.id!==x.id&&y.icon===x.icon&&y.type===x.type&&(y.family||y.id)===(x.family||x.id)&&(y.tier||1)>=(x.tier||1)&&(y.tier||1)<=maxTier(day,region)&&unlocked(y,day+1,region))}
export const forgeCost=(x,y,skill=0)=>Math.max(5,Math.round((Math.max(0,y.cost-x.cost)+(x.element!==y.element?25:15))*(1-.15*skill)))
export function forgeItem(s,sourceId,targetId){const x=s.items.find(v=>v.id===sourceId),y=s.items.find(v=>v.id===targetId);if(s.ended||!x?.stock||!y||!forgeChoices(x,s.day,s.region||0).some(v=>v.id===targetId))return s;const cost=forgeCost(x,y,s.smith||0);if(s.gold<cost)return s;const design=s.designs?.[sourceId];return {...s,gold:s.gold-cost,items:s.items.map(v=>v.id===sourceId?{...v,stock:v.stock-1}:v.id===targetId?{...v,stock:v.stock+1}:v),designs:design?{...s.designs,[targetId]:[...design]}:s.designs}}
export const stalls=[{x:65,name:'무기 상인',icons:['icon-sword','icon-mace','icon-shuriken']},{x:180,name:'방어구 상인',icons:['icon-shield','icon-armor']},{x:295,name:'마법 상인',icons:['icon-staff','icon-book','icon-talisman','icon-ticket']},{x:410,name:'물약·식품 상인',icons:['icon-potion-red','icon-potion-blue','icon-pizza','icon-banana']}]
