import {canEnchant,officialGoods,regionAllows,unlocked} from './marketRules.js'
import {validPixels} from './designLibrary.js'
import {tradeProgress,stats} from './achievements.js'
export const leftVillage=r=>['bananaCastle','pigVillage','robotVillage','mirrorVillage'][r]||'bananaCastle'
export const leftName=r=>['ㅂ.난의 성','돼지 마을','로봇 마을','거울 마을'][r]||'ㅂ.난의 성'
export const sideRoom=r=>['robotVillage','mirrorVillage'].includes(r)
export const sideBuildings=[{x:25,y:48,w:120,h:78},{x:335,y:48,w:120,h:78}]
export const sideNpcs=[{x:85,y:205},{x:395,y:205},{x:85,y:263},{x:395,y:263}]
export const canVisitRoad=c=>!!c.oldTown||Number.isInteger(c.townRegion)&&c.townRegion>=0&&c.townRegion<=3
export const robotCount=s=>Math.max(0,Math.min(3,Number(s.robotOrders)||0))
export const mirrorCount=s=>Math.max(0,Math.min(3,Number(s.mirrorWins)||0))
export function robotRequest(s){const icons=['icon-shield','icon-armor','icon-staff'];return officialGoods(s.day,2).find(x=>x.icon===icons[(Math.max(0,Math.floor(Number(s.robotOrders)||0)))%3])||null}
const trading=(s,r)=>s.region===r&&!s.ended&&!s.tutorial&&!!s.dayResult&&!s.pendingOffers?.length
const validStock=(s,x,r)=>!!x&&x.stock>0&&regionAllows(x,r)&&unlocked(x,s.day,r)&&canEnchant(x)
export const robotOptions=s=>{const q=robotRequest(s);return trading(s,2)&&q&&s.robotDay!==s.day?s.items.filter(x=>validStock(s,x,2)&&x.icon===q.icon):[]}
export const robotPrice=x=>Math.round(x.price*1.25)
function sale(s,x,price){const p=tradeProgress(s,x,true,false);return {...s,gold:s.gold+price,soldCount:(s.soldCount||0)+1,progress:{...p,dailyServed:stats(s).dailyServed,dailySales:stats(s).dailySales},items:s.items.map(v=>v.id===x.id?{...v,stock:v.stock-1}:v)}}
export function robotSale(s,id){const x=robotOptions(s).find(v=>v.id===id);return x?{...sale(s,x,robotPrice(x)),robotDay:s.day,robotOrders:Math.max(0,Math.floor(Number(s.robotOrders)||0))+1}:s}
export const SYMBOLS=['달','별','해']
export function mirrorPattern(s){const n=Math.abs((s.patternSeed||0)%97)+s.day*7+mirrorCount(s)*13;return [n%3,(Math.floor(n/3)+1)%3,(Math.floor(n/9)+2)%3]}
export const mirrorAnswer=s=>mirrorPattern(s).slice().reverse()
export const mirrorCanPlay=s=>trading(s,3)&&s.mirrorDay!==s.day
export function mirrorSubmit(s,answer){if(!mirrorCanPlay(s)||!Array.isArray(answer)||answer.length!==3||!mirrorAnswer(s).every((v,i)=>v===answer[i]))return s;return {...s,mirrorDay:s.day,mirrorWins:Math.min(3,mirrorCount(s)+1),gold:s.gold+100}}
export const mirrorOptions=s=>trading(s,3)&&mirrorCount(s)>0&&s.mirrorTradeDay!==s.day?s.items.filter(x=>validStock(s,x,3)&&validPixels(s.designs?.[x.id])&&s.designs[x.id].some(c=>c!=='transparent')):[]
export const mirrorPrice=x=>Math.round(x.price*1.35)
export function mirrorSale(s,id){const x=mirrorOptions(s).find(v=>v.id===id);return x?{...sale(s,x,mirrorPrice(x)),mirrorTradeDay:s.day}:s}
export const sideEndingReady=(s,id)=>!s.endless&&!s.tutorial&&!s.ended&&trading(s,id==='robotCEO'?2:3)&&(id==='robotCEO'?robotCount(s)>=3:id==='mirrorShop'&&mirrorCount(s)>=3)

const sideLines={robotVillage:[['충전 99%','배터리가 1% 부족합니다. 불안합니다.'],['업데이트 중','업데이트 완료까지 3분. 이 문구를 본 지 3년입니다.'],['로봇 주민','인간은 왜 자꾸 충전하지 않고 잠을 자나요?'],['재부팅 중','안녕하세… 안녕하세… 아, 안녕하세요.']],mirrorVillage:[['반대쪽 주민','오늘 장사가 너무 안 되네요. 칭찬입니다.'],['거울 주민','오른쪽으로 가세요. 아니, 당신 기준으로 왼쪽입니다.'],['복사본 01','저는 원본입니다. 옆에 있는 사람이 복사본이고요.'],['원본 같은 주민','저는 복사본입니다. 저쪽 사람이 원본이고요.']]};
export const sideSpeaker=(room,p)=>sideNpcs.map((n,i)=>({i,d:Math.hypot(n.x-p.x,n.y-p.y)})).filter(v=>v.d<=32).sort((a,b)=>a.d-b.d).flatMap(v=>sideLines[room]?.[v.i]?[{name:sideLines[room][v.i][0],line:sideLines[room][v.i][1],robot:room==='robotVillage',mirror:room==='mirrorVillage'}]:[])[0]||null;
