import {world,changeWorld,canExplore,canEnter,hostileVillage,has,PLACES} from './world64.js'
import {spawnAt,sentries,fieldBlocked,MAP_SCHEMA} from './field65.js'
export function installPortal(s){
 const w=world(s)
 if(s.ended||w.home==='home'||w.location!==w.home||w.homePortal||!has(s,'portal')||s.gold<20000)return s
 return changeWorld({...s,gold:s.gold-20000},{homePortal:true})
}
export function transit(s,to,portal=false){
 const w=world(s),fee=portal?0:200
 if(!canExplore(s)||s.ended||s.gold<fee||!Object.hasOwn(PLACES,to)||!canEnter(s,to)||hostileVillage(s,to)||to===w.location)return s
 if(portal&&(!w.homePortal||w.home!==w.location))return s
 if(to==='city'&&(!portal||!has(s,'portal')))return s
 if(![w.home,'home','move1','move2','central','city'].includes(to)&&!w.visited?.includes(to)&&!has(s,'trust-'+to))return s
 const next=changeWorld({...s,gold:s.gold-fee},{location:to,exploring:true,mapSchema:MAP_SCHEMA})
 const gate=sentries.find(g=>g.area===to&&g.direction==='↑')
 const p=gate?[gate.post[0],gate.post[1]+30]:null
 const mapPos=p&&!fieldBlocked(next,p)?p:spawnAt(next,to)
 return fieldBlocked(next,mapPos)?s:changeWorld(next,{mapPos})
}
