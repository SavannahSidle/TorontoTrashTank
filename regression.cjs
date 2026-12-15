// Run with node regression.cjs. Exercises game logic using a canvas/DOM stub.
const fs=require("node:fs"), vm=require("node:vm"), assert=require("node:assert/strict");
const noop=()=>{}, listeners={};
const context=new Proxy({}, {get(t,k){if(k in t)return t[k];if(String(k).startsWith("create")&&String(k).includes("Gradient"))return ()=>({addColorStop:noop});return noop;},set(t,k,v){t[k]=v;return true;}});
class Element {
 constructor(){this.width=960;this.height=540;this.dataset={};this.classList={add:noop,remove:noop,toggle:noop,contains:()=>false};this.tagName="DIV";}
 querySelector(){return new Element();} querySelectorAll(){return [];} getContext(){return context;} addEventListener(){} setAttribute(){} focus(){} 
}
const elements=new Map(), document={documentElement:{dataset:{game:"toronto-trash-tank"}},querySelector(s){if(!elements.has(s))elements.set(s,new Element());return elements.get(s);},querySelectorAll(){return [];}};
const sandbox={document,location:{search:"",pathname:"/"},URLSearchParams,performance:{now:()=>1000},HTMLElement:Element,Path2D:class{},requestAnimationFrame:noop,setTimeout:noop,console,Math,addEventListener:(n,f)=>listeners[n]=f};
sandbox.window=sandbox;vm.createContext(sandbox);
vm.runInContext(fs.readFileSync("art.js","utf8"),sandbox);
let src=fs.readFileSync("game.js","utf8");
const hook=`window.__test={startLevel,update,draw,keys,player,flightHazards,FLIGHT_LENGTH,get state(){return state},get lives(){return lives},get distance(){return dragonFlightDistance},get x(){return flightX},get roll(){return boatRoll},get cap(){return boatCapsizeAt},get boatDistance(){return boatDistance},get world(){return worldWalkDistance},get spirit(){return spiritX},set distance(v){dragonFlightDistance=v},set x(v){flightX=v},set hit(v){dragonFlightHitUntil=v},set roll(v){boatRoll=v},set rollSpeed(v){boatRollSpeed=v}};\n  requestAnimationFrame(frame);`;
const at=src.lastIndexOf("requestAnimationFrame(frame);");assert(at>=0);src=src.slice(0,at)+hook+src.slice(at+"requestAnimationFrame(frame);".length);
vm.runInContext(src,sandbox);const g=sandbox.__test;
g.startLevel(6);const x=g.x,y=g.player.y;g.keys.KeyD=true;g.keys.KeyW=true;g.update(.033,2000);assert(g.x>x&&g.player.y<y&&g.distance>0);g.keys.KeyD=false;g.keys.KeyW=false;
g.startLevel(6);const h=g.flightHazards[0];g.distance=h.distance;g.x=270;g.player.y=h.y-12;g.update(0,3000);assert.equal(g.lives,2);g.update(0,3001);assert.equal(g.lives,2);
g.startLevel(6);g.hit=Infinity;for(let t=0;t<71000;t+=33){g.update(.033,4000+t);if(g.state!=="playing")break;}assert.equal(g.state,"complete");assert(g.distance>=g.FLIGHT_LENGTH);
g.startLevel(5);for(let t=0;t<60000&&g.state==="playing"&&!g.cap;t+=33){g.keys.Space=true;g.update(.033,5000+t);}assert(g.cap,"neglected boat should capsize");g.update(.033,g.cap+1200);assert.equal(g.state,"dead");g.keys.Space=false;g.startLevel(5);assert.equal(g.roll,0);assert.equal(g.boatDistance,0);assert.equal(g.cap,0);
g.roll=.35;g.rollSpeed=0;g.keys.KeyA=true;g.update(.033,8000);assert(g.roll<.35||g.roll===.35);g.keys.KeyA=false;
g.startLevel(7);g.keys.KeyD=true;for(let t=0;t<4000;t+=33)g.update(.033,10000+t);assert(g.world>320&&g.spirit!==0);g.keys.KeyD=false;
for(const level of [4,5,6,7]){g.startLevel(level);g.draw(12345);assert.equal(g.state,"playing");}
console.log("Passed flight movement, collision/recovery, completion, boat capsize/retry, world movement, and level rendering smoke tests.");
