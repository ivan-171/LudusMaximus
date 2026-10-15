const FIGHTER_ASSETS={
  "frameWidth": 128,
  "frameHeight": 128,
  "pivot": {
    "x": 64,
    "y": 115
  },
  "notes": "Each state is a single horizontal row. Fighters face right. Parent renderer may scale by 85 / visibleHeight to produce similar visible body height. Negative X scale flips facing about the pivot. No remote requests required.",
  "fighters": {
    "veteran": {
      "visibleHeight": 55,
      "originalAuthor": "LuizMelo",
      "license": "CC0",
      "states": {
        "idle": {
          "path": "assets/vendor/fighters/veteran/idle.png",
          "frames": 6,
          "fps": 7,
          "loop": true
        },
        "run": {
          "path": "assets/vendor/fighters/veteran/run.png",
          "frames": 8,
          "fps": 10,
          "loop": true
        },
        "attack": {
          "path": "assets/vendor/fighters/veteran/attack.png",
          "frames": 4,
          "fps": 12,
          "loop": false
        },
        "attack2": {
          "path": "assets/vendor/fighters/veteran/attack2.png",
          "frames": 4,
          "fps": 12,
          "loop": false
        },
        "hurt": {
          "path": "assets/vendor/fighters/veteran/hurt.png",
          "frames": 3,
          "fps": 10,
          "loop": false
        },
        "death": {
          "path": "assets/vendor/fighters/veteran/death.png",
          "frames": 9,
          "fps": 9,
          "loop": false
        }
      }
    },
    "duelist": {
      "visibleHeight": 35,
      "originalAuthor": "LuizMelo",
      "license": "CC0",
      "states": {
        "idle": {
          "path": "assets/vendor/fighters/duelist/idle.png",
          "frames": 8,
          "fps": 7,
          "loop": true
        },
        "run": {
          "path": "assets/vendor/fighters/duelist/run.png",
          "frames": 8,
          "fps": 10,
          "loop": true
        },
        "attack": {
          "path": "assets/vendor/fighters/duelist/attack.png",
          "frames": 4,
          "fps": 12,
          "loop": false
        },
        "attack2": {
          "path": "assets/vendor/fighters/duelist/attack2.png",
          "frames": 4,
          "fps": 12,
          "loop": false
        },
        "attack3": {
          "path": "assets/vendor/fighters/duelist/attack3.png",
          "frames": 4,
          "fps": 12,
          "loop": false
        },
        "attack4": {
          "path": "assets/vendor/fighters/duelist/attack4.png",
          "frames": 4,
          "fps": 12,
          "loop": false
        },
        "hurt": {
          "path": "assets/vendor/fighters/duelist/hurt.png",
          "frames": 4,
          "fps": 10,
          "loop": false
        },
        "death": {
          "path": "assets/vendor/fighters/duelist/death.png",
          "frames": 6,
          "fps": 9,
          "loop": false
        }
      }
    },
    "armored": {
      "visibleHeight": 36,
      "originalAuthor": "LuizMelo",
      "license": "CC0",
      "states": {
        "idle": {
          "path": "assets/vendor/fighters/armored/idle.png",
          "frames": 10,
          "fps": 7,
          "loop": true
        },
        "run": {
          "path": "assets/vendor/fighters/armored/run.png",
          "frames": 6,
          "fps": 10,
          "loop": true
        },
        "attack": {
          "path": "assets/vendor/fighters/armored/attack.png",
          "frames": 4,
          "fps": 12,
          "loop": false
        },
        "attack2": {
          "path": "assets/vendor/fighters/armored/attack2.png",
          "frames": 4,
          "fps": 12,
          "loop": false
        },
        "attack3": {
          "path": "assets/vendor/fighters/armored/attack3.png",
          "frames": 5,
          "fps": 12,
          "loop": false
        },
        "hurt": {
          "path": "assets/vendor/fighters/armored/hurt.png",
          "frames": 3,
          "fps": 10,
          "loop": false
        },
        "death": {
          "path": "assets/vendor/fighters/armored/death.png",
          "frames": 9,
          "fps": 9,
          "loop": false
        }
      }
    },
    "roman": {
      "visibleHeight": 66,
      "originalAuthor": "Chasersgaming",
      "license": "CC0",
      "states": {
        "idle-east": {
          "path": "assets/vendor/fighters/roman/idle-east.png",
          "frames": 4,
          "fps": 7,
          "loop": true
        },
        "walk-east": {
          "path": "assets/vendor/fighters/roman/walk-east.png",
          "frames": 4,
          "fps": 10,
          "loop": true
        },
        "run-east": {
          "path": "assets/vendor/fighters/roman/run-east.png",
          "frames": 4,
          "fps": 10,
          "loop": true
        },
        "attack-east": {
          "path": "assets/vendor/fighters/roman/attack-east.png",
          "frames": 1,
          "fps": 10,
          "loop": false
        },
        "hurt-east": {
          "path": "assets/vendor/fighters/roman/hurt-east.png",
          "frames": 1,
          "fps": 10,
          "loop": false
        },
        "jump-east": {
          "path": "assets/vendor/fighters/roman/jump-east.png",
          "frames": 1,
          "fps": 10,
          "loop": false
        },
        "idle-west": {
          "path": "assets/vendor/fighters/roman/idle-west.png",
          "frames": 4,
          "fps": 7,
          "loop": true
        },
        "walk-west": {
          "path": "assets/vendor/fighters/roman/walk-west.png",
          "frames": 4,
          "fps": 10,
          "loop": true
        },
        "run-west": {
          "path": "assets/vendor/fighters/roman/run-west.png",
          "frames": 4,
          "fps": 10,
          "loop": true
        },
        "attack-west": {
          "path": "assets/vendor/fighters/roman/attack-west.png",
          "frames": 1,
          "fps": 10,
          "loop": false
        },
        "hurt-west": {
          "path": "assets/vendor/fighters/roman/hurt-west.png",
          "frames": 1,
          "fps": 10,
          "loop": false
        },
        "jump-west": {
          "path": "assets/vendor/fighters/roman/jump-west.png",
          "frames": 1,
          "fps": 10,
          "loop": false
        },
        "idle-north": {
          "path": "assets/vendor/fighters/roman/idle-north.png",
          "frames": 4,
          "fps": 7,
          "loop": true
        },
        "walk-north": {
          "path": "assets/vendor/fighters/roman/walk-north.png",
          "frames": 4,
          "fps": 10,
          "loop": true
        },
        "run-north": {
          "path": "assets/vendor/fighters/roman/run-north.png",
          "frames": 4,
          "fps": 10,
          "loop": true
        },
        "attack-north": {
          "path": "assets/vendor/fighters/roman/attack-north.png",
          "frames": 1,
          "fps": 10,
          "loop": false
        },
        "hurt-north": {
          "path": "assets/vendor/fighters/roman/hurt-north.png",
          "frames": 1,
          "fps": 10,
          "loop": false
        },
        "jump-north": {
          "path": "assets/vendor/fighters/roman/jump-north.png",
          "frames": 1,
          "fps": 10,
          "loop": false
        },
        "idle-south": {
          "path": "assets/vendor/fighters/roman/idle-south.png",
          "frames": 4,
          "fps": 7,
          "loop": true
        },
        "walk-south": {
          "path": "assets/vendor/fighters/roman/walk-south.png",
          "frames": 4,
          "fps": 10,
          "loop": true
        },
        "run-south": {
          "path": "assets/vendor/fighters/roman/run-south.png",
          "frames": 4,
          "fps": 10,
          "loop": true
        },
        "attack-south": {
          "path": "assets/vendor/fighters/roman/attack-south.png",
          "frames": 1,
          "fps": 10,
          "loop": false
        },
        "hurt-south": {
          "path": "assets/vendor/fighters/roman/hurt-south.png",
          "frames": 1,
          "fps": 10,
          "loop": false
        },
        "jump-south": {
          "path": "assets/vendor/fighters/roman/jump-south.png",
          "frames": 1,
          "fps": 10,
          "loop": false
        }
      }
    },
    "wolf": {
      "visibleHeight": 52,
      "originalAuthor": "alizard",
      "license": "CC0",
      "notes": "Authentic wolf sideview sprites. Original faces left, horizontally flipped here to face right. Source teal color keyed to alpha. attack is original jump used as a lunge; no bite, hurt or death animation is claimed. idle uses the two standing frames from the source sit cycle.",
      "states": {
        "idle": {
          "path": "assets/vendor/fighters/wolf/idle.png",
          "frames": 2,
          "fps": 5,
          "loop": true
        },
        "run": {
          "path": "assets/vendor/fighters/wolf/run.png",
          "frames": 5,
          "fps": 10,
          "loop": true
        },
        "attack": {
          "path": "assets/vendor/fighters/wolf/attack.png",
          "frames": 4,
          "fps": 10,
          "loop": false
        },
        "sit": {
          "path": "assets/vendor/fighters/wolf/sit.png",
          "frames": 4,
          "fps": 5,
          "loop": false
        },
        "tail": {
          "path": "assets/vendor/fighters/wolf/tail.png",
          "frames": 2,
          "fps": 5,
          "loop": true
        }
      }
    }
  }
};
const R=(()=>{
let imgs={},ready=false,arena=null,schoolScene=null,last=0,portraits=[],running=true;
const keys=['veteran','duelist','armored'];
function key(g){if(g.beast)return 'wolf';return keys[(g.appearance??g.class??0)%3];}
const promises=[];for(const [k,v] of Object.entries(FIGHTER_ASSETS.fighters))for(const [state,sp] of Object.entries(v.states)){let im=new Image();im.src=sp.path;imgs[k+'/'+state]=im;promises.push(new Promise(res=>{im.onload=res;im.onerror=res;}));}
Promise.all(promises).then(()=>{ready=true;bind();});
function draw(ctx,g,x,y,height,state='idle',t=0,flip=false,alpha=1){if(g.beast&&state.startsWith('attack'))state='attack';if(g.beast&&state==='hurt')state='sit';let k=key(g),f=FIGHTER_ASSETS.fighters[k],sp=f.states[state]||f.states.idle,im=imgs[k+'/'+(f.states[state]?state:'idle')];if(!im?.complete||!im.naturalWidth)return;
const n=sp.loop?Math.floor(t*sp.fps)%sp.frames:Math.min(sp.frames-1,Math.floor(t*sp.fps));let scale=height/f.visibleHeight;
ctx.save();ctx.translate(x,y);ctx.scale(flip?-scale:scale,scale);ctx.imageSmoothingEnabled=false;ctx.globalAlpha=alpha;ctx.filter=`hue-rotate(${(g.appearance||0)*13}deg) saturate(${.7+(g.skin||0)*.12})`;
if(g.beast&&state==='death')ctx.rotate(-Math.PI/2);ctx.drawImage(im,n*128,0,128,128,-64,-115,128,128);ctx.filter='none';
// Distinct equipment overlays, anchored to the same pivot as the animated body.
if([0,3,4,6].includes(g.class)){const im=iconImages[g.class===4?'buckler':'shield'];if(im?.complete&&im.naturalWidth){const h=f.visibleHeight*.36;ctx.drawImage(im,-h*.6,-f.visibleHeight*.59,h,h);}}
if([2,4].includes(g.class)){ctx.strokeStyle='#c5a06a';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(2,-f.visibleHeight*.23);ctx.lineTo(f.visibleHeight*.72,-f.visibleHeight*.88);ctx.stroke();ctx.fillStyle='#d5d9cc';ctx.beginPath();ctx.moveTo(f.visibleHeight*.72,-f.visibleHeight*.88);ctx.lineTo(f.visibleHeight*.83,-f.visibleHeight);ctx.lineTo(f.visibleHeight*.76,-f.visibleHeight*.79);ctx.fill();}
ctx.restore();}
const iconImages={};for(const k of ['shield','buckler','sword','medal','torch','coin']){let im=new Image();im.src='assets/vendor/icons/'+k+'.png';iconImages[k]=im;}
function bind(){portraits=[...document.querySelectorAll('canvas[data-fighter]')];for(const c of portraits){const w=window.Game?.world,g=w?LI.fighter(w,+c.dataset.fighter):null;if(g)paintPortrait(c,g,performance.now()/1000);}}
function paintPortrait(c,g,t){let rect=c.getBoundingClientRect();if(!rect.width)return;let width=Math.round(rect.width),height=Math.round(rect.height);if(c.width!==width||c.height!==height){c.width=width;c.height=height;}let ctx=c.getContext('2d');ctx.clearRect(0,0,width,height);let h=height*.79;ctx.fillStyle='#0003';ctx.beginPath();ctx.ellipse(width/2,height*.91,h*.28,h*.06,0,0,Math.PI*2);ctx.fill();draw(ctx,g,width/2,height*.94,h,'idle',t+(g.id||0)*.4);}
function attachSchool(canvas,world){schoolScene={canvas,world};}
function drawSchool(now){if(!schoolScene?.canvas.isConnected)return;let {canvas:c,world:w}=schoolScene,rect=c.getBoundingClientRect();c.width=Math.round(rect.width);c.height=Math.round(rect.height);let ctx=c.getContext('2d'),rs=LI.roster(w,1).slice(0,6);for(let i=0;i<rs.length;i++){let x=(.34+(i%3)*.12)*c.width,y=(.48+Math.floor(i/3)*.18)*c.height,phase=now/1000+i*1.3,state=Math.sin(phase*.6)>.6?'attack':'idle';draw(ctx,rs[i],x,y,c.height*.10,state,phase%1.5,i%2===0);}
const guard=imgs['roman/idle-east'];if(guard?.complete&&guard.naturalWidth){const fw=FIGHTER_ASSETS.fighters.roman.states['idle-east'].frames,frame=Math.floor(now/150)%fw,sz=c.height*.16;for(let side of [.46,.56]){ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(guard,frame*128,0,128,128,c.width*side-sz/2,c.height*.90-sz*.9,sz,sz);ctx.restore();}}
// More training standards appear for real facility upgrades.
let f=LI.school(w,1).fac;const pos=[[.49,.54],[.15,.30],[.56,.29],[.22,.58],[.81,.35],[.87,.65],[.49,.81],[.67,.55],[.50,.19]];for(let b=1;b<f.length;b++){if(!f[b])continue;let [x,y]=pos[b],px=x*c.width,py=y*c.height;ctx.save();ctx.translate(px,py);let h=16+f[b]*5;ctx.strokeStyle='#d0ae68';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-h-10);ctx.stroke();ctx.fillStyle=b===2?'#dfdac5':b===5?'#3c6549':'#92372f';ctx.beginPath();ctx.moveTo(0,-h-8);ctx.lineTo(14,-h-5);ctx.lineTo(14,-8);ctx.lineTo(7,-11);ctx.lineTo(0,-8);ctx.closePath();ctx.fill();ctx.fillStyle='#e6c77d';ctx.font='8px Georgia';ctx.fillText('I'.repeat(f[b]),3,-h+4);ctx.restore();}for(let i=0;i<f[0];i++){ctx.fillStyle='#ac342d';ctx.fillRect(c.width*(.43+i*.06),c.height*.66,7,12);ctx.strokeStyle='#d8bd83';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(c.width*(.43+i*.06),c.height*.66);ctx.lineTo(c.width*(.43+i*.06),c.height*.76);ctx.stroke();}
}
function attachArena(canvas,bout,callbacks={}){let {result,fighters}=bout;arena={canvas,bout,events:result.events,pos:0,clock:0,speed:1,paused:false,finished:false,callbacks,states:new Map(fighters.map((g,i)=>[g.id,{hp:100,st:100,state:'idle',since:0,x:i%2?.66:.34,base:i%2?.66:.34,y:.77+Math.floor(i/2)*.07,down:false}]))};const counts={};for(const g of fighters){const team=result.stats.find(s=>s.id===g.id).team;const s=arena.states.get(g.id);counts[team]=(counts[team]||0)+1;s.base=(new Set(result.stats.map(s=>s.team)).size>2)?(.15+fighters.indexOf(g)*.7/Math.max(1,fighters.length-1)):(team===0?.33:.67);s.y=.74+(counts[team]-1)*.055;}callbacks.update?.(arena);return arena;}
function setSpeed(v){if(arena)arena.speed=v;}
function toggle(){if(arena)arena.paused=!arena.paused;return arena?.paused;}
function skip(){if(!arena)return;while(arena.pos<arena.events.length)applyEvent(arena.events[arena.pos++],true);finish();}
function finish(){if(!arena||arena.finished)return;arena.finished=true;arena.callbacks.finish?.(arena);}
function applyEvent(e,silent=false){const s=arena.states.get(e.a),t=arena.states.get(e.b);if(!s||!t)return;s.hp=e.h;s.st=e.s;t.hp=e.bh;t.st=e.bs;s.state=e.act==='recuperar'?'idle':e.act==='distancia'?'run':e.act==='bloqueo'||e.act==='esquiva'?'attack':'attack2';s.since=arena.clock;t.state=e.out?'death':e.d>0?'hurt':e.act==='esquiva'?'run':'idle';t.since=arena.clock;if(e.out)t.down=true;arena.callbacks.event?.(e,silent);arena.callbacks.update?.(arena);}
function paintArena(dt,now){if(!arena?.canvas.isConnected)return;let a=arena,c=a.canvas,rect=c.getBoundingClientRect(),ww=Math.round(rect.width),hh=Math.round(rect.height);if(c.width!==ww||c.height!==hh){c.width=ww;c.height=hh;}
let ctx=c.getContext('2d');ctx.clearRect(0,0,ww,hh);if(!a.paused&&!a.finished){a.clock+=dt*a.speed;let target=Math.floor(a.clock/.45);while(a.pos<Math.min(a.events.length,target)){applyEvent(a.events[a.pos++]);}if(a.pos>=a.events.length)finish();}
let visual=a.clock;
for(const g of a.bout.fighters){let s=a.states.get(g.id),elapsed=visual-s.since;let state=s.state;if(elapsed>.5&&!s.down)state='idle';let attacker=a.events[Math.max(0,a.pos-1)]?.a===g.id;let lunge=state.startsWith('attack')?Math.sin(Math.min(1,elapsed/.4)*Math.PI)*.13:0;let x=(s.base+(s.base<.5?lunge:-lunge))*ww;let y=s.y*hh;let body=hh*.25;
ctx.fillStyle='#251d1b55';ctx.beginPath();ctx.ellipse(x,y,body*.31,body*.055,0,0,Math.PI*2);ctx.fill();draw(ctx,g,x,y,body,state,elapsed,s.base>.5,s.down?.7:1);
if(s.state==='hurt'&&elapsed<.35){ctx.save();ctx.globalAlpha=1-elapsed/.35;ctx.strokeStyle='#ffe0a5';ctx.lineWidth=2;for(let j=0;j<7;j++){let angle=j*Math.PI*2/7;ctx.beginPath();ctx.moveTo(x+Math.cos(angle)*10,y-body*.55+Math.sin(angle)*10);ctx.lineTo(x+Math.cos(angle)*26,y-body*.55+Math.sin(angle)*26);ctx.stroke();}ctx.restore();}
if(g.equipment>0){ctx.fillStyle='#dbbc6c';for(let j=0;j<g.equipment;j++)ctx.fillRect(x-8+j*5,y+9,3,3);}
}
const e=a.events[a.pos-1];if(e?.d>0){let st=a.states.get(e.b),elapsed=visual-st.since;if(elapsed<.6){ctx.save();ctx.globalAlpha=1-elapsed/.6;ctx.fillStyle='#fff0be';ctx.font=`bold ${Math.max(15,hh*.045)}px Georgia`;ctx.textAlign='center';ctx.shadowColor='#3b1e17';ctx.shadowBlur=4;ctx.fillText('-'+Math.round(e.d),st.base*ww,st.y*hh-hh*.29-elapsed*35);ctx.restore();}}
}
function chart(canvas,values){if(!canvas)return;let rect=canvas.getBoundingClientRect();canvas.width=Math.round(rect.width)*2;canvas.height=280;let c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;c.clearRect(0,0,w,h);if(values.length<2){c.fillStyle='#9da991';c.font='22px system-ui';c.fillText('La evolución se registra cada trimestre.',15,140);return;}let min=Math.min(...values)-5,max=Math.max(...values)+5;for(let i=0;i<4;i++){let y=25+i*(h-50)/3;c.strokeStyle='#e2c77d22';c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();c.fillStyle='#9fac92';c.font='17px system-ui';c.fillText(Math.round(max-i*(max-min)/3),4,y-5);}c.strokeStyle='#d6b675';c.lineWidth=3;c.beginPath();values.forEach((v,i)=>{let x=30+i*(w-45)/(values.length-1),y=h-25-(v-min)/(max-min)*(h-50);if(i)c.lineTo(x,y);else c.moveTo(x,y);});c.stroke();}
function loop(now){let dt=Math.min(.1,(now-last)/1000);last=now;if(ready){paintArena(dt,now);if(now%150<35){drawSchool(now);for(const c of portraits)if(c.isConnected){const g=window.Game?.world?LI.fighter(Game.world,+c.dataset.fighter):null;if(g)paintPortrait(c,g,now/1000);}}}requestAnimationFrame(loop);}requestAnimationFrame(loop);
function clear(){arena=null;schoolScene=null;portraits=[];}
return {draw,bind,attachSchool,attachArena,setSpeed,toggle,skip,chart,clear,get arena(){return arena;},get ready(){return ready;}};
})();
