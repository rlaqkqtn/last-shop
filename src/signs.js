import {villageSigns,fieldBlocked,pointOf,doorOf,buildings,trees,fieldNPCs,residents,PATHS,fenceSegments,distance,ancientAnchor,sentries} from './field65.js'
import {newWorld,PLACES} from './world64.js'
import {toField} from './map67.js'
import {wallAt} from './districts.js'
const sample={day:6,world64:{...newWorld(),home:'move1',location:'move1'}}
const obstacles=[...trees,...fieldNPCs,...residents,...sentries.map(g=>({x:g.post[0],y:g.post[1]}))]
for(const g of sentries){
  if(g.gate)obstacles.push({x:g.x,y:g.y},{x:g.x+16,y:g.y-9})
  else obstacles.push({x:g.post[0]+58,y:g.post[1]})
}
const roamingPaths=PATHS.filter(e=>e.type==='road'&&e.a!=='witch'&&e.b!=='witch')
  .filter((_,i)=>i%4===1).flatMap(e=>e.samples.slice(Math.floor(e.samples.length*.2),Math.ceil(e.samples.length*.8)+1))
const posts=[]
export function signClear(x,y){
  if(roamingPaths.some(([a,b])=>Math.abs(a-x)<64&&Math.abs(b-y)<62))return false
  if(wallAt([x,y],40)||fieldBlocked(sample,[x,y])||fieldBlocked(sample,[x,y+21]))return false
  if(buildings.some(b=>Math.abs(b.x-x)<b.w/2+42&&Math.abs(b.y-y)<b.h/2+70))return false
  if(fenceSegments.some(({p:[a,b,c,d]})=>x>=a-44&&x<=c+44&&y>=b-33&&y<=d+66))return false
  if(obstacles.some(o=>Math.abs(o.x-x)<62&&Math.abs(o.y-y)<79))return false
  if(posts.some(o=>Math.abs(o.x-x)<105&&Math.abs(o.y-y)<78))return false
  return !['tree','witch'].some(k=>distance(ancientAnchor(k),[x,y])<104)
}
const arrow=([x,y],[a,b])=>['→','↘','↓','↙','←','↖','↑','↗'][(Math.round(Math.atan2(b-y,a-x)*4/Math.PI)+8)%8]
function add(id,target,label,links,area,inside=false){
  for(let radius=46;radius<=470;radius+=15)for(let i=0;i<24;i++){
    const angle=i*Math.PI/12
    const x=Math.round(target[0]+radius*Math.cos(angle)),y=Math.round(target[1]+radius*Math.sin(angle))
    if(inside&&fieldBlocked({day:1,world64:{...newWorld(),home:area,location:area}},[x,y+21]))continue
    if(!signClear(x,y))continue
    const directions=links.map(([name,p])=>arrow([x,y],p)+' '+name)
    posts.push({id,area,x,y,label,direction:arrow([x,y],target),line:directions.join('  ·  '),target})
    return
  }
}
for(const g of villageSigns){
  const label=PLACES[g.area].name
  add(g.id,g.gate,label,[[label+' 입구',g.gate]],g.area,['home','move1','move2','central'].includes(g.area))
}
for(const area of ['home','move1','move2','central','kingdom','castle','tree','witch']){
  const p=doorOf(area),label=PLACES[area].name
  add('place-'+area,p,label,[[label,p],...buildings.filter(b=>b.area===area&&b.service==='official').map(b=>['공식 상회',[b.x,b.y]])],area)
}
for(const [id,p] of [['west',toField([63,50])],['east',toField([188,159])]]){
  add('lake-'+id,p,'호수',[['호수 · 물가 주의',p]],null)
}
for(const e of PATHS.filter(e=>e.type==='road')){
  add('fork-'+e.id,e.mid,'갈림길',[e.a,e.b].map(k=>[PLACES[k].name,pointOf(k)]),null)
}
export const signs=posts
export const signNear=p=>posts.find(g=>distance(p,[g.x,g.y])<=36)
