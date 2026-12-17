// Explicit victory tracking: later generations do not unlock the first-generation quest.
export function firstBossClearedFromSave(s){
 if(typeof s.firstBossCleared==='boolean')return s.firstBossCleared
 // Older versions stored only the number of boss victories, not their generations.
 return s.day>=7&&(s.day===7?s.dayResult==='win':Number(s.bossWins)>0)
}
export const canMeetOldWoman=s=>!s.ended&&s.firstBossCleared===true&&s.day>=5&&s.secretRoute!=='closed'
export const canUseAltar=s=>!s.ended&&(canMeetOldWoman(s)||!!s.world64?.flags?.witchMethod)&&s.secretRoute==='open'&&s.demonRecipeKnown===true
export function reportOldWoman(s){
 if(!canMeetOldWoman(s)||!['new','hungry'].includes(s.secretRoute))return s
 return {...s,secretRoute:'closed',gold:s.gold+350,oldTalkDay:null}
}

export function donatePizza(s){
  if(!canMeetOldWoman(s)||s.secretRoute!=='hungry'||s.pizzaGiven>=10)return s
  const pizzaGiven=(s.pizzaGiven||0)+1
  const next={...s,pizzaGiven,secretRoute:pizzaGiven>=10?'open':'hungry'}
  if(s.questPizza>0)return {...next,questPizza:s.questPizza-1}
  const item=s.items.find(x=>x.icon==='icon-pizza'&&x.stock>0)
  return !item?s:{...next,items:s.items.map(x=>x===item?{...x,stock:x.stock-1}:x)}
}
export function requestPizza(s,pig=false){
 if(s.ended||s.gold<35||s.day>=19)return s
 if(pig)return s.world64?.location==='pig'&&!s.pigPizza?{...s,gold:s.gold-35,pigPizza:true}:s
 if(!canMeetOldWoman(s)||s.secretRoute!=='hungry'||(s.questPizza||0)+(s.pizzaGiven||0)>=10)return s
 return {...s,gold:s.gold-35,questPizza:(s.questPizza||0)+1}
}
