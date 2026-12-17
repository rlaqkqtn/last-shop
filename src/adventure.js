import {unlocked} from './marketRules.js'
import {shopRegion,marketSince} from './shopRegion67.js'
import {rearChoice,weddingFor} from './world53.js'
import {tradeProgress,stats} from './achievements.js'
import {generation,bossDate} from './calendar.js'
import {bossFor,enemiesFor} from './campaign.js'
import {officialGoods,demandGoods,regionAllows} from './marketRules.js'
export const ENDINGS=[
 ['good','전설의 상인','흔들리지 않는 장부.','왕국 최고의 상인으로 이름을 남겼다.'],
 ['bankrupt','닫힌 상점','텅 빈 금고.','상점은 문을 닫았다.'],
 ['demon','새로운 마왕의 탄생','오래된 창고.','마왕의 왕좌를 계승했다.'],
 ['lineage','끊어진 마왕의 대','조용해진 집.','마왕의 힘이 사라지고 끝없는 계승의 고리가 끊겼다.'],
 ['castle','상인의 마지막 공략','또 다른 용사.','상점주인이 직접 마왕을 쓰러뜨렸다.'],
 ['bananaLost','바나나의 성','이상한 표지판.','바나나 빔! 상인은 바나나 피조물로 변해 바나나 왕국의 주민이 되었다.'],
 ['bananaFree','바나나의 은혜','낯익은 얼굴.','바나나의 증언으로 풀려났지만 원래 상점은 이미 철거되었다. 상인은 바나나 마을에 새 상점을 열었다.'],
 ['tutorial','튜토리얼 성공','첫걸음.','위대한 상인으로 가는 첫 발걸음'],
 ['travel','해외여행','먼 곳을 꿈꾸며.','드디어 이룬 꿈'],
 ['capital','자본주의의 마왕','왕관에도 가격이 있다.','마왕성을 통째로 인수했다. 마왕은 상점의 경비원이 되었다.'],
 ['bossClient','마왕님도 손님입니다','늦은 손님.','낯선 손님은 바로 다음 세대의 마왕이었다. 상인은 마왕의 전속 상인이 되었다.'],
 ['taxiWorld','택시 기사의 정체','미터기 너머.','택시 기사는 차원 여행자였다. 상인은 새로운 세계로 떠났다.'],
 ['emptyShop','아무도 오지 않는 상점','고요한 장부.','마지막 손님과 함께 오래된 상점의 다른 세계로 향했다.'],
 ['bossHire','상점에 취직한 마왕','앞치마 하나.','마왕은 앞치마를 입고 상점의 상품을 정리하기 시작했다.'],
 ['meta','컴퓨터 속의 세계','알 수 없는 파일.','도트 세계의 경계 너머, 자신이 게임 속 캐릭터임을 깨달았다.'],
 ['lastCustomer','마지막 손님','잊지 못할 상인.','모든 용사가 상인에게 감사를 전했다. 왕국은 광장에 상인의 황금 동상을 세웠다.'],
 ['fridgeWorld','냉장고가 왜 여기서 나와?','낯선 냉기.','냉장고 너머의 현대식 편의점에서 새로운 영업을 시작했다.'],
 ['worldEdge','세상의 끝','길의 흔적.','지도 끝에서 자신의 상점과 똑같은 오래된 빈 상점을 발견했다.'],
 ['trueShop','진정한 마지막 상점','','모든 세계의 장부가 하나로 이어졌다. 세계를 넘나드는 마지막 상점의 주인이 되었다.'],
 ['unrequited','이루지 못한 사랑','동업자.','용사는 선택받았고 상인은 혼자 돌아왔다. 장부에는 또 한 줄의 미수금만 남았다.'],
 ['emptyKingdom','텅 빈 왕국','돌아올 수 없는 길.','복수의 선택 끝에 모든 것이 사라졌다. 영업할 손님도, 돌아갈 상점도 없었다.'],
 ['happyFamily','행복한 삶','새로운 가족.','두 사람은 함께 상점을 운영했다. 어느 날 상점 앞에서 가족사진을 남겼다.'],
 ['guarded','출입 금지','돌로 포장된 길.','상인은 마왕성 경비 시스템에 의해 도전을 끝냈다. 다음에는 장비를 챙기자.'],
 ['bananaLast','바나나, 그의 마지막 유언이었다.','노란 물건.','왕좌 앞에서 바나나를 내밀었다. 마왕의 시대는 끝났고 마지막 말은 바나나였다.'],
 ['debugCheat','게임 핵 사용자','이진수의 비밀.','가상의 게임 관리자가 비정상 주문을 발견했다. 상인의 영업이 종료되었다.'],
 ['greatDemon','새로운 대마왕','숨겨진 계승','최초의 대마왕에게서 방법을 듣고 노파의 도움을 받아 새로운 대마왕이 되었다.'],
 ['neutral','끝까지 중립','두 진영 사이','상점은 전쟁이 끝난 뒤에도 양쪽 손님을 맞았다.'],
 ['treeRestored','세계수의 회복','되살아나는 나뭇잎','세계수에서 잠들었던 첫 마왕의 딸 이슬이 깨어났다.'],
 ['conquest','왕국의 세계 정복','마지막 방어선','왕국이 모든 영토를 차지했다.'],
 ['warKingdom','왕국의 승리','30일차 대전쟁','왕국이 전쟁에서 승리했다. 세계수와 종족들의 미래는 새로운 갈림길에 놓였다.'],
 ['warDemon','마왕 세력의 승리','30일차 대전쟁','마왕 세력이 전쟁에서 승리했다. 세계수를 지킬 새로운 기회가 찾아왔다.'],
]
export const endingId=s=>s.bankrupt||s.gold<0?'bankrupt':ENDINGS.some(([id])=>id===s.endingId)?s.endingId:s.demonEnding?'demon':'neutral'
export const finishEnding=(s,id)=>s.ended||s.endless&&!['travel','capital','demon','greatDemon'].includes(id)?s:{...s,ended:true,endingId:id}
export const gearSlot=x=>!x?null:x.icon==='icon-banana'?'weapon':['icon-shield','icon-ward'].includes(x.icon)?'shield':x.icon==='icon-armor'?'armor':['icon-warblade','icon-sword','icon-staff','icon-book','icon-shuriken','icon-talisman','icon-mace'].includes(x.icon)?'weapon':null
export function wear(s,id){const x=s.items.find(i=>i.id===id),slot=gearSlot(x);if(!slot||!x.stock||s.ended||s.day&&!unlocked(x,s.day))return s;const old=s.equipment?.[slot];return {...s,equipment:{...s.equipment,[slot]:id},items:s.items.map(i=>({...i,stock:i.stock+Number(i.id===old)-Number(i.id===id)}))}}
export function unwear(s,slot){const id=s.equipment?.[slot];if(!id||s.ended)return s;return {...s,equipment:{...s.equipment,[slot]:null},items:s.items.map(i=>i.id===id?{...i,stock:i.stock+1}:i)}}
export function merchantMember(s){const gear=Object.values(s.equipment||{}).map(id=>s.items.find(x=>x.id===id)).filter(Boolean),w=gear.find(x=>gearSlot(x)==='weapon');return {name:s.playerName||'상점주인',merchant:true,i:0,hp:160,max:160,atk:20+(w?.atk||0),def:4+gear.reduce((n,x)=>n+(x.def||0),0),equipped:!!gear.length,element:w?.element||gear.find(x=>x.element)?.element||'',gear:w?.icon||gear[0]?.icon||'',gearId:w?.id||gear[0]?.id}}
export const deliveryPrice=x=>Math.max(1,Math.floor(x.cost*.9))
export const castleGearReady=s=>[['weapon','icon-sword'],['shield','icon-shield'],['armor','icon-armor']].every(([slot,icon])=>s.items.some(x=>x.id===s.equipment?.[slot]&&x.icon===icon&&regionAllows(x,shopRegion(s)||0)))
export const rearPathOpen=s=>!!weddingFor(s,0)?.departureSeen
// Four fictional RPG encounters: three guard trials, then one boss duel.
export function castleBattle(s,stage){
 if(!castleGearReady(s)||!Number.isInteger(stage)||stage<1||stage>4)return null;
 const base=bossFor(bossDate(generation(s.day)),s.patternSeed,false,s.region),g=base.g;
 const target=stage===4?{...base,count:1}:{...base,isBoss:false,stage,count:1,name:`마왕성 수호 기사 ${stage}/3`,hp:Math.ceil((55+stage*25+25*(g-1))*(1+.18*(s.region||0))),atk:17+stage*3+3*(g-1)+4*(s.region||0),def:4+stage*2+2*(g-1)+2*(s.region||0)};
 const enemies=enemiesFor(target).map(e=>({...e,name:target.name}));
 return {boss:target,enemies,events:[],hp:target.hp,team:[merchantMember(s)],turn:0,log:[stage===4?'마왕과의 일대일 결투!':`수호 기사 ${stage}/3 · 도전 시작`],done:'',castleChallenge:true,castleStage:stage};
}
export const DEVICE_COST={phone:1200,computer:1500}
export function buyDevice(s,k){const p=DEVICE_COST[k];return !p||s.ended||!s.fridge||s[k]||s.gold<p?s:{...s,[k]:true,gold:s.gold-p}}
export const couponAvailable=s=>((s.patternSeed+s.day*17)%5+5)%5===0&&!s.couponUsedDays?.includes(s.day)
export function cartQuote(s,cart,coupon){const goods=officialGoods(s.day,shopRegion(s),false,s.secretRoute==='hungry');const lines=Object.entries(cart).flatMap(([id,q])=>{const x=goods.find(x=>x.id===+id);return x&&Number.isSafeInteger(q)&&q>0&&q<=99?[{id:x.id,qty:q,name:x.name,price:deliveryPrice(x)}]:[]});const count=lines.reduce((n,x)=>n+x.qty,0),subtotal=lines.reduce((n,x)=>n+x.qty*x.price,0),applied=!!coupon&&couponAvailable(s),total=applied?Math.floor(subtotal*.85):subtotal;return {lines,count,subtotal,total,applied}}
export function checkout(s,cart,coupon){const q=cartQuote(s,cart,coupon);if(s.ended||!s.computer||s.computerBroken||(!s.endless&&s.day>=30)||!q.count||s.gold<q.total)return s;return {...s,gold:s.gold-q.total,couponUsedDays:q.applied?[...(s.couponUsedDays||[]),s.day]:s.couponUsedDays,parcelOrders:[...(s.parcelOrders||[]),...q.lines.map(x=>({id:x.id,qty:x.qty,day:s.day+1}))]}}
export const readyParcels=s=>(s.parcelOrders||[]).filter(o=>o.day<=s.day)
export function collectParcels(s){const due=readyParcels(s);if(!due.length||s.ended)return s;return {...s,parcelOrders:s.parcelOrders.filter(o=>o.day>s.day),items:s.items.map(x=>({...x,stock:x.stock+due.filter(o=>o.id===x.id).reduce((n,o)=>n+o.qty,0)}))}}
export function phoneOffer(s){if(!s.phone||!s.dayResult||s.phoneDay===s.day||s.ended)return null;const pool=demandGoods(s.day,shopRegion(s),marketSince(s)).filter(x=>x.icon!=='icon-ticket');const x=pool[(s.day+(s.patternSeed||0))%pool.length];return x?{id:x.id,name:x.name,price:Math.round(x.price*1.2)}:null}
export function fulfillPhone(s){const o=phoneOffer(s);if(!o||!s.items.some(x=>x.id===o.id&&x.stock>0))return s;return {...s,progress:{...tradeProgress(s,s.items.find(x=>x.id===o.id),true,false),dailyServed:stats(s).dailyServed},soldCount:(s.soldCount||0)+1,phoneDay:s.day,gold:s.gold+o.price,rating:Math.min(5,s.rating+.1),items:s.items.map(x=>x.id===o.id?{...x,stock:x.stock-1}:x)}}
export const canLineage=s=>!!rearChoice(s)

export const TRAVEL_COST=50000
export function buyTravelTicket(s){return s.ended||s.tutorial||!s.computer||s.computerBroken||s.gold<TRAVEL_COST?s:finishEnding({...s,gold:s.gold-TRAVEL_COST},'travel')}
