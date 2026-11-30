export const COSTUMES=[{id:'normal',name:'기본 상인복',ending:null},{id:'banana',name:'바나나 의상',ending:'bananaLost'}];
export const costumeUnlocked=(id,archive={})=>COSTUMES.some(c=>c.id===id&&(!c.ending||!!archive[c.ending]));
export const selectAppearance=(a={},archive={})=>({...a,costume:costumeUnlocked(a.costume,archive)?a.costume:'normal'});
const clamp=(x,max)=>Math.max(0,Math.min(max,Math.floor(Number(x)||0)));
export function avatarAsset(a,dir='front',frame=0){dir=['front','back','side'].includes(dir)?dir:'front';frame=clamp(frame,1);if(a?.costume==='banana')return `hero-11-${dir==='back'?'back':dir==='side'?'1':'0'}-${frame}`;return a?`custom-${clamp(a.hair,4)}-${clamp(a.shirt,4)}-${clamp(a.skin,2)}-${dir}-${frame}`:`merchant-${dir}-${frame}`;}
