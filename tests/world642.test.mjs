import assert from 'node:assert/strict';
import {newWorld,world,changeWorld,canExplore,VILLAGES,canEnter,entryReason,travelRoute,relocate,factionChoice,chooseFaction,learnForge,PLACES} from '../src/world64.js';
import {readFileSync} from 'node:fs';
const base={day:5,gold:2500,world64:newWorld()};
for(const target of VILLAGES){const s=changeWorld(base,{location:target});assert(!canEnter(s));assert.match(entryReason(s),/명성이 부족/);assert.equal(learnForge(s),s);}
for(const target of ['home','move1','move2','witch'])assert(canEnter(base,target));
for(const target of ['pig','kingdom','carrot','banana','apple','castle','tree','move1','move2','witch'])assert.equal(world(travelRoute(base,target)).location,target);
assert(canExplore({...base,day:1,dayResult:'win'}));assert(!canExplore({...base,day:1}));
for(const [move,side,village,other] of [['move1','kingdom','pig','demon'],['move2','demon','banana','kingdom']]){let s=relocate(travelRoute(base,move),move);assert.equal(world(s).home,move);assert.equal(s.gold,1300);for(const p of VILLAGES)assert(canEnter(s,p));s=travelRoute(s,village);assert(!factionChoice(s,side));s={...s,day:6};assert(factionChoice(s,side));s=chooseFaction(s,side);assert.equal(world(s).faction,side);assert(!factionChoice(s,side));assert(!factionChoice(s,other));assert.equal(chooseFaction(s,other),s);}
const ui=readFileSync(new URL('../src/WorldWalk.jsx',import.meta.url),'utf8');const mini=ui.slice(ui.indexOf('export function MiniMap64'),ui.indexOf('const dirs='));assert(!/onClick|onKeyDown|role="button"/.test(mini));assert(ui.includes('requestAnimationFrame'));const story=readFileSync(new URL('../src/World64.jsx',import.meta.url),'utf8');assert(story.includes('entered&&talk&&<div className="w64-quests">'));assert(story.includes('entryReason(state,at)'));console.log('PASS: entry restrictions, walkable approaches, pre-move exploration, both faction exclusivity, read-only minimap and quest interaction gating.');
