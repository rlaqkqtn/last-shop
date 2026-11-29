export const stepFor = (market, level=0) => Math.max(5, Math.round(market * (.05+.01*level) / 5)*5)
export const saleLimit = (hero,item,rating,level=0) => Math.max(0,Math.floor(Math.min(hero.poor&&hero.richRoll<Math.min(.65,.1+Math.max(0,item.price-120)*.0005)?hero.richGold:hero.gold,item.price*(.85+((hero.preference===item.icon||hero.preference===item.type?.toString()||hero.personality==='바나나')? .2:0)+(hero.personality==='바나나'?.30:0)+level*.06+rating*.06+.25*(hero.left/hero.max)-(hero.personality==='구두쇠'?.12:0)))))
export const lootLimit = (offer,patience,level=0) => Math.ceil(offer.market*(.65-.035*level+.25*(1-patience/100)))
export const initialSale = item => Math.max(1,Math.floor(item.price*.7))
export const initialLoot = offer => offer.market
