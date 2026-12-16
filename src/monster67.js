import {eligibleJobs} from './jobDemand.js'
import {canEnchant, officialGoods, regionGrade, regionAllows, unlocked} from './marketRules.js'
import {shopRegion,marketSince} from './shopRegion67.js'
import {initialSale} from './negotiation.js'

const species = [
  ['고블린','icon-shield','동굴 순찰에 쓸 거야.'],
  ['마법 임프','icon-book','오늘은 새 주문을 시험할 거야.'],
  ['슬라임','icon-potion-red','먼 길을 통통 뛰어왔어.']
]
const characters = [
  ['성급함',35000,'빨리 골라 줘!'],
  ['느긋함',65000,'천천히 보여 줘.'],
  ['수집가',50000,'짝이 맞는 물건도 있니?']
]
const pick=(xs,rng)=>xs[Math.floor(rng()*xs.length)]

export function monsterVisitor(s,h,rng=Math.random){
  const region=shopRegion(s)
  const i=Math.floor(rng()*species.length)
  const [name,favorite,story]=species[i]
  const [personality,max,request]=pick(characters,rng)
  const jobs=eligibleJobs(s.day,region,marketSince(s)).filter(j=>j.job!=='바나나')
  const {job,goods}=pick(jobs,rng)
  const preference=goods.includes(favorite)&&rng()<.6?favorite:
    personality==='성급함'?goods[0]:pick(goods,rng)
  const extra=goods.filter(icon=>icon!==preference)
  const secondary=extra.length?pick(extra,rng):null
  const products=officialGoods(s.day,region)
  const budget=products.filter(x=>[preference,secondary].includes(x.icon))
    .reduce((sum,x)=>sum+initialSale(x,region),0)
  return {...h,i,name,job,region,monster:true,poor:false,pig:false,banana:false,
    oldItem:null,personality,max,left:max,preference,secondary,preferenceElement:'',
    preferenceGrade:region&&canEnchant({icon:preference})?regionGrade(region):'',
    gold:Math.max(h.gold,budget),greeting:story+' '+request}
}

// The second item has a fixed price. The main item retains its negotiated price.
export function extraOffer(s,h,item,price){
  if(!h?.monster || !h.secondary || s.ended || !item?.stock || item.icon!==h.preference ||
     !Number.isSafeInteger(price) || price<1) return null
  const region=shopRegion(s)
  const valid=x=>x.stock>0 && regionAllows(x,region) && unlocked(x,s.day,region)
  if(!s.items.some(x=>x.id===item.id && valid(x))) return null
  const extra=s.items.find(x=>x.icon===h.secondary && x.id!==item.id && valid(x) && !x.element)
  if(!extra) return null
  const amount=initialSale(extra,region)
  return price+amount<=h.gold?{id:extra.id,name:extra.name,amount}:null
}
