export const stepFor = (market, level=0) => Math.max(5, Math.round(market * (.05+.01*level) / 5)*5)
export const regionalSaleFactor=r=>[1,1.25,1.5,2][r]||1
export const saleLimit = (hero,item,rating,level=0) => Math.max(0,Math.floor(Math.min(hero.poor&&hero.richRoll<Math.min(.65,.1+Math.max(0,item.price-120)*.0005)?hero.richGold:hero.gold,item.price*regionalSaleFactor(hero.region)*(.85+((hero.preference===item.icon||hero.preference===item.type?.toString()||hero.personality==='바나나')? .2:0)+(hero.personality==='바나나'?.30:0)+level*.06+rating*.06+.25*(hero.left/hero.max)-(hero.personality==='구두쇠'?.12:0)))))
export const lootLimit = (offer,patience,level=0) => Math.ceil(offer.market*(.65-.035*level+.25*(1-patience/100)))
export const initialSale = (item,region=0) => Math.max(1,Math.round((item.cost??item.price*.7)*1.03))
export const initialLoot = offer => offer.market

export function quoteRaise(hero,item,price,rating,level=0){
  const step=stepFor(item.price,level)
  const rate=({'바나나':.02,'성급함':.06,'느긋함':.03,'구두쇠':.05})[hero.personality]??.04
  const left=Math.max(0,hero.left-hero.max*rate*step/(item.price*.05))
  const limit=saleLimit({...hero,left},item,rating,level)
  const floor=hero.max*(({성급함:.15,느긋함:.02,구두쇠:.1,까다로움:.12})[hero.personality]??.05)
  const accepted=left>floor&&price+step<=limit
  return {left,limit,accepted,price:accepted?price+step:price}
}
