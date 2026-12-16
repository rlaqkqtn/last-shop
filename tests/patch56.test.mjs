import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {ENDINGS} from '../src/adventure.js'
import {ENDING_SCENES,BANANA_SCENES} from '../src/endingScenes56.js'
import {COSTUMES,costumeUnlocked,avatarAsset,selectAppearance} from '../src/costumes.js'
import {residentPositions,residentSpeaker,residentLine,residentsFor} from '../src/residents56.js'
import {blocked,portalAt} from '../src/movement.js'
assert.equal(Object.keys(ENDING_SCENES).length,ENDINGS.length)
for(const [id] of ENDINGS){assert(ENDING_SCENES[id]?.length>=3);for(const s of ENDING_SCENES[id])assert(s.theme&&s.caption&&s.line&&Array.isArray(s.actors))}
assert.equal(BANANA_SCENES.length,7);assert.equal(BANANA_SCENES[4].line,'바나나 병사들: 폭파했습니다!');assert(BANANA_SCENES[5].line.includes('여기서 장사하게'))
assert(!costumeUnlocked('banana',{}));assert(costumeUnlocked('banana',{bananaLost:{day:8}}));assert(!costumeUnlocked('banana',{bananaFree:{day:8}}));assert.equal(selectAppearance({costume:'banana'},{}).costume,'normal');assert.equal(selectAppearance({costume:'banana'},{bananaLost:true}).costume,'banana');assert.equal(COSTUMES.length,2)
for(const dir of ['front','back','side'])for(const frame of [0,1])assert(existsSync(new URL('../public/pixel/'+avatarAsset({costume:'banana'},dir,frame)+'.png',import.meta.url)))
let samples=0,count=0;for(const [room,region] of [['town',0],['town',1],['town',2],['town',3],['city',0],['pigVillage',1],['robotVillage',2],['mirrorVillage',3]]){const c={night:true,large:true,townRegion:region,couple:true,atHome:true,wedding:true};const npcs=residentsFor(room,region);count+=npcs.length;const moving=new Set();for(let t=0;t<80;t++){const ns=residentPositions(room,region,t,c);for(const n of ns){assert(!blocked(room,n.x,n.y,c));assert(!portalAt(room,n,c));assert(residentSpeaker(ns,n));assert(n.line);assert.equal(residentLine(n,2),n.line);assert.equal(residentLine(n,1),n.line);if(n.moving)moving.add(n.name);samples++}}assert(moving.size>=npcs.length)}
console.log(`PASS: ${ENDINGS.length} multi-scene endings, ${BANANA_SCENES.length} banana scenes, costume lock/unlock and 6 directional assets, ${count} residents / ${samples} movement samples and dialogue.`)
