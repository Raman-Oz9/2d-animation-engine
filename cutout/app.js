import * as PIXI from "https://cdn.jsdelivr.net/npm/pixi.js@8.6.6/dist/pixi.min.mjs";

const host = document.querySelector("#stage");
const app = new PIXI.Application();
await app.init({ resizeTo: host, antialias: true, background: "#9fc6dc", autoDensity: true, resolution: Math.min(window.devicePixelRatio || 1, 2) });
host.appendChild(app.canvas);
app.canvas.setAttribute("aria-label", "Animated cutout character walking through a layered highland landscape");

const WORLD_W = 1000, WORLD_H = 560;
const world = new PIXI.Container();
app.stage.addChild(world);

function graphic(parent, draw) {
  const g = new PIXI.Graphics();
  draw(g);
  parent.addChild(g);
  return g;
}
function polygon(g, points, color) { g.poly(points).fill(color); }
function line(g, points, color, width) {
  g.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) g.lineTo(points[i][0], points[i][1]);
  g.stroke({ color, width, cap: "round", join: "round" });
}

// Sky, distant ridges, middle hills, village and foreground are independent depth layers.
const sky = new PIXI.Container(); world.addChild(sky);
graphic(sky, g => { g.rect(0, 0, WORLD_W, WORLD_H).fill("#9fc6dc"); });
graphic(sky, g => {
  g.circle(790, 105, 42).fill({ color: "#ffe3a3", alpha: .92 });
  for (let i = 0; i < 7; i++) {
    const x = 90 + i * 150, y = 100 + (i % 3) * 28;
    g.ellipse(x, y, 43, 12).fill({ color: "#f3f5ed", alpha: .35 });
    g.ellipse(x + 22, y - 5, 35, 13).fill({ color: "#f3f5ed", alpha: .32 });
  }
});
const far = new PIXI.Container(); world.addChild(far);
graphic(far, g => {
  polygon(g, [0,350,105,210,195,315,315,170,435,322,570,195,705,320,835,205,1000,330,1000,560,0,560], "#809ba6");
  polygon(g, [260,235,315,170,369,238,342,221,319,229,300,213], "#d9e1dc");
  polygon(g, [520,260,570,195,628,259,600,242,577,250,558,232], "#e0e5dc");
  polygon(g, [785,258,835,205,885,261,858,246,836,254,820,237], "#d9e2dd");
});
const mid = new PIXI.Container(); world.addChild(mid);
graphic(mid, g => {
  polygon(g, [0,385,120,300,230,350,355,270,490,370,635,285,790,365,920,290,1000,345,1000,560,0,560], "#638b79");
  polygon(g, [0,430,145,355,260,405,410,335,560,420,720,345,875,420,1000,360,1000,560,0,560], "#416d61");
});
const village = new PIXI.Container(); world.addChild(village);
graphic(village, g => {
  // Winding road.
  g.moveTo(420,560).bezierCurveTo(460,490,560,485,610,420).bezierCurveTo(660,365,740,380,790,330).stroke({color:"#cbbd9e",width:42,cap:"round"});
  g.moveTo(420,560).bezierCurveTo(460,490,560,485,610,420).bezierCurveTo(660,365,740,380,790,330).stroke({color:"#e2d5b6",width:29,cap:"round"});
  // Small clustered houses.
  const houses = [[125,365,78,58],[225,390,67,50],[735,365,85,62],[845,390,68,52]];
  for (const [x,y,w,h] of houses) {
    g.rect(x,y,w,h).fill("#d9c7a4");
    polygon(g,[x-8,y+3,x+w/2,y-31,x+w+8,y+3],"#75594c");
    g.rect(x+12,y+22,15,18).fill("#516a73");
    g.rect(x+w-28,y+22,15,18).fill("#516a73");
    g.rect(x+w/2-8,y+h-22,17,22).fill("#705a49");
  }
  // Tree silhouettes.
  for (const [x,y,s] of [[65,405,.8],[320,420,.65],[680,425,.8],[930,420,.72]]) {
    g.rect(x-4*s,y,8*s,45*s).fill("#5c5140");
    g.circle(x,y-12*s,22*s).fill("#345e50");
    g.circle(x-13*s,y-2*s,15*s).fill("#3e735d");
    g.circle(x+14*s,y+1*s,16*s).fill("#477d62");
  }
});
const foreground = new PIXI.Container(); world.addChild(foreground);
graphic(foreground, g => {
  g.rect(0,490,WORLD_W,70).fill("#345c4c");
  for (let i=0;i<75;i++) {
    const x=(i*137)%WORLD_W, y=493+(i%5)*12;
    g.moveTo(x,y+15).lineTo(x-4,y-2).stroke({color:i%2?"#72936b":"#8ba16d",width:2,alpha:.8});
    g.moveTo(x+2,y+15).lineTo(x+7,y+1).stroke({color:"#66865f",width:2,alpha:.8});
  }
});

function makeSegment(parent, length, color, width, accent) {
  const joint = new PIXI.Container();
  parent.addChild(joint);
  graphic(joint, g => {
    line(g, [[0,0],[0,length]], color, width);
    if (accent) line(g, [[-width*.22,5],[ -width*.22,length-5]], accent, Math.max(2,width*.16));
    g.circle(0,0,width*.52).fill(color);
    g.circle(0,length,width*.42).fill(color);
  });
  return joint;
}
function makeArm(parent, side) {
  const shoulder = new PIXI.Container(); shoulder.x = side * 30; shoulder.y = -33; parent.addChild(shoulder);
  const sleeve = makeSegment(shoulder, 43, "#34485d", 22, "#536b7f");
  const elbow = new PIXI.Container(); elbow.y = 43; shoulder.addChild(elbow);
  const forearm = makeSegment(elbow, 39, "#bd896b", 13, "#d7a384");
  const hand = new PIXI.Container(); hand.y = 39; elbow.addChild(hand);
  graphic(hand, g => {
    g.ellipse(0,3,9,11).fill("#c99575");
    line(g,[[-4,8],[-7,14]],"#c99575",3);
    line(g,[[0,9],[0,16]],"#c99575",3);
    line(g,[[4,8],[6,14]],"#c99575",3);
  });
  return { shoulder, elbow, sleeve, forearm, hand, side };
}
function makeLeg(parent, side) {
  const hip = new PIXI.Container(); hip.x = side*14; hip.y = 68; parent.addChild(hip);
  const thigh = makeSegment(hip, 52, "#344252", 24, "#526174");
  const knee = new PIXI.Container(); knee.y=52; hip.addChild(knee);
  makeSegment(knee, 46, "#354353", 17, "#536174");
  const foot = new PIXI.Container(); foot.y=46; knee.addChild(foot);
  graphic(foot,g=>{g.roundRect(-7,-2,29,12,5).fill("#b18a61");g.ellipse(18,5,12,6).fill("#b18a61");});
  return {hip,knee,foot,side};
}
function makePuppet() {
  const root = new PIXI.Container(); root.x=500; root.y=330; world.addChild(root);
  const shadow = graphic(root,g=>g.ellipse(0,166,48,10).fill({color:"#14251f",alpha:.25}));
  const legs = [makeLeg(root,-1),makeLeg(root,1)];
  const torso = new PIXI.Container(); root.addChild(torso);
  graphic(torso,g=>{
    polygon(g,[-29,-48,28,-48,39,32,23,78,-25,78,-40,29],"#35495e");
    polygon(g,[-20,-43,4,-36,18,70,-19,70],"#465d72");
    g.roundRect(-13,-58,26,20,6).fill("#bd896b");
    line(g,[[-24,-33],[0,-22],[23,-34]],"#718397",3);
    g.circle(0,4,3).fill("#c6a06f");
  });
  const head = new PIXI.Container(); head.y=-76; torso.addChild(head);
  graphic(head,g=>{
    g.ellipse(0,0,26,31).fill("#c99575");
    g.arc(0,-8,27,Math.PI,Math.PI*2).fill("#302c2b");
    g.ellipse(-24,-1,7,13).fill("#302c2b");
    g.ellipse(24,-1,7,13).fill("#302c2b");
    g.ellipse(-9,3,2.5,3).fill("#292b30");g.ellipse(9,3,2.5,3).fill("#292b30");
    line(g,[[-4,17],[0,19],[5,17]],"#855b4c",1.5);
  });
  const arms=[makeArm(torso,-1),makeArm(torso,1)];
  return {root,torso,head,arms,legs,shadow};
}
const puppet=makePuppet();

let mode="walk", playing=true, cameraMode="tracking", elapsed=0;
const actionLabel=document.querySelector("#action-label");
const cameraLabel=document.querySelector("#camera-label");
const playButton=document.querySelector("#play");
function setMode(next) {
  mode=next; actionLabel.textContent=next.toUpperCase()+" CYCLE";
  for (const id of ["walk","idle","wave"]) document.querySelector("#"+id).setAttribute("aria-pressed",String(id===next));
}
document.querySelector("#walk").addEventListener("click",()=>setMode("walk"));
document.querySelector("#idle").addEventListener("click",()=>setMode("idle"));
document.querySelector("#wave").addEventListener("click",()=>setMode("wave"));
playButton.addEventListener("click",()=>{playing=!playing;playButton.textContent=playing?"Pause":"Play";});
document.querySelector("#camera").addEventListener("change",e=>{cameraMode=e.target.value;cameraLabel.textContent="CAMERA: "+cameraMode.toUpperCase();});

function updatePuppet(t) {
  const moving=mode==="walk";
  const phase=t*5.2;
  const swing=moving?Math.sin(phase):0;
  puppet.root.x=500+(moving?Math.sin(t*.7)*17:0);
  puppet.root.y=330+(moving?Math.abs(Math.sin(phase*2))*3:Math.sin(t*1.5)*1.5);
  puppet.torso.rotation=moving?Math.sin(phase)*.025:Math.sin(t*.7)*.012;
  puppet.head.rotation=Math.sin(t*1.1)*.035;
  puppet.shadow.scale.x=1+(moving?Math.abs(swing)*.08:0);
  for(const leg of puppet.legs) {
    leg.hip.rotation=moving?swing*.48*leg.side:0;
    leg.knee.rotation=moving?Math.max(0,Math.sin(phase+leg.side*1.2))*.72:0;
    leg.foot.rotation=moving?-Math.max(0,Math.sin(phase+leg.side*1.2))*.24:0;
  }
  for(const arm of puppet.arms) {
    if(mode==="wave"&&arm.side===1) {
      arm.shoulder.rotation=-2.55+Math.sin(t*5)*.12;
      arm.elbow.rotation=-.45+Math.sin(t*5)*.18;
    } else {
      arm.shoulder.rotation=moving?-swing*.42*arm.side:(arm.side===-1?-.08:.08);
      arm.elbow.rotation=moving?Math.max(0,-Math.sin(phase+arm.side))*.35:0;
    }
  }
}
function resizeWorld() {
  const w=app.renderer.width/app.renderer.resolution, h=app.renderer.height/app.renderer.resolution;
  const scale=Math.min(w/WORLD_W,h/WORLD_H);
  world.scale.set(scale);
  world.x=(w-WORLD_W*scale)/2;
  world.y=(h-WORLD_H*scale)/2;
}
app.renderer.on("resize",resizeWorld);
resizeWorld();
app.ticker.add(ticker=>{
  if(playing) elapsed+=ticker.deltaMS/1000;
  const t=elapsed;
  updatePuppet(t);
  const pan=cameraMode==="establishing"?Math.sin(t*.12)*5:cameraMode==="push"?Math.sin(Math.min(t/12,1)*Math.PI/2)*24:Math.sin(t*.22)*18;
  const zoom=cameraMode==="push"?1+Math.min(t/12,1)*.055:cameraMode==="establishing"?1:1.025;
  world.scale.set(Math.min(app.renderer.width/app.renderer.resolution/WORLD_W,app.renderer.height/app.renderer.resolution/WORLD_H)*zoom);
  const scale=world.scale.x;
  const viewW=app.renderer.width/app.renderer.resolution;
  world.x=(viewW-WORLD_W*scale)/2-pan;
  far.x=pan*.18; mid.x=pan*.38; village.x=pan*.68; foreground.x=pan*.92;
});
window.__CUTOUT_STUDIO_READY__=true;
