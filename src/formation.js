// A formation is fixed for the whole battle. Array indices stay intact for hit effects.
export const JOB_POSITION=Object.freeze({기사:'front',성기사:'front',전사:'front',수도사:'front',마검사:'front',바나나:'front',도적:'front',궁수:'rear',마법사:'rear',학자:'rear',연금술사:'rear',음유시인:'rear'})
const jobs=Object.keys(JOB_POSITION) // Only for validating explicit job labels.
const legacyJobs=['기사','성기사','도적','궁수','마법사','학자','전사','수도사','연금술사','음유시인','마검사','바나나']
export function preferredPosition(h){
 if(h.merchant)return 'front'
 const job=h.job||legacyJobs[h.i]
 return jobs.includes(job)?JOB_POSITION[job]:['icon-staff','icon-book','icon-shuriken','icon-talisman'].includes(h.gear)?'rear':'front'
}
export function formationFor(team){
 const groups={front:[],rear:[]},slots=[]
 team.forEach((h,i)=>groups[preferredPosition(h)].push(i))
 const cap=Math.max(3,Math.ceil(team.length/2))
 for(const row of ['front','rear']){const other=row==='front'?'rear':'front';if(groups[row].length>cap)groups[other].push(...groups[row].splice(cap))}
 for(const row of ['front','rear'])groups[row].forEach((i,j)=>{slots[i]={row,col:row==='front'?2:1,slot:j+1,preferred:preferredPosition(team[i])}})
 return slots
}
export function frontTargets(team){
 const formation=formationFor(team),alive=team.map((h,i)=>h.hp>0?i:-1).filter(i=>i>=0),front=alive.filter(i=>formation[i].row==='front')
 return front.length?front:alive
}
