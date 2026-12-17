import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {cityLife,citySpeaker,cityBlocked} from '../src/cityLife.js'
import {blocked,walk,portalAt} from '../src/movement.js'
import {mayContinueEnding,continueEnding,endingPresentation} from '../src/endingContinuation.js'
import {ENDINGS,endingId,finishEnding} from '../src/adventure.js'
function reachable(room,region){
 const [w,h]=room==='city'?[480,320]:[720,460],c={large:true,night:true,townRegion:region,atHome:true,oldTown:region===0,couple:true,wedding:true};
 const p=room==='city'?{x:240,y:300}:{x:92,y:420};const q=[p],seen=new Set([`${p.x},${p.y}`]);
 for(let i=0;i<q.length;i++)for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const n=walk(room,q[i],dx,dy,4,w,h,c),k=`${n.x},${n.y}`;if(!seen.has(k)){seen.add(k);q.push(n)}}
 for(const n of cityLife(room,region).people){assert(existsSync(new URL(`../public/pixel/${n.sprite}.png`,import.meta.url)));assert.equal(citySpeaker(room,region,n)?.name,n.name);assert(q.some(p=>!blocked(room,p.x,p.y,c)&&citySpeaker(room,region,p)?.name===n.name),`${room} ${region} ${n.name} unreachable`)}
 for(const b of cityLife(room,region).buildings){assert(cityBlocked(room,region,b.x,b.y+b.h/2));assert(blocked(room,b.x,b.y+b.h/2,c))}
 if(room==='town')for(const action of ['townExit','bazaar','official','wedding'])assert(q.some(p=>portalAt(room,p,c)?.[0]===action),`portal ${action} inaccessible`);
 else assert(q.some(p=>portalAt(room,p,c)?.[0]==='cityBack'));
}
assert.equal(cityLife('town',0).people.length,0);assert.equal(cityLife('city').people.length,5);assert.equal(cityLife('city').buildings.length,4);reachable('city',0);for(let i=1;i<=3;i++){assert.equal(cityLife('town',i).people.length,i===1?5:4);assert.equal(cityLife('town',i).buildings.length,2);reachable('town',i)}
const base={day:18,gold:12345,dayResult:'win',region:2,items:[{id:3,stock:5}],designs:{3:['#fff']},wedding:{attended:true},demonEquipped:true,party:[]};
const terminal=new Set(['demon','greatDemon','good','neutral','treeRestored','conquest','lastCustomer','bankrupt','tutorial','trueShop','warKingdom','warDemon']);
for(const [id] of ENDINGS){const ended=finishEnding(base,id),first=endingPresentation(null,id,{});assert(!first.repeat);assert.equal(endingPresentation(first,id,{[id]:{}}),first);assert.equal(mayContinueEnding(ended,id,false),id==='happyFamily');if(id!=='happyFamily')assert.equal(continueEnding(ended,id,false),ended);const repeat=endingPresentation(null,id,{[id]:{}});assert(repeat.repeat);assert.equal(mayContinueEnding(ended,id,true),!terminal.has(id));const resumed=continueEnding(ended,id,true);if(terminal.has(id)){assert.equal(resumed,ended);continue}assert(!resumed.ended);assert.equal(resumed.endingId,null);assert.equal(resumed.gold,base.gold);assert.equal(resumed.dayResult,base.dayResult);assert.equal(resumed.day,base.day);assert.equal(resumed.items,base.items);assert.equal(resumed.designs,base.designs);assert(resumed.skippedEndings[id]);assert.equal(endingId(finishEnding(resumed,'castle')),'castle')}
for(const flags of [{bankrupt:true},{gold:-1},{tutorial:true},{endless:true}])assert(!mayContinueEnding({...base,ended:true,...flags},'castle',true));
console.log('PASS: 18 NPC dialogue points, 10 building footprints, city exit and 12 regional portals; all 31 first/repeated endings, continuation and terminal exceptions.');

for(const id of ['demon','greatDemon']){
 const s={...base,endless:true,endingId:id,ended:true}
 const resumed=continueEnding(s,id,false)
 assert.ok(resumed.demonMerchant&&!resumed.ended&&resumed.demonEquipped)
}
