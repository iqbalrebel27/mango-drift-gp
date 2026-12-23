// headless logic test: stub DOM/canvas, run the real game script, simulate a race
import {readFileSync} from 'node:fs';
const html=readFileSync('game/index.html','utf8');
const js=html.match(/<script>([\s\S]*)<\/script>/)[1];
const grad={addColorStop(){}};
const ctxStub=new Proxy({},{get:(t,k)=>{
  if(k==='createLinearGradient')return()=>grad;
  if(k==='measureText')return()=>({width:10});
  return typeof k==='string'?(()=>{}):undefined;},set:()=>true});
globalThis.document={getElementById:()=>({getContext:()=>ctxStub,width:1280,height:480,
  addEventListener(){},getBoundingClientRect:()=>({left:0,top:0,width:1280,height:480})}),
  querySelectorAll:()=>[]};
globalThis.window=globalThis; globalThis.location={search:'?scene=race'};
globalThis.localStorage={_:{},getItem(k){return this._[k]||null},setItem(k,v){this._[k]=v}};
globalThis.addEventListener=()=>{}; globalThis.requestAnimationFrame=()=>{};
globalThis.performance={now:()=>0};
eval(js);
const M=globalThis.__MANGO__;
console.log('COUNTS',JSON.stringify(M.COUNTS),'TRACK_LEN',Math.round(M.TRACK_LEN));
M.resetRace(true);
// autopilot: gas always, steer toward centre, drift in bursts
let maxCharge=0, sawBoost=false, lapsSeen=new Set();
for(let i=0;i<60*240 && M.mode==='race';i++){
  const p=M.player();
  M.keys.gas=true; M.keys.left=p.d>24; M.keys.right=p.d<-24;
  M.keys.drift=(i%420)>240 && (M.keys.left||M.keys.right);
  if(i%600===300 && p.item) M.useItem(p);
  M.update(1/60,i/60);
  maxCharge=Math.max(maxCharge,p.charge); if(p.boost>0)sawBoost=true;
  lapsSeen.add(M.lapOf(p));
}
const p=M.player();
console.log('mode',M.mode,'player s',Math.round(p.s),'rank',M.rankOf(p),
 'lapsSeen',[...lapsSeen].join(','),'maxCharge',maxCharge.toFixed(2),'boostSeen',sawBoost);
console.log('order',M.sorted().map(k=>k.def.name).join(' > '));

// explicit drift-charge unit check
M.resetRace(true); const dp=M.player(); dp.speed=280; dp.d=0;
M.keys.gas=true; M.keys.right=true; M.keys.left=false; M.keys.drift=true;
for(let i=0;i<110;i++)M.update(1/60,i/60);
const chargeHeld=dp.charge; M.keys.drift=false; M.update(1/60,2);
console.log('drift chargeHeld',chargeHeld.toFixed(2),'boostAfterRelease',dp.boost.toFixed(2));
// second track builds and drives too
M.buildTrack(1); M.resetRace(true);
const t2len=M.TRACK_LEN; M.keys.gas=true; M.keys.left=false; M.keys.right=false; M.keys.drift=false;
for(let i=0;i<600;i++)M.update(1/60,i/60);
console.log('track2',M.TRACKS[1].name,'len',Math.round(t2len),'player s',Math.round(M.player().s));
const ok=chargeHeld>0.6&&dp.boost>0.5&&M.COUNTS.racers===8&&M.COUNTS.items===8
 &&M.COUNTS.zones===12&&M.COUNTS.tracks===2&&M.COUNTS.laps===3&&M.COUNTS.boxes===36
 &&M.COUNTS.coins===90&&M.COUNTS.achievements===9&&M.player().s>200
 &&lapsSeen.size===3&&sawBoost&&(M.mode==='finish'||p.s>0);
console.log(ok?'LOGIC_TEST_PASS':'LOGIC_TEST_FAIL');
process.exit(ok?0:1);
