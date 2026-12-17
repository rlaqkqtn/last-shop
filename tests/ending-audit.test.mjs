import test from 'node:test';
import assert from 'node:assert/strict';
import {ENDINGS,finishEnding,endingId} from '../src/adventure.js';
import {ENDING_SCENES} from '../src/endingScenes56.js';
import {readFileSync} from 'node:fs';
test('all registered endings have unique IDs and scenes; story ending state is preserved',()=>{assert.equal(new Set(ENDINGS.map(e=>e[0])).size,31);for(const [id] of ENDINGS){assert.ok(ENDING_SCENES[id]?.length,id);assert.equal(endingId(finishEnding({},id)),id);assert.equal(finishEnding({endless:true},id).ended,['travel','capital','greatDemon','demon'].includes(id)?true:undefined)}});
test('world ending service wiring exists (static check)',()=>{const world=readFileSync(new URL('../src/World64.jsx',import.meta.url),'utf8'),app=readFileSync(new URL('../src/App.jsx',import.meta.url),'utf8');for(const id of ['bananaAudience','castleAudience','rearAudience','partner']){assert.ok(world.includes(`onService('${id}')`));assert.ok(app.includes(`service==='${id}'`))}});
