import {dealerRating} from './dealerRating.js'
import {catalog} from './items.js'
import {regionalGoods,unlocked} from './marketRules.js'
export const dealerNames=['장비 상인','포션 상인','희귀품 상인','특급 상인']
export function makeUsed(offerId,icon,region=0,rng=Math.random){
 const choices=regionalGoods(region).filter(x=>x.icon===icon&&!['icon-ticket','icon-pizza','icon-banana'].includes(x.icon))
 if(!choices.length)return null
 const x=choices[Math.floor(rng()*choices.length)], condition=10+Math.floor(rng()*86)
 const potion=x.type==='potion', prefix=potion?(condition<30?'거의 다 마신':condition<65?'반쯤 마신':'조금 마신'):(condition<30?(icon==='icon-sword'||icon==='icon-mace'||icon==='icon-shuriken'?'녹슨':'심하게 낡은'):condition<65?'낡은':'조금 사용한')
 return {uid:offerId,itemId:x.id,name:prefix+' '+x.name,icon:x.icon,condition,basePrice:x.price,tier:x.tier||1,type:x.type}
}
export const usedBuyPrice=x=>Math.max(1,Math.round(x.basePrice*(.10+.44*x.condition/100)))
export const usedDealerIndex=x=>x.type==='potion'?1:x.tier>=4?3:x.tier>=2||['icon-book','icon-staff','icon-talisman'].includes(x.icon)?2:0
export function usedSellPrice(x,dealer,count){
 const specialist=usedDealerIndex(x), best=Math.min(specialist,count-1)
 return Math.max(1,Math.round(x.basePrice*(.17+.55*x.condition/100)*(dealer===best?1.15:.70)))
}
export function sellUsed(s,uid,dealer,count){
 const x=s.usedItems?.find(v=>v.uid===uid)
 if(!x||s.day&&!unlocked(catalog.find(v=>v.id===x.itemId)||x,s.day)||s.ended||!Number.isInteger(dealer)||dealer<0||dealer>=count)return s
 return {...s,gold:s.gold+usedSellPrice(x,dealer,count),rating:dealerRating(s.rating,1),usedItems:s.usedItems.filter(v=>v.uid!==uid)}
}
export function normalizeUsed(xs){return Array.isArray(xs)?xs.filter((x,i)=>x&&typeof x.uid==='string'&&xs.findIndex(v=>v?.uid===x.uid)===i&&catalog.some(v=>v.id===x.itemId)&&typeof x.name==='string'&&Number.isFinite(x.condition)&&x.condition>=10&&x.condition<=95&&Number.isFinite(x.basePrice)&&x.basePrice>0):[]}
