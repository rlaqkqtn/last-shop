import assert from 'node:assert/strict';
import {newWorld,world,changeWorld,visitorDemand,relocationReason,relocate,routeTo,travelRoute,reachable,learnForge,chooseFaction} from '../src/world64.js';
import {acceptsItem} from '../src/visitors.js';
const base={day:5,gold:2500,wedding:{attended:false},world64:newWorld()};
const h={preference:'icon-sword',preferenceElement:'fire',job:'기사'};
assert.equal(visitorDemand(base,h).preferenceElement,'');
assert(acceptsItem(visitorDemand(base,h),{icon:'icon-sword',element:''}));
assert.equal(visitorDemand(changeWorld(base,{forge:'apple'}),h).preferenceElement,'fire');
assert.equal(visitorDemand(base,h,false),h);
assert.equal(relocationReason(base,'move1'),'이사 부지에 먼저 도착하세요.');
assert.equal(relocationReason({...base,gold:1199},'move1'),'이사 비용 1200 G · 1 G 부족');
assert(!reachable(base,'move2'));
assert.deepEqual(routeTo(base,'move2'),['home','move1','banana','move2']);
assert.deepEqual(routeTo(base,'city'),[]);
assert.equal(travelRoute(base,'city'),base);
for(const target of ['move1','move2']){
 const arrived=travelRoute(base,target);
 assert.equal(world(arrived).location,target);
 assert.equal(relocationReason(arrived,target),'');
 const moved=relocate(arrived,target);
 assert.equal(world(moved).home,target);
 assert.equal(moved.gold,1300);
 assert.equal(moved.wedding.attended,false);
 assert.equal(world(moved).faction,'neutral');
 assert.equal(relocate(moved,target),moved);
 assert.equal(relocate({...arrived,day:4},target).gold,2500);
 assert.equal(relocate({...arrived,gold:1199},target).gold,1199);
}
console.log('PASS: forge-gated requests, basic item acceptance, legacy wedding does not block relocation, both relocation routes, blocked portal, payment and faction unchanged.');
