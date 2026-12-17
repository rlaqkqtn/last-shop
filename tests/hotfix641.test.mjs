import assert from 'node:assert/strict';
import {newWorld,world,changeWorld,visitorDemand,relocationReason,relocate,routeTo,travelRoute,reachable,learnForge,chooseFaction} from '../src/world64.js';
import {acceptsItem} from '../src/visitors.js';
const base={day:5,gold:2500,wedding:{attended:false},world64:newWorld()};
const h={preference:'icon-sword',preferenceElement:'fire',job:'기사'};
assert.equal(visitorDemand(base,h).preferenceElement,'');
assert(acceptsItem(visitorDemand(base,h),{icon:'icon-sword',element:''}));
assert.equal(visitorDemand(changeWorld(base,{forge:'apple'}),h).preferenceElement,'fire');
assert.equal(visitorDemand(base,h,false),h);
assert.equal(relocationReason(chooseFaction(base,'kingdom'),'move1'),'이사 부지에 먼저 도착하세요.');
assert.equal(relocationReason({...chooseFaction(base,'kingdom'),gold:899},'move1'),'이사 비용 900 G · 1 G 부족');
assert(!reachable(base,'move2'));
assert.deepEqual(routeTo(base,'move2'),['home','central','move2']);
assert.deepEqual(routeTo(base,'city'),[]);
assert.equal(travelRoute(base,'city'),base);
for(const target of ['move1','move2']){
 const side=target==='move1'?'kingdom':'demon';const arrived=travelRoute(chooseFaction(changeWorld({...base,dayResult:'win'},{kingDeclined:side==='demon'}),side),target);
 assert.equal(world(arrived).location,target);
 assert.equal(relocationReason(arrived,target),'');
 const moved=relocate(arrived,target);
 assert.equal(world(moved).home,target);
 assert.equal(moved.gold,1600);
 assert.equal(moved.wedding.attended,false);
 assert.equal(world(moved).faction,side);
 assert.equal(relocate(moved,target),moved);
 assert.equal(relocate({...arrived,day:4},target).gold,2500);
 assert.equal(relocate({...arrived,gold:899},target).gold,899);
}
console.log('PASS: forge-gated requests, basic item acceptance, legacy wedding does not block relocation, both relocation routes, blocked portal, payment and faction unchanged.');
