// Short original synthesized game effects; sound is opt-in.
let ctx;
export function enableBattleAudio(){try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return false;ctx ||= new Audio();ctx.resume().catch(()=>{});return true}catch{return false}}
function tone(freq,end,duration,type='triangle',volume=.05,delay=0){if(!ctx||ctx.state!=='running')return;const t=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,end),t+duration);g.gain.setValueAtTime(volume,t);g.gain.exponentialRampToValueAtTime(.001,t+duration);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+duration+.01)}
export function playHit(kind,heavy=false){if(kind==='miss'){tone(190,95,.07);return}const f=kind==='lightning'?740:kind==='ice'?550:kind==='fire'?220:heavy?85:320;tone(f,f*.45,.12,heavy?'triangle':'square',.035);tone(heavy?75:130,42,.09,'triangle',.045,.025)}
export function playBossIntro(){[110,138.59,164.81,110].forEach((f,i)=>tone(f,f,.4,'triangle',.065,i*.18))}
