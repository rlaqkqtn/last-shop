import {guardPending} from "./world64.js"
import {residential,closed,wallAt,districts,resident,residentLine} from './districts.js'
import {markCut,stump} from './forestry.js'
import {centres,toField,tile,shoreDistance,terrainBlocked} from './map67.js'
import {terrainAt,width,height} from './terrain67.js'
import {markets,scattered} from './dealer67.js'
import {PLACES,EDGES,edgeOpen,world,entryReason,canExplore,has,hostileVillage} from './world64.js';
export const FIELD_W=width*tile,FIELD_H=height*tile,VIEW_W=760,VIEW_H=500,MAP_SCHEMA=670;
export const pointOf=id=>id==='city'?[360,3660]:toField(centres[id]);
export const WALK_PROFILES={foot:{speed:172,radius:8,land:true,water:false},horse:{speed:258,radius:10,land:true,water:false},bananaCar:{speed:344,radius:12,land:true,water:false},appleCar:{speed:688,radius:12,land:true,water:false}};
export const profileFor=s=>world(s).mounts?.includes(world(s).vehicle)?WALK_PROFILES[world(s).vehicle]||WALK_PROFILES.foot:WALK_PROFILES.foot;
export const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const cameraOf=p=>[p[0]-VIEW_W/2,p[1]-VIEW_H/2];
const random=i=>{const n=Math.sin(i*127.1+311.7)*43758.5453;return n-Math.floor(n)};
export const LAND_IDS=Object.keys(PLACES).filter(id=>id!=='city');
export const AREA_STYLES={
 kingdom:{roof:'#627e97',wall:'#c1c4bb',trim:'#f2d48c',ground:'#a0a9a5',sign:'왕국',kind:'castle'},
 castle:{roof:'#493953',wall:'#82788f',trim:'#e8a57a',ground:'#89838e',sign:'마왕성',kind:'castle'},
 pig:{roof:'#ad756e',wall:'#e7baa5',trim:'#d892a7',ground:'#ba9c79',sign:'돼지 마을',kind:'farm'},
 carrot:{roof:'#aa6b35',wall:'#e6c48d',trim:'#e6a04c',ground:'#b3a078',sign:'당근 마을',kind:'field'},
 banana:{roof:'#baa143',wall:'#eee0ad',trim:'#fae36b',ground:'#c2b38a',sign:'바나나 마을',kind:'archive'},
 apple:{roof:'#a05543',wall:'#d8b08c',trim:'#d67a65',ground:'#ad9e82',sign:'사과 마을',kind:'forge'},
 tree:{roof:'#456b3b',wall:'#9d8252',trim:'#9bcf92',ground:'#8a9e70',sign:'세계수',kind:'grove'},
 witch:{roof:'#4e6351',wall:'#ac9a76',trim:'#a5bd83',ground:'#9eab7e',sign:'노파의 숲',kind:'grove'},
 city:{roof:'#394c6b',wall:'#9aafb9',trim:'#87e5ee',ground:'#899eaa',sign:'미래 신도시',kind:'city'},
 home:{roof:'#8b5a3b',wall:'#dfb480',trim:'#f1d598',ground:'#b69f77',sign:'초기 상점',kind:'shop'},
 move1:{roof:'#647c99',wall:'#d0c29d',trim:'#98c5ef',ground:'#b7ae8c',sign:'이사 1',kind:'shop'},
 central:{roof:'#327c79',wall:'#ffe9b8',trim:'#f2ca6b',ground:'#739867',sign:'중앙 자유시',kind:'shop'},
 move2:{roof:'#795b8c',wall:'#cbb3d2',trim:'#d5a9f5',ground:'#a99ba9',sign:'이사 2',kind:'shop'}
};
const isRoad=e=>e.type==='road';
function curve(e){const a=pointOf(e.a),b=pointOf(e.b),dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1;let bend=isRoad(e)?Math.min(210,len*.32)*(e.id%2?1:-1):e.type==='old'?70:e.type==='magic'?-55:0;
 if(isRoad(e)&&(['home','move1'].every(k=>[e.a,e.b].includes(k))||['tree','castle'].every(k=>[e.a,e.b].includes(k))))bend=130;
 const c=[(a[0]+b[0])/2-dy/len*bend,(a[1]+b[1])/2+dx/len*bend];
 return {a,b,c,d:'M '+a.join(' ')+' Q '+c.join(' ')+' '+b.join(' ')};
}
export const PATHS=EDGES.filter(e=>e.type!=='portal').map(e=>{const {a,b,c,d}=curve(e);const steps=Math.max(100,2*Math.ceil(distance(a,b)/12));const samples=Array.from({length:steps+1},(_,i)=>{const t=i/steps;return a.map((v,j)=>(1-t)**2*v+2*t*(1-t)*c[j]+t*t*b[j])});return {...e,d,samples,mid:samples[steps/2]}});
export const roadDistance=(p,e)=>Math.min(...e.samples.map(q=>distance(p,q)));
export const riverDist=shoreDistance;
export const bridges=PATHS.filter(e=>e.type!=='broken').flatMap(e=>{
 const runs=[];let run=[];for(const p of e.samples){if(riverDist(p)<62)run.push(p);else if(run.length){runs.push(run);run=[]}}if(run.length)runs.push(run);
 return runs.filter(x=>x.length>1).map(points=>({e,points,d:'M '+points.map(p=>p.join(' ')).join(' L ')}))
});
// Ordinary settlements share the field; only special interiors change scene.
export const OPEN_VILLAGES=['pig','carrot','banana','apple'];
export const VILLAGE_ROLES={
 pig:[['king','핑크 돼지왕','pig'],['boar','멧돼지','boar'],['elder','늙은 돼지','pig']],
 carrot:[['leader','당근왕','carrot'],['traveler','여행하는 당근','carrot']],
 banana:[['leader','바나나왕','banana'],['engineer','바나나 연구원','banana'],['historian','바나나 기록관','banana'],['traveler','여행하는 당근','carrot']],
 apple:[['leader','사과왕','apple'],['engineer','사과 연구원','apple'],['researcher','제작 연구원','apple'],['envoy','사과 연락책','apple']]
};
export const fieldNPCs=OPEN_VILLAGES.flatMap(area=>{const [x,y]=pointOf(area);return VILLAGE_ROLES[area].map(([role,name,species],i)=>({id:area+'-'+role,area,role,name,species,job:role,personality:['친절함','호기심','신중함','쾌활함'][i],sprite:species,variant:i,x:x+[-92,95,-125,130][i],y:y+[(area==='carrot'||area==='banana')?69:35,34,125,130][i]}))});
export const villageNear=p=>OPEN_VILLAGES.map(id=>({id,d:distance(p,pointOf(id))})).filter(n=>n.d<190).sort((a,b)=>a.d-b.d)[0]?.id||null;
export const visibleNPCs=(state,visible=()=>true)=>fieldNPCs.filter(n=>visible(n.x,n.y)).filter(n=>n.role!=='traveler'||(state.day>=15&&(n.area==='banana'?!has(state,'carrotFree'):has(state,'carrotFree')))).map(n=>wander(n,state));
export const npcNear=(p,state)=>(state?visibleNPCs(state):fieldNPCs).map(n=>({...n,d:distance(p,[n.x,n.y])})).filter(n=>n.d<44).sort((a,b)=>a.d-b.d)[0]||null;
const roadClear=(x,y,w,h)=>!PATHS.filter(e=>e.type==='road').some(e=>e.samples.some(p=>Math.abs(p[0]-x)<w/2+25&&Math.abs(p[1]-y)<h/2+25));
const plannedNPCs=id=>{const [x,y]=pointOf(id);return [[x-100,y+85],[x+40,y+130],[x-135,y+160],[x-50,y+170],[x+90,y+185],[x-180,y+75],[x+180,y+25]]};
export const buildings=LAND_IDS.flatMap(id=>{const [x,y]=pointOf(id),kind=AREA_STYLES[id].kind;
 if(id==='witch'||id==='tree')return [];
 const local=['home','move1','move2','central'].includes(id),w=kind==='castle'?170:110,h=kind==='castle'?120:86;
 const all=[];
 const place=(name,dx,dy,w,h,extra={})=>{
 const choices=[[dx,dy],...[-1,1].flatMap(k=>[[-90*k,dy],[-145*k,dy],[dx+70*k,dy],[dx+120*k,dy],[dx,dy+80*k],[dx,dy+140*k]]),...((local?[-320,-240,-160,-80,0,80,160,240,320]:[-160,-90,0,90,160]).flatMap(xx=>(local?[-250,-190,-115,-30,70,150,230,290]:[-115,-30,70,150]).map(yy=>[xx,yy])))];
 const pos=choices.map(([a,b])=>[x+a,y+b]).find(([a,b])=>a-w/2>24&&a+w/2<FIELD_W-24&&b-h/2>24&&b+h/2<FIELD_H-24&&riverDist([a,b])>h/2+43&&roadClear(a,b,w,h)&&all.every(q=>Math.abs(a-q.x)>=(w+q.w)/2+32||Math.abs(b-q.y)>=(h+q.h)/2+36)&&fieldNPCs.every(n=>Math.abs(n.x-a)>w/2+23||Math.abs(n.y-b)>h/2+24)&&(!local||plannedNPCs(id).every(n=>Math.abs(n[0]-a)>w/2+20||Math.abs(n[1]-b)>h/2+20)));
 if(pos)all.push({id:id+'-'+name,area:id,x:pos[0],y:pos[1],w,h,...extra});
 };
 place('main',0,-(h/2+17),w,h,{main:true,variant:0});
 if(!all.length)all.push({id:id+'-main',area:id,x,y:y-h/2-17,w,h,main:true,variant:0});
 if(OPEN_VILLAGES.includes(id))for(const [i,[dx,dy,w,h]] of [[-128,-89,85,72],[132,-88,92,78],[-148,42,76,64],[152,44,80,68]].entries())place(i,dx,dy,w,h,{main:false,variant:i+1});
 if(local)for(const [service,dx,dy,w,h,label] of [['official',-215,-85,106,86,'공식 상회'],['bazaar',215,-85,106,86,'골목 시장'],['wedding',210,160,100,76,'결혼식장']])place(service,dx,dy,w,h,{service,label});
 return all
});
export const ancientAnchor=id=>{const [x,y]=pointOf(id);return [[x,y-55],[x+95,y-55],[x-95,y-55],[x+110,y+45],[x-110,y+45]].find(([a,b])=>roadClear(a,b,id==='tree'?80:56,id==='tree'?80:56))||[x,y-55]};
export const doorOf=id=>{if(id==='tree'||id==='witch'){const [x,y]=ancientAnchor(id);return [x,y+55]}const b=buildings.find(b=>b.area===id&&b.main);return b?[b.x,b.y+b.h/2+17]:pointOf(id)};
export const fences=[...OPEN_VILLAGES,'home','move1','move2','central'].map(id=>{const [x,y]=pointOf(id),local=!OPEN_VILLAGES.includes(id);return {id,x,y,left:x-(local?410:205),right:x+(local?410:205),top:y-(local?330:164),bottom:y+(local?370:202),gap:45}});
const sides=f=>[[f.left,f.top,f.right,f.top],[f.left,f.bottom,f.right,f.bottom],[f.left,f.top,f.left,f.bottom],[f.right,f.top,f.right,f.bottom]];
const openingCache=new Map();
const openings=(f,seg)=>{const [a,b,c,d]=seg,h=b===d,lo=h?a:b,hi=h?c:d,center=h?f.x:f.y,values=[center],key=f.id+seg.join(",");if(openingCache.has(key))return openingCache.get(key);for(const e of PATHS.filter(e=>e.type==='road'))for(const q of e.samples){if(Math.abs((h?q[1]:q[0])-(h?b:a))<14&&(h?q[0]:q[1])>=lo-20&&(h?q[0]:q[1])<=hi+20)values.push(h?q[0]:q[1])}const gaps=values.map(v=>[Math.max(lo,v-f.gap),Math.min(hi,v+f.gap)]).filter(([a,b])=>a<=b).sort((a,b)=>a[0]-b[0]);const result=[];for(const gap of gaps){const last=result.at(-1);if(last&&gap[0]-last[1]<36)last[1]=Math.max(last[1],gap[1]);else result.push(gap)}openingCache.set(key,result);return result};
export const fenceSegments=fences.flatMap(f=>sides(f).flatMap((seg,j)=>{const [a,b,c,d]=seg,h=b===d,lo=h?a:b,hi=h?c:d;let cursor=lo;const pieces=[];for(const [l,r] of openings(f,seg)){if(l>cursor)pieces.push([cursor,l]);cursor=Math.max(cursor,r)}if(cursor<hi)pieces.push([cursor,hi]);return pieces.map(([l,r],i)=>({id:f.id+'-'+j+'-'+i,area:f.id,p:h?[l,b,r,b]:[a,l,a,r]}))}));
// Merge overlapping road cuts before placing one marker beside each gate.
export const villageSigns = fences.flatMap(f => sides(f).flatMap((side, index) => {
  const gaps = []
  for (const [start, end] of openings(f, side)) {
    const last = gaps.at(-1)
    if (last && start <= last[1]) last[1] = Math.max(last[1], end)
    else gaps.push([start, end])
  }
  const horizontal = index < 2
  return gaps.map(([start,end], i) => {
    const center = (start + end) / 2
    const corner = horizontal ? side[0] : side[1]
    const previous = gaps[i-1]
    const crowded = horizontal && previous?.[0]===corner && start-previous[1]<125
    const edge = start===corner || crowded ? end : start
    return {
      id: 'sign-' + f.id + '-' + index + '-' + i, area: f.id,
      x: horizontal ? edge : side[0], y: horizontal ? side[1] : edge,
      gate: horizontal ? [center,side[1]] : [side[0],center],
      direction: ['↓','↑','→','←'][index]
    }
  })
}))
export const sentries=[
  ...villageSigns.filter(s=>s.area!=='banana').map(s=>({...s,post:s.gate})),
  ...['kingdom','castle'].map(area=>({id:'guard-'+area,area,post:doorOf(area)}))
]
export const guardLocked=(s,g)=>residential(g.area)?closed(s):!!entryReason(s,g.area)
export function guardPosition(s,g){
  if(guardLocked(s,g))return g.post
  if(!g.gate)return [g.post[0]+58,g.post[1]]
  return [g.x,g.y]
}
export function guardNear(s,p){
  return sentries.find(g=>distance(p,guardPosition(s,g))<46 && (residential(g.area)||guardLocked(s,g)||guardPending(s,g.area)))
}
export const insideFence=(p,f,pad=0)=>p[0]>f.left-pad&&p[0]<f.right+pad&&p[1]>f.top-pad&&p[1]<f.bottom+pad;
export const villageGateNear=p=>fences.find(f=>OPEN_VILLAGES.includes(f.id)&&sides(f).some(seg=>{const [a,b,c,d]=seg,h=b===d;return Math.abs((h?p[1]:p[0])-(h?b:a))<45&&openings(f,seg).some(([l,r])=>(h?p[0]:p[1])>=l&&(h?p[0]:p[1])<=r)}))?.id;
export const hostileAt=(state,p)=>fences.find(f=>hostileVillage(state,f.id)&&insideFence(p,f,-16))?.id;
export const fenceBlocked=(state,p,r=8)=>fences.some(f=>{if(OPEN_VILLAGES.includes(f.id)&&entryReason(state,f.id)&&insideFence(p,f,r))return true;return fenceSegments.filter(seg=>seg.area===f.id).some(({p:[a,b,c,d]})=>p[0]>=Math.min(a,c)-r-4&&p[0]<=Math.max(a,c)+r+4&&p[1]>=Math.min(b,d)-r-4&&p[1]<=Math.max(b,d)+r+4)});
export function serviceNear(state,p){
  const stall=markets(state).find(d=>distance(p,[d.x,d.y])<32)
  if(stall)return stall
  return buildings.filter(b=>b.area===world(state).home && b.service && !(scattered(state) && b.service==='bazaar'))
    .map(b=>({...b,d:distance(p,[b.x,b.y+b.h/2+17])})).filter(b=>b.d<32).sort((a,b)=>a.d-b.d)[0]||null
}
const districtRoster=area=>{const [x,y]=pointOf(area);return [
 {id:'local-walker',name:'산책하는 주민',role:'local',sprite:'resident652-0-0-0',x:x-100,y:y+85,line:'산책은 공짜라서 좋아요.'},
 {id:'local-traveler',name:'여행자',role:'local',sprite:'resident652-1-0-0',x:x+40,y:y+130,line:'표지판 글씨를 누가 지웠을까요?'},
 {id:'local-retired',name:'은퇴한 상인',role:'local',sprite:'resident652-2-0-0',x:x-135,y:y+160,line:'은퇴해도 장부 보는 습관은 남네요.'},
 {id:'local-story',name:'마을 이야기꾼',role:'local',sprite:'resident652-3-0-0',x:x-50,y:y+170,line:'예전에 노파가 피자 냄새를 따라가는 걸 봤어요.'},
 {id:'local-merchant',name:'동네 상인',role:'local',sprite:'resident652-4-0-0',x:x+90,y:y+185,line:'노란 손님에게 노란 물건을 팔면 기억해 준다던데요.'},
 {id:'local-elder',name:'오래된 주민',role:'local',sprite:'resident652-5-0-0',x:x-180,y:y+75,line:'직접 그린 물건을 팔면 꽤 특별한 기록이 남아요.'},
 {id:'local-taxi',name:'택시 기사',role:'taxi',sprite:'resident652-7-0-0',x:x+180,y:y+25,line:'지역 이동을 도와드립니다.'}
,...(['move1','move2','central'].includes(area)?[{id:'stable',name:'마구간 상인',role:'mount',sprite:'resident652-6-0-0',x:x-(area==='central'?300:220),y:y+190,line:'튼튼한 말을 판매합니다.'}]:[])
].map((n,i)=>resident(area,n,i))}
export const residents=districts.flatMap(districtRoster)
for(const area of ['move1','move2','central']){
  const [x,y]=doorOf(area)
  residents.push({id:'agent-'+area,area,name:area==='central'?'중앙 이사 담당자':area==='move1'?'왕국 이사 담당자':'마왕령 이사 담당자',job:'이사 담당자',personality:'꼼꼼함',role:'agent',sprite:'resident652-6-0-0',x:x+29,y:y+10,line:'상점을 옮길 곳을 정하셨나요?'})
}
const [kx,ky]=pointOf('kingdom')
residents.push(
  {id:'royal-hero',area:'kingdom',role:'hero',job:'용사',name:'왕국 용사 레온',sprite:'hero-0-0-0',personality:'성실함',x:kx-90,y:ky+80,line:'성 앞에서 기다리고 있었어요. 결혼 소식은 예식 담당자에게 물어보세요.'},
  {id:'royal-wedding',area:'kingdom',role:'wedding',job:'예식 담당자',name:'예식 담당자 리아',sprite:'resident652-2-0-0',personality:'차분함',x:kx+65,y:ky+104,line:'용사와 마왕의 딸의 결혼식 초대장을 확인해 드릴게요.'})
export const homeServiceNPCs=(state,visible=()=>true)=>residents
  .filter(n=>n.role!=='agent'||(world(state).home==='home'&&!['completed','closed'].includes(state.world64?.residents?.[n.id]?.quest)))
  .filter(n=>visible(n.x,n.y))
  .map(n=>({...wander(n,state),line:residentLine(state,n),quest:state.world64?.residents?.[n.id]?.quest||'available'}))
  .concat(roamingMerchants(state))
export const localNear=(state,p)=>homeServiceNPCs(state,(x,y)=>Math.abs(x-p[0])<70&&Math.abs(y-p[1])<70).map(n=>({...n,d:distance(p,[n.x,n.y])})).filter(n=>n.d<38).sort((a,b)=>a.d-b.d)[0]||null;

export const trees=[]
const corridors=new Set()
for(const e of PATHS) for(const [x,y] of e.samples){
  const a=Math.floor(x/tile),b=Math.floor(y/tile)
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)corridors.add((b+j)*width+a+i)
}
for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const id=y*width+x
  if(terrainAt(x,y)!=='숲'||corridors.has(id))continue
  const p=toField([x,y])
  if(fences.some(f=>insideFence(p,f,25)) || ['witch','tree'].some(k=>distance(p,doorOf(k))<50||distance(p,ancientAnchor(k))<50))continue
  trees.push({id,x:p[0],y:p[1],scale:.78+random(id)*.32,shade:id%3})
}
const treeGrid=new Map();for(const t of trees){const k=Math.floor(t.x/80)+':'+Math.floor(t.y/80);if(!treeGrid.has(k))treeGrid.set(k,[]);treeGrid.get(k).push(t)}
function nearbyTrees(x,y){const a=Math.floor(x/80),b=Math.floor(y/80),out=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)out.push(...(treeGrid.get((a+i)+':'+(b+j))||[]));return out}
export const nearbyTree=(s,p)=>nearbyTrees(...p)
  .filter(t=>!stump(s,t.id) && distance(p,[t.x,t.y])<=46)
  .sort((a,b)=>distance(p,[a.x,a.y])-distance(p,[b.x,b.y]))[0]
export function clearTree(s,p,id,tool){
  const w=world(s)
  if(s.ended || !canExplore(s) || w.location==='city' || !w.forestTools?.includes(tool) ||
     !['axe','saw'].includes(tool) || nearbyTree(s,p)?.id!==id || !Number.isInteger(id))return s
  return markCut(s,nearbyTree(s,p),tool)
}
export const gates=PATHS.filter(e=>e.gate||e.type==='magic'||e.type==='old'||e.type==='broken').map(e=>({e,p:e.samples.reduce((best,q)=>e.type!=='broken'&&bridges.some(b=>b.e.id===e.id)?(riverDist(q)<riverDist(best)?q:best):best,e.mid)}));
export function gateNear(state,p){return gates.find(g=>g.e.type!=='broken'&&g.e.type!=='old'&&!edgeOpen(state,g.e)&&distance(p,g.p)<60)}
export function entranceNear(p,city=false){return (city?['city']:LAND_IDS).map(id=>({id,d:distance(p,OPEN_VILLAGES.includes(id)?pointOf(id):doorOf(id))})).filter(n=>n.d<=40).sort((a,b)=>a.d-b.d)[0]?.id||null}
// A walker can overlap the player even while idle.
const solidNPC = n => ['king','leader','taxi','mount','guard'].includes(n.role);
function wander(n,state){if(!state.fieldClock||solidNPC(n)||['agent','hero','wedding'].includes(n.role))return n;const seed=[...n.id].reduce((a,c)=>a+c.charCodeAt(0),0),t=state.fieldClock*.00065+seed,dx=Math.sin(t)*24,dy=Math.sin(t*.7)*18,q=[n.x+dx,n.y+dy];if(buildings.some(b=>Math.abs(q[0]-b.x)<b.w/2+19&&Math.abs(q[1]-b.y)<b.h/2+19)||fenceBlocked(state,q,12)||riverDist(q)<48||nearbyTrees(...q).some(t=>distance(q,[t.x,t.y])<25)||PATHS.some(e=>e.type==='road'&&roadDistance(q,e)<22))return n;return {...n,x:q[0],y:q[1],moving:true,frame:Math.floor(state.fieldClock/180)%2,alternateStep:Math.floor(state.fieldClock/180)%4===3};}
function roamingMerchants(state){if(!canExplore(state))return [];return PATHS.filter(e=>e.type==='road'&&e.a!=='witch'&&e.b!=='witch').filter((_,i)=>i%4===1).slice(0,3).map((e,i)=>{const k=Math.floor(e.samples.length*.2)+Math.floor(e.samples.length*.6*(.5+.5*Math.sin((state.fieldClock||0)/12000+i))),p=e.samples[k];return {id:'roamer-'+i,name:'떠돌이 상인',role:'roamer',sprite:'resident652-1-1-'+Math.floor((state.fieldClock||0)/180)%2,x:p[0],y:p[1],line:'여행 중 발견한 물건을 판매합니다.',moving:true}});}
export function fieldBlocked(state,p,profile=profileFor(state),from=null){
 const [x,y]=p,r=profile.radius,city=world(state).location==='city';
 if(x<r+12||x>FIELD_W-r-12||y<r+15||y>FIELD_H-r-12)return true;
 if(city){const [cx,cy]=pointOf('city');return Math.abs(x-cx)>135-r||Math.abs(y-cy)>110-r;}

 if(x>484-r&&x<788+r&&y<240+r)return true;
 if(fenceBlocked(state,p,r))return true;
 if(sentries.some(g=>Math.abs(g.post[0]-x)<r+9&&Math.abs(g.post[1]-y)<r+9&&guardLocked(state,g)))return true;
 if(wallAt(p,r))return true;
 if(closed(state)&&!insideFence(p,fences.find(f=>f.id===world(state).home)||fences.find(f=>f.id==='home'),-r-4))return true;
 if(residents.some(n=>['taxi','mount'].includes(n.role)&&distance(p,[n.x,n.y])<r+8))return true;
 if(terrainBlocked(p,r)&&!bridges.some(b=>edgeOpen(state,b.e)&&b.points.some(q=>distance(p,q)<24-r/2)))return true;
 if(buildings.some(b=>Math.abs(x-b.x)<b.w/2+r&&Math.abs(y-b.y)<b.h/2+r))return true;
 if(fieldNPCs.some(n=>solidNPC(n)&&distance(p,[n.x,n.y])<r+9))return true;
 if(['tree','witch'].some(id=>{const [a,b]=ancientAnchor(id);return distance(p,[a,b])<(id==='tree'?37:24)+r}))return true;
 if(nearbyTrees(x,y).some(t=>!stump(state,t.id)&&distance(p,[t.x,t.y])<8*t.scale+r&&(!from||distance(from,[t.x,t.y])>=distance(p,[t.x,t.y]))))return true;
 if(gates.some(g=>!edgeOpen(state,g.e)&&distance(p,g.p)<17+r&&!PATHS.some(e=>e.type==='road'&&roadDistance(g.p,e)<16)))return true;
 return false;
}
export function stepField(state,pos,dx,dy,dt,profile=profileFor(state)){
 const length=Math.min(.05,dt)*profile.speed*(1+(Number(state.speed)||0)*.08)
 if(length>7&&!fieldBlocked(state,pos,profile)){
   const steps=Math.ceil(length/7)
   for(let i=0;i<steps;i++)pos=stepField(state,pos,dx,dy,Math.min(.05,dt)/steps,profile)
   return pos
 }
 if(!dx&&!dy)return pos;const mag=Math.hypot(dx,dy)||1,step=Math.min(.05,dt)*profile.speed*(1+(Number(state.speed)||0)*.08),vx=dx/mag*step,vy=dy/mag*step;
 const full=[pos[0]+vx,pos[1]+vy];if(!fieldBlocked(state,full,profile,pos))return full;
 const px=[pos[0]+vx,pos[1]];if(!fieldBlocked(state,px,profile,pos))return px;
 const py=[pos[0],pos[1]+vy];return !fieldBlocked(state,py,profile,pos)?py:pos;
}
export function spawnAt(state,id=world(state).location){
 const p=OPEN_VILLAGES.includes(id)?pointOf(id):doorOf(id);if(id==='city')return p;if(OPEN_VILLAGES.includes(id)&&entryReason(state,id))return [p[0],p[1]+225];return [p,[p[0],p[1]+22],[p[0]+30,p[1]+18],[p[0]-30,p[1]+18]].find(q=>!fieldBlocked(state,q))||p;
}
export function savedPosition(state){const w=world(state),p=w.mapSchema===MAP_SCHEMA&&w.mapPos;return Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&!fieldBlocked(state,p)?p:spawnAt(state);}
