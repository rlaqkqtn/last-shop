// Explicit victory tracking: later generations do not unlock the first-generation quest.
export function firstBossClearedFromSave(s){
 if(typeof s.firstBossCleared==='boolean')return s.firstBossCleared
 // Older versions stored only the number of boss victories, not their generations.
 return s.day>=7&&(s.day===7?s.dayResult==='win':Number(s.bossWins)>0)
}
export const canMeetOldWoman=s=>!s.ended&&s.firstBossCleared===true&&s.day>=5&&(s.region||0)===0&&s.secretRoute!=='closed'
export const canUseAltar=s=>!s.endless&&!s.ended&&(canMeetOldWoman(s)||s.world64?.flags?.witchMethod)&&s.secretRoute==='open'&&s.demonRecipeKnown===true
export function reportOldWoman(s){
 if(!canMeetOldWoman(s)||!['new','hungry'].includes(s.secretRoute))return s
 return {...s,secretRoute:'closed',gold:s.gold+350,oldTalkDay:null}
}
