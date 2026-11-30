import {food} from './world53.js'
import {JOB_GOODS} from './jobDemand.js'
export const VISITOR_SLOTS=[70,200,330]
export const patiencePct=h=>Math.max(0,Math.min(100,Math.ceil(h.left/h.max*100)))
export function timeoutLine(h){return ({'성급함':'아, 너무 느려! 다른 곳에서 살게!','느긋함':'조금 더 기다리고 싶었지만, 다른 곳에서 살게.','까다로움':'응대가 별로군! 다른 상점으로 가지.','부유함':'시간이 더 귀하군. 다른 곳에서 사겠어.','구두쇠':'시간만 낭비했군. 다른 곳에서 살게.','수집가':'흠, 컬렉션 욕심은 났지만 다른 곳도 봐야겠군.','겁쟁이':'왠지 무서워… 다른 상점에 갈래.','친절함':'미안하지만 다른 상점도 들러볼게요.','허세쟁이':'이 정도 대우론 부족해. 다른 가게로 가지.','바나나':'바나나… 바나나…','거지':'더 기다릴 수가 없어요. 다른 곳으로 갈게요.'})[h.personality]||'너무 오래 기다렸어. 다른 곳에서 살게.'}
export function stepVisitors(visitors,dt=100,freezeWait=false){
 const expired=[]
 const next=visitors.flatMap(h=>{
  if(h.phase==='leave'){const y=h.y+(h.step||4)*dt/100;return y>=280?[]:[{...h,y}]}
  if(h.phase==='enter'){const y=Math.max(178,h.y-(h.step||4)*dt/100);return [{...h,y,phase:y<=178?'wait':'enter'}]}
  const left=Math.max(0,h.left-(freezeWait?0:dt))
  if(!left){expired.push(h);return [{...h,left:0,phase:'leave',line:timeoutLine(h)}]}
  return [{...h,left}]
 })
 return {next,expired}
}
export function addParty(party,h,member,cap){return h.poor||party.length>=cap?party:[...party,member]}

// Probability applies to ordinary visitors; the banana is a separate special guest.
export const POOR_CHANCE=.18*.8
export function countArrivals(s,arrivals){return {...s,dailyVisitors:(s.dailyVisitors||0)+arrivals.length,totalVisitors:(s.totalVisitors||0)+arrivals.length,seen:arrivals.reduce((seen,v)=>({...seen,[v.personality]:(seen[v.personality]||0)+1}),s.seen||{})}}

export const isBanana=h=>h?.personality==='바나나'
export const acceptsItem=(h,x)=>!!h&&!!x&&(h.pig?food(x):h.poor||isBanana(h)||(h.preference===x.icon&&(!JOB_GOODS[h.job]||JOB_GOODS[h.job].includes(x.icon))&&(!h.preferenceElement||h.preferenceElement===x.element)))
export const bananaRatingBonus=x=>x.icon==='icon-banana'?.5:.3
export const richGift=(h,x)=>!!h?.poor&&h.richRoll<Math.min(.65,.1+Math.max(0,x.price-120)*.0005)
export function giftProtection(s,h,x){
 if(!h.poor)return {firstGift:s.firstGift,rescueTickets:s.rescueTickets||0}
 const earns=!s.firstGift||(richGift(h,x)&&h.rescueRoll<.1)
 return {firstGift:true,rescueTickets:(s.rescueTickets||0)+Number(earns)}
}
