import {signs} from '../src/signs.js'
import {residents} from '../src/field65.js'
import assert from 'node:assert/strict';
import {fieldBlocked,spawnAt,pointOf,LAND_IDS,FIELD_W,FIELD_H,VIEW_W,VIEW_H,trees,buildings,bridges,cameraOf,stepField,profileFor,MAP_SCHEMA,savedPosition,entranceNear,OPEN_VILLAGES,fieldNPCs,npcNear,villageNear,fences,fenceBlocked,serviceNear,fenceSegments,visibleNPCs,PATHS,roadDistance} from '../src/field65.js';
import {newWorld,changeWorld,edgeOpen} from '../src/world64.js';
const s={day:6,world64:{...newWorld(),home:"move1",location:"move1"}};const step=8;
const nx=Math.ceil(FIELD_W/step),ny=Math.ceil(FIELD_H/step),seen=new Uint8Array(nx*ny);
const start=spawnAt(s);assert(!fieldBlocked(s,start));
assert(fieldBlocked(s,[-1,start[1]]));assert(fieldBlocked(s,[FIELD_W+1,100]));assert(fieldBlocked(s,[70*24+12,10*24+12]));
for(const b of buildings)assert(fieldBlocked(s,[b.x,b.y]),b.id);for(const t of trees)assert(fieldBlocked(s,[t.x,t.y]),t.id);
assert.deepEqual(cameraOf([0,0]),[-VIEW_W/2,-VIEW_H/2]);assert.deepEqual(cameraOf([FIELD_W,FIELD_H]),[FIELD_W-VIEW_W/2,FIELD_H-VIEW_H/2]);
assert.deepEqual(cameraOf([1000,800]),[1000-VIEW_W/2,800-VIEW_H/2]);assert.equal(profileFor(s).speed,172);
const queue=[Math.round(start[1]/step)*nx+Math.round(start[0]/step)];seen[queue[0]]=1;
for(let i=0;i<queue.length;i++){const k=queue[i],x=k%nx,y=k/nx|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const u=x+dx,v=y+dy,j=v*nx+u;if(u<0||v<0||u>=nx||v>=ny||seen[j]||fieldBlocked(s,[u*step,v*step]))continue;seen[j]=1;queue.push(j)}}
for(const id of LAND_IDS){const p=spawnAt(changeWorld(s,{location:id}),id);assert(!fieldBlocked(s,p),id);assert.equal(entranceNear(p),id);let can=false;for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++){const u=Math.round(p[0]/step)+x,v=Math.round(p[1]/step)+y;if(seen[v*nx+u])can=true}assert(can,id+' inaccessible')}
assert(!fieldBlocked(changeWorld(s,{location:'city'}),pointOf('city')));
assert.deepEqual(savedPosition(changeWorld(s,{mapPos:[0,0],mapSchema:MAP_SCHEMA})),start);
assert.deepEqual(savedPosition(changeWorld(s,{mapPos:start,mapSchema:MAP_SCHEMA})),start);
const free=[1000,900];let p=free;for(let i=0;i<10;i++)p=stepField(s,p,1,0,.016);assert(p[0]>free[0]);
console.log('PASS: camera clamps, real terrain/tree/building/river collisions, all '+LAND_IDS.length+' land entrances reachable, portal-only city, saved coordinates.');

assert.equal(FIELD_W,256*24);assert.equal(FIELD_H,256*24);assert(trees.length>=1000);
assert(!buildings.some(b=>b.area==='witch'||b.area==='tree'));
assert(trees.filter(t=>Math.hypot(t.x-pointOf('witch')[0],t.y-pointOf('witch')[1])<220).length>=30);
for(const id of OPEN_VILLAGES)assert(buildings.filter(b=>b.area===id).length>=3);
for(const n of fieldNPCs){
 assert.equal(villageNear([n.x,n.y]),n.area);
 const p=[n.x,n.y+30];assert.equal(npcNear(p)?.id,n.id);
 let can=false;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const x=Math.round(p[0]/step)+dx,y=Math.round(p[1]/step)+dy;if(seen[y*nx+x])can=true}
 assert(can,n.id+' unreachable');
}
console.log('PASS: enlarged continuous villages, 13 reachable residents, dense forest, no houses at witch/tree.');

const locked={day:6,world64:newWorld()};
for(const f of fences){const seg=fenceSegments.find(seg=>seg.area===f.id);assert(seg);const [a,b,c,d]=seg.p;assert(fenceBlocked(s,[(a+c)/2,(b+d)/2]));assert(!fenceBlocked(s,[f.x,f.bottom]));if(OPEN_VILLAGES.includes(f.id))assert.equal(fenceBlocked(locked,[f.x,f.bottom]),f.id!=='banana');}
for(const b of buildings.filter(b=>b.area==='move1'&&b.service))assert.equal(serviceNear(s,[b.x,b.y+b.h/2+17])?.service,b.service==='bazaar'?undefined:b.service);
console.log('PASS: village fence collisions, gated entrances, home services in continuous exterior.');

assert(!visibleNPCs(s).some(n=>n.area==='banana'&&n.role==='traveler'));
const liberated={...s,day:20};assert(visibleNPCs(changeWorld(liberated,{flags:{carrotFree:true}})).some(n=>n.area==='carrot'&&n.role==='traveler'));
assert(visibleNPCs(liberated).some(n=>n.area==='banana'&&n.role==='traveler'));
assert(!visibleNPCs(liberated).some(n=>n.area==='carrot'&&n.role==='traveler'));
for(const e of PATHS.filter(e=>e.type==='road'))for(const p of e.samples){assert(!fenceBlocked(s,p),e.a+'-'+e.b+' fence on road');}

for(const home of ['move1','move2']){const z=changeWorld({...s,day:13},{home,location:home});for(const e of PATHS.filter(e=>e.type==='road'))for(const p of e.samples)assert(!fieldBlocked(z,p),e.a+'-'+e.b+' blocked road for '+home)}

for(const obj of [...signs,...residents]){
  let reachable=false
  for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){
    const u=Math.round(obj.x/step)+i,v=Math.round(obj.y/step)+j
    if(seen[v*nx+u]&&Math.hypot(obj.x-u*step,obj.y-v*step)<35)reachable=true
  }
  assert.ok(reachable,'inaccessible '+obj.id)
}
