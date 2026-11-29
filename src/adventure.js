import {bossFor,enemiesFor,BOSS_INTERVAL} from './campaign.js'
import {officialGoods} from './marketRules.js'
export const ENDINGS=[
 ['good','전설의 상인','30일 동안 공략에 한 번도 실패하지 않고 평판 60% 이상을 유지해 보자.','왕국 최고의 상인으로 이름을 남겼다.'],
 ['bad','마지막 장부','30일 영업을 마치되 전설의 상인 조건을 충족하지 못하면…','마지막 장부를 덮고 새로운 시작을 준비한다.'],
 ['bankrupt','닫힌 상점','자리세를 감당하지 못하면 어떻게 될까?','상점은 문을 닫았다.'],
 ['demon','새로운 마왕의 탄생','첫 마왕을 쓰러뜨린 뒤 창고의 수수께끼를 풀어 보자.','마왕의 왕좌를 계승했다.'],
 ['lineage','끊어진 마왕의 대','부부싸움 이후 갈림길의 작은 숲길이 열린다. 마왕의 딸이 떠나는 밤을 목격하고 다음 날 검을 착용해 뒷문을 찾아가자.','마왕의 힘이 사라지고 끝없는 계승의 고리가 끊겼다.'],
 ['castle','상인의 마지막 공략','검, 방패, 갑옷을 착용하고 초보 시장의 마왕성 정문으로 가 보자. 세 번의 전투를 통과해야 한다.','상점주인이 직접 마왕을 쓰러뜨렸다.'],
 ['bananaLost','바나나의 성','초보 시장 아래 갈림길의 이상한 이름을 가진 성에는 뜻밖의 주인이 있다.','바나나 빔! 상인은 바나나 피조물로 변해 바나나 왕국의 주민이 되었다.'],
 ['bananaFree','바나나의 은혜','바나나에게 바나나를 판매한 기억은 사라지지 않는다.','바나나의 증언으로 풀려났지만 원래 상점은 이미 철거되었다. 상인은 바나나 마을에 새 상점을 열었다.'],
 ['tutorial','튜토리얼 성공','튜토리얼 모드에서 첫 영업과 공략, 야간 구매를 마쳐 보자.','위대한 상인으로 가는 첫 발걸음'],
 ['travel','해외여행','컴퓨터에서 아주 특별한 상품을 찾아보자.','드디어 이룬 꿈']]
export const endingId=s=>s.endingId||(s.demonEnding?'demon':s.bankrupt||s.gold<0?'bankrupt':s.losses===0&&s.rating>=3?'good':'bad')
export const finishEnding=(s,id)=>s.ended||s.endless?s:{...s,ended:true,endingId:id}
export const gearSlot=x=>!x?null:x.icon==='icon-shield'?'shield':x.icon==='icon-armor'?'armor':['icon-sword','icon-staff','icon-book','icon-shuriken','icon-talisman','icon-mace'].includes(x.icon)?'weapon':null
export function wear(s,id){const x=s.items.find(i=>i.id===id),slot=gearSlot(x);if(!slot||!x.stock||s.ended)return s;const old=s.equipment?.[slot];return {...s,equipment:{...s.equipment,[slot]:id},items:s.items.map(i=>({...i,stock:i.stock+Number(i.id===old)-Number(i.id===id)}))}}
export function unwear(s,slot){const id=s.equipment?.[slot];if(!id||s.ended)return s;return {...s,equipment:{...s.equipment,[slot]:null},items:s.items.map(i=>i.id===id?{...i,stock:i.stock+1}:i)}}
export function merchantMember(s){const gear=Object.values(s.equipment||{}).map(id=>s.items.find(x=>x.id===id)).filter(Boolean),w=gear.find(x=>gearSlot(x)==='weapon');return {name:s.playerName||'상점주인',merchant:true,i:0,hp:160,max:160,atk:20+(w?.atk||0),def:4+gear.reduce((n,x)=>n+(x.def||0),0),equipped:!!gear.length,element:w?.element||gear.find(x=>x.element)?.element||'',gear:w?.icon||gear[0]?.icon||'',gearId:w?.id||gear[0]?.id}}
export const deliveryPrice=x=>Math.max(1,Math.floor(x.cost*.9))
export const castleGearReady=s=>[['weapon','icon-sword'],['shield','icon-shield'],['armor','icon-armor']].every(([slot,icon])=>s.items.some(x=>x.id===s.equipment?.[slot]&&x.icon===icon))
export const rearPathOpen=s=>s.wedding?.argumentDay!=null
// Four fictional RPG encounters: three guard trials, then one boss duel.
export function castleBattle(s,stage){
 if(!castleGearReady(s)||!Number.isInteger(stage)||stage<1||stage>4)return null;
 const base=bossFor(Math.ceil(s.day/BOSS_INTERVAL)*BOSS_INTERVAL,s.patternSeed),g=base.g;
 const target=stage===4?{...base,count:1}:{...base,isBoss:false,stage,count:1,name:`마왕성 수호 기사 ${stage}/3`,hp:55+stage*25+25*(g-1),atk:17+stage*3+3*(g-1),def:4+stage*2+2*(g-1)};
 const enemies=enemiesFor(target).map(e=>({...e,name:target.name}));
 return {boss:target,enemies,events:[],hp:target.hp,team:[merchantMember(s)],turn:0,log:[stage===4?'마왕과의 일대일 결투!':`수호 기사 ${stage}/3 · 도전 시작`],done:'',castleChallenge:true,castleStage:stage};
}
export const DEVICE_COST={phone:1200,computer:1500}
export function buyDevice(s,k){const p=DEVICE_COST[k];return !p||s.ended||!s.fridge||s[k]||s.gold<p?s:{...s,[k]:true,gold:s.gold-p}}
export const couponAvailable=s=>((s.patternSeed+s.day*17)%5+5)%5===0&&!s.couponUsedDays?.includes(s.day)
export function cartQuote(s,cart,coupon){const goods=officialGoods(s.day,s.region,false,s.secretRoute==='hungry');const lines=Object.entries(cart).flatMap(([id,q])=>{const x=goods.find(x=>x.id===+id);return x&&Number.isSafeInteger(q)&&q>0&&q<=99?[{id:x.id,qty:q,name:x.name,price:deliveryPrice(x)}]:[]});const count=lines.reduce((n,x)=>n+x.qty,0),subtotal=lines.reduce((n,x)=>n+x.qty*x.price,0),applied=!!coupon&&couponAvailable(s),total=applied?Math.floor(subtotal*.85):subtotal;return {lines,count,subtotal,total,applied}}
export function checkout(s,cart,coupon){const q=cartQuote(s,cart,coupon);if(s.ended||!s.computer||(!s.endless&&s.day>=30)||!q.count||s.gold<q.total)return s;return {...s,gold:s.gold-q.total,couponUsedDays:q.applied?[...(s.couponUsedDays||[]),s.day]:s.couponUsedDays,parcelOrders:[...(s.parcelOrders||[]),...q.lines.map(x=>({id:x.id,qty:x.qty,day:s.day+1}))]}}
export const readyParcels=s=>(s.parcelOrders||[]).filter(o=>o.day<=s.day)
export function collectParcels(s){const due=readyParcels(s);if(!due.length||s.ended)return s;return {...s,parcelOrders:s.parcelOrders.filter(o=>o.day>s.day),items:s.items.map(x=>({...x,stock:x.stock+due.filter(o=>o.id===x.id).reduce((n,o)=>n+o.qty,0)}))}}
export function phoneOffer(s){if(!s.phone||!s.dayResult||s.phoneDay===s.day||s.ended)return null;const pool=officialGoods(s.day,s.region,false).filter(x=>x.icon!=='icon-ticket');const x=pool[(s.day+(s.patternSeed||0))%pool.length];return x?{id:x.id,name:x.name,price:Math.round(x.price*1.2)}:null}
export function fulfillPhone(s){const o=phoneOffer(s);if(!o||!s.items.some(x=>x.id===o.id&&x.stock>0))return s;return {...s,phoneDay:s.day,gold:s.gold+o.price,rating:Math.min(5,s.rating+.1),items:s.items.map(x=>x.id===o.id?{...x,stock:x.stock-1}:x)}}
export const canLineage=s=>s.wedding?.departureSeen&&s.day===s.wedding.departureDay+1&&s.items.some(x=>x.id===s.equipment?.weapon&&x.icon==='icon-sword')

export const TRAVEL_COST=15000
export function buyTravelTicket(s){return s.ended||s.tutorial||s.endless||!s.computer||s.gold<TRAVEL_COST?s:finishEnding({...s,gold:s.gold-TRAVEL_COST},'travel')}
