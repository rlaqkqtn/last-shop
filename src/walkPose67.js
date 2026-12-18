import {AVATAR_PRESETS} from './avatarPresets57.js'
const presetSteps=new Set(AVATAR_PRESETS.flatMap(a=>Object.values(a.frames)))
// Alternate the lower strip only for built-in poses. Keep authored frames intact.
export function walkPose(appearance, dir, phase) {
  const step=appearance?.frames?.[(dir==='side'?'right':dir)+'1']
  const builtin=(!step||presetSteps.has(step)) && appearance?.costume!=='banana'
  return {frame: phase % 2, mirrorFeet: builtin && phase % 4 === 3}
}

export function stepPhase(distance){
  return distance>0?(1+Math.floor(distance/10))%4:0
}
