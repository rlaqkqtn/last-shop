export const weekIndex=day=>(Math.max(1,day)-1)%7
export const isRest=day=>weekIndex(day)>=5
export const generation=day=>Math.ceil(day/7)
export const bossDate=g=>7*(g-1)+5
export const bossDay=day=>weekIndex(day)===4
export const guestDay=day=>day<=25&&weekIndex(day)===3
export function guestVisit(s){
  if(!guestDay(s.day)||s.endless||s.tutorial)return false
  // The save's seed and date are immutable for the entire visit.
  let x=Math.imul((s.patternSeed||0)^s.day,0x45d9f3b)
  x=Math.imul(x^(x>>>16),0x45d9f3b)
  return ((x^(x>>>16))>>>0)/2**32<.03
}
