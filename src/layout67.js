export const furniture = {equipment:'장비',potion:'물약',board:'게시판'}
const widths = {equipment:140,potion:140,board:52}
export const defaultOrder = Object.keys(furniture)

export function layoutOrder(value) {
  return Array.isArray(value) && value.length===3 && defaultOrder.every(key=>value.includes(key))
    ? value : defaultOrder
}

// Keep furniture above the walkable floor (y >= 78), clear of both doors.
export function shopLayout(value) {
  let x=16
  const result={}
  for(const key of layoutOrder(value)){
    result[key]=x
    x+=widths[key]+15
  }
  return result
}
export function swapFurniture(order,a,b) {
  const next=[...layoutOrder(order)]
  if(next.includes(a)&&next.includes(b)){
    const i=next.indexOf(a), j=next.indexOf(b)
    ;[next[i],next[j]]=[next[j],next[i]]
  }
  return next
}
