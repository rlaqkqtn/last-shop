import {officialGoods} from './marketRules.js'
import {shopRegion} from './shopRegion67.js'
import {FIELD_W,FIELD_H,buildings,fences,trees,residents,fieldNPCs,sentries,insideFence,fieldBlocked} from './field65.js'
import {wallAt} from './districts.js'
import {terrainBlocked} from './map67.js'
import {isRest,bossDay} from './calendar.js'

// Flood the walkable ground once. Expand obstacles by a half-step plus foot radius.
let land
export function reachableSites(){
  if(land)return land
  const step=24, cols=FIELD_W/step, rows=FIELD_H/step
  const solid=new Uint8Array(rows*cols)
  function block(x,y,w,h){
    for(let j=Math.max(0,Math.ceil((y-h-12)/step));j<=Math.min(rows-1,(y+h-12)/step);j++){
      const left=Math.max(0,Math.ceil((x-w-12)/step))
      const right=Math.min(cols-1,Math.floor((x+w-12)/step))
      if(right>=left)solid.fill(1,j*cols+left,j*cols+right+1)
    }
  }
  for(const t of trees)block(t.x,t.y,8*t.scale+21,8*t.scale+21)
  for(const b of buildings)block(b.x,b.y,b.w/2+22,b.h/2+22)
  for(const n of [...fieldNPCs,...residents])block(n.x,n.y,58,68)
  for(const n of sentries)block(...n.post,78,78)
  const coord=i=>[(i%cols)*step+12,Math.floor(i/cols)*step+12]
  for(let i=0;i<solid.length;i++){
    const p=coord(i)
    if(p[0]>440&&p[0]<830&&p[1]<330||p.some(v=>v<36)||p[0]>FIELD_W-36||p[1]>FIELD_H-36||wallAt(p,21)||terrainBlocked(p,21)||fences.some(f=>insideFence(p,f,55)))solid[i]=1
  }
  let largest=[]
  for(let i=0;i<solid.length;i++){
    if(solid[i])continue
    const queue=[i];solid[i]=1
    for(let k=0;k<queue.length;k++){
      const at=queue[k]
      for(const j of [at-1,at+1,at-cols,at+cols])if(!solid[j]){solid[j]=1;queue.push(j)}
    }
    if(queue.length>largest.length)largest=queue
  }
  return land=largest.map(coord)
}
export const dealers67=[
  ['gear','다린','장비',['sword','shield','armor','mace','warblade','ward']],
  ['magic','시엘','마법',['staff','book','potion-blue']],
  ['loot','루크','전리품',[]],
  ['food','미미','식품',['banana','pizza','potion-red']],
  ['rare','노아','희귀품',['ticket','talisman','shuriken']],
  ['used','로웬','중고품',[]]
].map(([id,name,trade,goods],i)=>({id,name,trade,goods,sprite:'resident652-'+i+'-0-0',index:i}))
export const scattered=s=>!s.endless&&!s.tutorial&&['move1','move2','central'].includes(s.world64?.home)
const placements=new Map()
export function markets(s){
  if(!scattered(s))return []
  const cycle=s.world64.marketCycle||0, seed=s.patternSeed||0
  const key=seed+':'+cycle
  if(!placements.has(key)){
    let v=(seed^Math.imul(cycle+1,0x9e3779b1))>>>0
    const pool=reachableSites(), slots=[]
    const probe={day:6,world64:{home:'central',location:'central'}}
    for(const d of dealers67){
      let found=false
      for(let k=0;k<pool.length;k++){
        v=(Math.imul(v,1664525)+1013904223)>>>0
        const [x,y]=pool[Math.floor(v/2**32*pool.length)]
        if(slots.some(m=>Math.hypot(x-m.x,y-m.y)<200)||fieldBlocked(probe,[x,y]))continue
        slots.push({...d,x,y,label:d.name+' · '+d.trade,service:'fieldDealer'})
        found=true;break
      }
      if(!found)throw Error('밀매상 배치 가능한 지형 부족')
    }
    if(placements.size>=32)placements.clear()
    placements.set(key,slots)
  }
  return placements.get(key)
}
export const knownMarkets=s=>markets(s).filter(d=>s.world64?.tunnels?.includes(d.id))
export const dealerStock=(s,d)=>officialGoods(s.day,shopRegion(s),false,s.pizzaUnlocked)
  .filter(x=>d.goods.includes(x.icon.slice(5)))
export function marketRollover(s){
  if(!scattered(s)||!bossDay(s.day))return {}
  return {tunnelOpen:false,tunnelFund:0,world64:{...s.world64,tunnels:[],
    marketCycle:(s.world64.marketCycle||0)+1}}
}
export function discoverMarket(s,id){
  if(!scattered(s)||s.ended||!isRest(s.day)||!dealers67.some(d=>d.id===id))return s
  const tunnels=s.world64.tunnels||[]
  if(tunnels.includes(id))return s
  return {...s,tunnelOpen:true,tunnelFund:500,world64:{...s.world64,tunnels:[...tunnels,id]}}
}
export const connected=s=>dealers67.filter(d=>s.world64?.tunnels?.includes(d.id))
