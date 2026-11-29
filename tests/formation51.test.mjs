import assert from 'node:assert/strict'
import {JOBS,memberFor} from '../src/town.js'
import {JOB_POSITION,formationFor,frontTargets,preferredPosition} from '../src/formation.js'
import {catalog} from '../src/items.js'
import {action,bossFor,enemiesFor} from '../src/campaign.js'
assert.equal(catalog.find(x=>x.id===12).name,'매직 패스')
assert.equal(Object.keys(JOB_POSITION).length,JOBS.length)
const member=job=>memberFor({job,i:JOBS.indexOf(job),name:job},{equipped:true,atk:34})
let n=0
for(let a=0;a<12;a++)for(let b=0;b<12;b++)for(let c=0;c<12;c++){
 const team=[a,b,c,a,b,c].map(i=>member(JOBS[i])),slots=formationFor(team)
 assert.equal(new Set(slots.map(s=>`${s.col}-${s.slot}`)).size,6)
 for(const row of ['front','rear'])assert.equal(slots.filter(s=>s.row===row).length,3)
 for(const i of frontTargets(team))assert.equal(slots[i].row,'front')
 const next=team.map((h,i)=>({...h,hp:slots[i].row==='front'?0:h.hp}));assert.deepEqual(formationFor(next),slots);assert(frontTargets(next).every(i=>slots[i].row==='rear'));n++
}
assert.equal(preferredPosition({merchant:true,gear:'icon-staff'}),'front')
assert.equal(formationFor([member('마법사')])[0].row,'rear')
const team=[member('마법사'),member('기사')],boss=bossFor(1);const battle={boss,enemies:enemiesFor(boss),team,turn:1,nextSide:'enemy',events:[],log:[]};const hit=action(battle,()=>0);assert.equal(hit.events[0].to,1);assert.equal(hit.team[0].hp,team[0].hp)
const fallen=action({...battle,team:[team[0],{...team[1],hp:0}]},()=>0);assert.equal(fallen.events[0].to,0)
const aoe=action({...battle,boss:{...boss,pattern:{kind:'area',every:1,chance:1}}},()=>0);assert.deepEqual(aoe.events.map(e=>e.to),[0,1]);
console.log(`PASS: ${n} formations, fixed positions, front priority, rear fallback, area attacks, item spelling.`)
