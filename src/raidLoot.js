export const lootQuantity=roll=>roll<.5?2:roll<.8?4:roll<.9?10:roll<.998?14:50
const lootPool = [
  { id: 'horn', name: '마왕의 뿔', price: 130, desc: '희귀 재료. 다음 장비 제작에 쓸 만하다.' },
  { id: 'gem', name: '화염 결정', price: 95, desc: '속성 장비에 활용할 수 있는 반짝이는 결정.' },
  { id: 'coin', name: '고대 금화', price: 70, desc: '수집가와 상인들이 선호하는 오래된 금화.' },
  { id: 'cloth', name: '어둠 망토 조각', price: 110, desc: '마왕성에서 얻은 천 조각. 은근 비싸게 팔린다.' },
  { id: 'orb', name: '마력의 구슬', price: 90, desc: '마력을 간직한 구슬.' },
  { id: 'scale', name: '마왕의 비늘', price: 85, desc: '단단한 마력의 비늘.' },
  { id: 'seal', name: '심연의 인장', price: 115, desc: '고대의 마법 인장.' },
  { id: 'crystal', name: '검은 수정', price: 105, desc: '어둠의 마력이 모인 수정.' },
  { id: 'crown', name: '마왕의 왕관 조각', price: 140, desc: '왕좌의 힘을 담은 조각.' },
]
export function makeLootOffers(team, day, bulk=false,region=0,rng=Math.random) {
  if(!team.length)return [];
  const count = bulk ? Math.max(3,team.length) : team.length
  const used=new Set()
  return Array.from({ length: count }, (_, idx) => {
    const owner = team[idx % team.length]
    let index = (bulk?day*3+idx:day+idx+owner.i) % lootPool.length
    if(used.size===lootPool.length)used.clear()
    while(used.has(index))index=(index+1)%lootPool.length
    used.add(index)
    const sample=lootPool[index]
    const market = sample.price + Math.floor(day * 4)
    return {
      ...sample,
      owner: owner.name,
      ownerIndex: owner.i,
      quantity: lootQuantity(rng()),
      market,
      min: Math.round(market * 0.65),
      suggested: Math.round(market * 0.82),
      max: Math.round(market * 1.25),
    }
  })
}
