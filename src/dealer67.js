import {officialGoods} from './marketRules.js'
import {shopRegion} from './shopRegion67.js'
export const marketStops=[[829,1737],[2322,838],[1153,2778],[3103,1348],[1909,3229],[4213,1438],
  [5227,2274],[3521,2223],[4828,2000],[4784,3431],[4901,4820],[5507,2781],[2284,5047]]
export const dealers67=[
  ['gear','다린','장비',['sword','shield','armor','mace']],
  ['magic','시엘','마법',['staff','book','potion-blue']],
  ['loot','루크','전리품',[]],
  ['food','미미','식품',['banana','pizza','potion-red']],
  ['rare','노아','희귀품',['ticket','talisman','shuriken']],
  ['used','로웬','중고품',[]]
].map(([id,name,trade,goods],i)=>({id,name,trade,goods,sprite:'resident652-'+i+'-0-0',index:i}))
export const scattered=s=>!s.endless&&!s.tutorial&&['move1','move2'].includes(s.world64?.home)
export function markets(s){
  if(!scattered(s))return []
  return dealers67.map(d=>{
    const [x,y]=marketStops[(d.index*2+(s.world64.marketCycle||0)*5)%marketStops.length]
    return {...d,x,y,label:d.name+' · '+d.trade,service:'fieldDealer'}
  })
}
export const dealerStock=(s,d)=>officialGoods(s.day,shopRegion(s),false,s.pizzaUnlocked)
  .filter(x=>d.goods.includes(x.icon.slice(5)))
export function marketRollover(s){
  if(!scattered(s)||s.day%7!==4)return {}
  return {tunnelOpen:false,tunnelFund:0,world64:{...s.world64,tunnels:[],
    marketCycle:(s.world64.marketCycle||0)+1}}
}
export function discoverMarket(s,id){
  if(!scattered(s)||s.ended||(s.day-1)%7<4||!dealers67.some(d=>d.id===id))return s
  const tunnels=s.world64.tunnels||[]
  if(tunnels.includes(id))return s
  return {...s,tunnelOpen:true,tunnelFund:500,world64:{...s.world64,tunnels:[...tunnels,id]}}
}
export const connected=s=>dealers67.filter(d=>s.world64?.tunnels?.includes(d.id))
