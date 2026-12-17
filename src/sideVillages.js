export const leftVillage=r=>['bananaCastle','pigVillage'][r]||null
export const leftName=r=>['바나나의 성','돼지 마을'][r]||'폐쇄된 길'
export const canVisitRoad=c=>!!c.oldTown||Number.isInteger(c.townRegion)&&c.townRegion>=0&&c.townRegion<=3
