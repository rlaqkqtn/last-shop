import {test} from 'node:test'
import assert from 'node:assert/strict'
import {newWorld, specialGuestHours} from '../src/world64.js'
import {fences, villageSigns, fenceBlocked} from '../src/field65.js'
import {walkPose} from '../src/walkPose67.js'

test('signed gates follow open fence cuts without overlapping labels',()=>{
  const state={day:13, world64:{...newWorld(),home:'move1',location:'move1'}}
  for(const f of fences){
    const signs=villageSigns.filter(s=>s.area===f.id)
    assert.equal(new Set(signs.map(s=>s.direction)).size,4)
  }
  for(const s of villageSigns){
    assert.equal(fenceBlocked(state,s.gate),false,s.id)
    assert.equal(fenceBlocked(state,[s.x,s.y]),true,s.id)
    assert.ok(!villageSigns.some(t=>t!==s && Math.abs(t.x-s.x)<125 && Math.abs(t.y-s.y)<32),s.id)
  }
})

test('special guests wait for settlement and the end of monster hours',()=>{
  const s={day:11,dayResult:'win',world64:{...newWorld(),choice:'both'}}
  assert.equal(specialGuestHours(s),false)
  const open={...s,world64:{...s.world64,nightDay:11}}
  assert.equal(specialGuestHours(open),false)
  const closed={...s,world64:{...open.world64,nightClosed:11}}
  assert.ok(specialGuestHours(closed))
  for(const patch of [{pendingOffers:[{}]},{ended:true},{day:13},{dayResult:null},{day:30}])
    assert.equal(specialGuestHours({...closed,...patch}),false)
  assert.ok(specialGuestHours({...s,world64:newWorld()}))
})

test('alternate built-in steps in all directions and preserve authored costumes',()=>{
  assert.deepEqual([0,1,2,3].map(i=>walkPose({},'front',i).mirrorFeet),[false,false,false,true])
  for(const dir of ['back','left','right','side']) assert.deepEqual(walkPose({},dir,3),{frame:1,mirrorFeet:true})
  for(const a of [{frames:{front1:'authored'}},{costume:'banana'}]) assert.equal(walkPose(a,'front',3).mirrorFeet,false)
})
