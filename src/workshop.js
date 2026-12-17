import {officialGoods,unlocked} from './marketRules.js'
import {shopRegion} from './shopRegion67.js'
export const plans=[
 ['sword','철검',1,2],['shield','방패',2,1],['armor','갑옷',1,3],['boat','해안 탐험선',6,3]
]
export function learnRecipe(s){
 const recipes=s.recipes||[]
 const next=plans.find(([id])=>!recipes.includes(id))
 return next?{...s,recipes:[...recipes,next[0]]}:s
}
export function craft(s,id){
 const plan=plans.find(x=>x[0]===id)
 if(!plan||s.ended||!s.recipes?.includes(id))return s
 const [, ,wood,iron]=plan
 if(!(s.wood>=wood&&s.iron>=iron))return s
 const next={...s,wood:s.wood-wood,iron:s.iron-iron}
 if(id==='boat')return s.boat?s:{...next,boat:true}
 const product=officialGoods(s.day,shopRegion(s)).find(x=>x.icon==='icon-'+id)
 if(!product||!s.items.some(x=>x.id===product.id))return s
 return {...next,items:s.items.map(x=>x.id===product.id?{...x,stock:x.stock+1}:x)}
}
export const repairFee=x=>Math.ceil(x.basePrice*(100-x.condition)/200)
export function restoreUsed(s,uid){
 const part=s.usedItems?.find(x=>x.uid===uid)
 const item=part&&s.items.find(x=>x.id===part.itemId)
 if(!item||s.ended||item.type!=='equipment'||!unlocked(item,s.day)||s.gold<repairFee(part))return s
 return {...s,gold:s.gold-repairFee(part),items:s.items.map(x=>x===item?{...x,stock:x.stock+1}:x),usedItems:s.usedItems.filter(x=>x.uid!==uid)}
}
