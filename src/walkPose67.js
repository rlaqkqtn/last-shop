import {AVATAR_PRESETS} from './avatarPresets57.js'
const presetSteps=new Set(AVATAR_PRESETS.map(a=>a.frames.front1))
// Built-in front sprites have a standing pose and only one raised foot.
// Reflect just the shoe strip on the alternate step, keeping the face and outfit fixed.
export function walkPose(appearance, dir, phase) {
  const front = dir === 'front' && (!appearance?.frames?.front1||presetSteps.has(appearance.frames.front1)) && appearance?.costume !== 'banana'
  return {frame: phase % 2, mirrorFeet: front && phase % 4 === 3}
}

export function stepPhase(distance){
  return distance>0?(1+Math.floor(distance/10))%4:0
}
