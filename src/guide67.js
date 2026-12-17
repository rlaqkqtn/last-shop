import {carriedCount,spentSkill} from './progression66.js'
import {isRest} from './world64.js'

export function learned(s,key){
  if(!s || s.guide67?.[key] || s.ended)return s
  return {...s,guide67:{...s.guide67,[key]:true}}
}
export const afterSuccess=(s,next,key)=>s===next?s:learned(next,key)

export function trackAction(s,n){
  if(!s||!n||s===n||s.ended||s.endless||s.tutorial)return n
  const before=s.world64||{}, after=n.world64||{}
  if((n.soldCount||0)>(s.soldCount||0))n=learned(n,'sale')
  if(n.lootItems?.length>s.lootItems?.length||n.usedItems?.length>s.usedItems?.length)n=learned(n,'buy')
  if(!s.dayResult && ['win','loss'].includes(n.dayResult))n=learned(n,'battle')
  if(spentSkill(n)>spentSkill(s))n=learned(n,'skill')
  if(carriedCount(n)>carriedCount(s))n=learned(n,'pickup')
  if(carriedCount(n)<carriedCount(s)&&n.items?.some((v,i)=>v.stock>s.items[i]?.stock))n=learned(n,'unload')
  if(isRest(n.day)&&after.exploring&&before.exploring&&after.mapPos&&before.mapPos&&after.mapPos.some((v,i)=>v!==before.mapPos[i]))n=learned(n,'explore')
  if(!s.tunnelOpen&&n.tunnelOpen)n=learned(n,'tunnel')
  if(Object.keys(after.flags||{}).some(k=>k.startsWith('trust-')&&!before.flags?.[k]))n=learned(n,'guard')
  if(before.home==='home'&&after.home!=='home')n=learned(n,'move')
  return n
}

export function goals(s){
  const w=s.world64||{}
  return [
    ['walk','방향키로 상점 안을 걸어 보세요.'],
    ['haggle','손님에게 맞는 상품을 고르고 가격을 한 단계 올려 보세요.'],
    ['sale','손님의 선호 상품을 판매하세요.'],
    ['close','손님이 떠나면 영업 종료를 눌러 공략을 시작하세요.'],
    ['battle','공략 결과를 확인하세요.',s.guide67?.close],
    ['buy','전리품이나 중고품을 매입하세요.',s.pendingOffers?.length||s.day>1],
    ['skill','스킬 메뉴에서 포인트를 사용하세요.',s.day>=3],
    ['gate','휴일입니다. 마을 입구의 문지기에게 말을 걸고 밖으로 나가세요.',isRest(s.day)],
    ['explore','휴식일에 상점 밖에서 월드를 걸어 보세요.',isRest(s.day)],
    ['tunnel','밀매상을 직접 찾아 새 땅굴을 여세요.',isRest(s.day)&&w.home!=='home'],
    ['guard','이사 전 돼지·당근·사과 마을 또는 두 성 입구의 문지기에게 부탁을 수락하고 물품을 전달하세요.',isRest(s.day)&&w.home==='home'],
    ['move','이사 부지에서 상점 배치를 정하고 이사하세요.',isRest(s.day)&&w.home==='home'],
    ['layout','상점 배치에서 가구를 바꾸고 저장하세요.',w.home!=='home'],
    ['order','창고 PC에서 장바구니를 결제하세요.',s.computer&&!s.computerBroken],
    ['pickup','창고 뒷문 너머 배송 마당에서 상자를 드세요.',s.parcelOrders?.some(p=>p.day<=s.day)],
    ['unload','창고 재고 보관함에서 상자를 내려놓으세요.',carriedCount(s)>0],
    ['forge','모루에서 상품에 속성을 부여하세요.',w.forge]
  ].filter(row=>row.length===2||row[2]||s.guide67?.[row[0]])
}
