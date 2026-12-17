// The legacy region also controls rent, weddings and story events.
// Resolve only the product catalogue from the saved world home.
export function shopRegion(s) {
  if (!s.endless && !s.tutorial) {
    if (s.world64?.home === 'move1') return 1
    if (s.world64?.home === 'move2') return 2
    if (s.world64?.home === 'central') return 3
  }
  return s.region || 0
}
export const marketSince = s => !s.endless && !s.tutorial && ['move1','move2','central'].includes(s.world64?.home)
  ? s.world64.moveDay || s.regionSince || 1 : s.regionSince || 1
