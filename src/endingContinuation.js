// A repeated optional story ending may be skipped without discarding the current shop.
// Mandatory end-of-run states retain their original rules.
const terminal=new Set(['good','bad','lastCustomer','bankrupt','tutorial','trueShop','warKingdom','warDemon']);
export const mayContinueEnding=(s,id,repeat)=>!!(repeat&&s?.ended&&!s.endless&&!s.tutorial&&!s.bankrupt&&s.gold>=0&&id&&!terminal.has(id));
export function continueEnding(s,id,repeat){if(!mayContinueEnding(s,id,repeat))return s;return {...s,ended:false,endingId:null,demonEnding:false,bananaShop:false,skippedEndings:{...s.skippedEndings,[id]:true},...(id==='happyFamily'&&s.partner?{partner:{...s.partner,status:'finished'}}:{})}}
export const endingPresentation=(previous,id,archive)=>previous?.id===id?previous:{id,repeat:!!archive?.[id]};
