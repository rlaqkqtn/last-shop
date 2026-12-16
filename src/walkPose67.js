// Built-in front sprites have a standing pose and only one raised foot.
// Reflect just the shoe strip on the alternate step, keeping the face and outfit fixed.
export function walkPose(appearance, dir, phase) {
  const front = dir === 'front' && !appearance?.frames && appearance?.costume !== 'banana'
  return {frame: phase % 2, mirrorFeet: front && phase % 4 === 3}
}
