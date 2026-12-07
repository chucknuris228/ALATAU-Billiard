var WA="77472002605",S=SND;
window.ambient=function(A,out){/* warm lounge: soft room tone + slow chords */
 var n=A.createBufferSource();n.buffer=S.noiseBuf(4);n.loop=true;var f=A.createBiquadFilter();f.type="lowpass";f.frequency.value=500;var g=A.createGain();g.gain.value=.025;n.connect(f);f.connect(g);g.connect(out);n.start();
 var ch=[[146.8,174.6,220,261.6],[130.8,164.8,196,246.9],[110,138.6,164.8,207.7],[123.5,155.6,185,233.1]],ci=0;
 function play(){if(!S.on)return;var t=A.currentTime;ch[ci++%4].forEach(function(fr){var o=A.createOscillator(),og=A.createGain(),lp=A.createBiquadFilter();o.type="triangle";o.frequency.value=fr;lp.type="lowpass";lp.frequency.value=900;og.gain.setValueAtTime(0,t);og.gain.linearRampToValueAtTime(.022,t+.8);og.gain.linearRampToValueAtTime(0,t+4.2);o.connect(lp);lp.connect(og);og.connect(out);o.start(t);o.stop(t+4.4)})}
 setInterval(play,4000);play()};
/* ---- pool physics ---- */
var cv=$("#pool"),cx=cv.getContext("2d"),W=1000,H=500,R=13,balls,pockets=[[22,22],[W/2,14],[W-22,22],[22,H-22],[W/2,H-14],[W-22,H-22]],aiming=false,aim={x:0,y:0},pot=0,shots=0;
var cols=["#f5c400","#1f4fd1","#d11f1f","#6b2fb3","#f07a00","#0f8a3a","#7a1515","#111","#f5c400","#1f4fd1","#d11f1f","#6b2fb3","#f07a00","#0f8a3a","#7a1515"];
function rack(){balls=[{x:250,y:H/2,vx:0,vy:0,c:"#fff",cue:1,in:0}];var k=0,sx=680;for(var r=0;r<5;r++)for(var i=0;i<=r;i++){balls.push({x:sx+r*R*1.75,y:H/2+(i-r/2)*R*2.05,vx:0,vy:0,c:cols[k],n:k+1,str:k>=8,in:0});k++}pot=0;shots=0;$("#pot").textContent=0;$("#shots").textContent=0}
rack();$("#rerack").onclick=function(){rack();S.noise(.3,"bandpass",2500,.1)};
function clack(v){if(!S.on)return;var vol=Math.min(.25,v*.03);S.tone(2600+Math.random()*600,.04,"triangle",vol);S.noise(.03,"highpass",3000,vol*.6)}
function thud(v){if(!S.on)return;S.tone(120,.08,"sine",Math.min(.15,v*.02))}
function drop(){if(!S.on)return;S.tone(220,.12,"sine",.15);S.tone(160,.25,"sine",.12,.06);S.noise(.2,"lowpass",600,.12,1,.05)}
function step(){var moving=false;balls.forEach(function(b){if(b.in)return;b.x+=b.vx;b.y+=b.vy;b.vx*=.988;b.vy*=.988;if(Math.hypot(b.vx,b.vy)<.04){b.vx=b.vy=0}else moving=true;
  if(b.x<R+16){b.x=R+16;b.vx=-b.vx*.85;thud(Math.abs(b.vx))}if(b.x>W-R-16){b.x=W-R-16;b.vx=-b.vx*.85;thud(Math.abs(b.vx))}if(b.y<R+16){b.y=R+16;b.vy=-b.vy*.85;thud(Math.abs(b.vy))}if(b.y>H-R-16){b.y=H-R-16;b.vy=-b.vy*.85;thud(Math.abs(b.vy))}
  pockets.forEach(function(p){if(Math.hypot(b.x-p[0],b.y-p[1])<24){if(b.cue){b.x=250;b.y=H/2;b.vx=b.vy=0;toast(T("Биток в лузе — штраф 😅","Ақ шар қалтада — айыппұл 😅"))}else{b.in=1;pot++;$("#pot").textContent=pot;if(pot==15){toast(T("Все 15! Ждём тебя в Alatau 🎱","Барлық 15! Alatau-да күтеміз 🎱"))}}drop()}})});
 for(var i=0;i<balls.length;i++)for(var j=i+1;j<balls.length;j++){var a=balls[i],b=balls[j];if(a.in||b.in)continue;var dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<2*R&&d>0){var nx=dx/d,ny=dy/d,ov=2*R-d;a.x-=nx*ov/2;a.y-=ny*ov/2;b.x+=nx*ov/2;b.y+=ny*ov/2;var rv=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(rv>0){a.vx-=rv*nx;a.vy-=rv*ny;b.vx+=rv*nx;b.vy+=rv*ny;clack(rv)}}}
 return moving}
function draw(){cx.clearRect(0,0,W,H);cx.fillStyle="rgba(0,0,0,.12)";cx.fillRect(0,0,W,16);cx.fillRect(0,H-16,W,16);cx.fillRect(0,0,16,H);cx.fillRect(W-16,0,16,H);
 cx.strokeStyle="rgba(255,255,255,.08)";cx.beginPath();cx.moveTo(250,16);cx.lineTo(250,H-16);cx.stroke();
 pockets.forEach(function(p){cx.fillStyle="#050505";cx.beginPath();cx.arc(p[0],p[1],21,0,7);cx.fill()});
 balls.forEach(function(b){if(b.in)return;cx.fillStyle="rgba(0,0,0,.3)";cx.beginPath();cx.arc(b.x+3,b.y+4,R,0,7);cx.fill();
  if(b.str){cx.fillStyle="#fff";cx.beginPath();cx.arc(b.x,b.y,R,0,7);cx.fill();cx.save();cx.beginPath();cx.arc(b.x,b.y,R,0,7);cx.clip();cx.fillStyle=b.c;cx.fillRect(b.x-R,b.y-R*.55,R*2,R*1.1);cx.restore()}else{cx.fillStyle=b.c;cx.beginPath();cx.arc(b.x,b.y,R,0,7);cx.fill()}
  if(b.n){cx.fillStyle="#fff";cx.beginPath();cx.arc(b.x,b.y,5.5,0,7);cx.fill();cx.fillStyle="#111";cx.font="bold 8px sans-serif";cx.textAlign="center";cx.fillText(b.n,b.x,b.y+3)}
  cx.fillStyle="rgba(255,255,255,.55)";cx.beginPath();cx.arc(b.x-4,b.y-4,3,0,7);cx.fill()});
 var c=balls[0];if(aiming){var dx=c.x-aim.x,dy=c.y-aim.y,d=Math.min(160,Math.hypot(dx,dy)),a=Math.atan2(dy,dx);
  cx.strokeStyle="rgba(255,255,255,.45)";cx.setLineDash([6,8]);cx.beginPath();cx.moveTo(c.x,c.y);cx.lineTo(c.x+Math.cos(a)*400,c.y+Math.sin(a)*400);cx.stroke();cx.setLineDash([]);
  cx.save();cx.translate(c.x,c.y);cx.rotate(a);var g=cx.createLinearGradient(-R-20-d,0,-R-20-d-260,0);g.addColorStop(0,"#e8d2a0");g.addColorStop(.15,"#2b1a0d");g.addColorStop(1,"#6a4226");cx.fillStyle=g;cx.fillRect(-R-14-d-260,-4,260,8);cx.fillStyle="#3aa0ff";cx.fillRect(-R-14-d,-4,6,8);cx.restore()}}
function pos(e){var r=cv.getBoundingClientRect(),p=e.touches?e.touches[0]:e;return{x:(p.clientX-r.left)/r.width*W,y:(p.clientY-r.top)/r.height*H}}
var idle=true;
cv.addEventListener("pointerdown",function(e){if(!idle)return;aiming=true;aim=pos(e);cv.setPointerCapture(e.pointerId)});
cv.addEventListener("pointermove",function(e){if(aiming)aim=pos(e)});
cv.addEventListener("pointerup",function(){if(!aiming)return;aiming=false;var c=balls[0],dx=c.x-aim.x,dy=c.y-aim.y,d=Math.min(160,Math.hypot(dx,dy));if(d<8)return;var a=Math.atan2(dy,dx),p=d/160*22;c.vx=Math.cos(a)*p;c.vy=Math.sin(a)*p;shots++;$("#shots").textContent=shots;if(S.on){S.tone(900,.05,"triangle",.2);S.noise(.05,"bandpass",1800,.2)}});
(function loop(){var m=step();step();idle=!m;draw();requestAnimationFrame(loop)})();
/* now / prices */
function now(){var d=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Almaty"})),h=d.getHours(),wd=d.getDay(),weekend=wd==0||wd==6||wd==5&&h>=13,close=(wd==6||wd==0)?5:3;
 var open=h>=13||h<close;$("#now").textContent=open?(h>=13&&h<18?T("Открыто · 3 000 ₸/час до 18:00","Ашық · 18:00-ге дейін 3 000 ₸/сағ"):T("Открыто · 4 000 ₸/час","Ашық · 4 000 ₸/сағ")):T("Закрыто · откроемся в 13:00","Жабық · 13:00-де ашыламыз");est()}
function est(){var t=$("#t").value||"20:00",h=+t.split(":")[0],hrs=+$("#h").value||1,sum=0;for(var i=0;i<hrs;i++){var hh=(h+i)%24;sum+=(hh>=13&&hh<18)?3000:4000}$("#est").textContent=T("≈ ","≈ ")+sum.toLocaleString("ru")+" ₸ "+T("за стол","үстел үшін")}
["t","h"].forEach(function(id){$("#"+id).addEventListener("input",est)});now();setInterval(now,60000);window.onLang=now;
$$("#z button").forEach(function(b){b.onclick=function(){$$("#z button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");clack(3)}});$("#d").valueAsDate=new Date();
$("#go").onclick=function(){book(WA,["Здравствуйте! Хочу забронировать стол в Alatau 🎱",$("#z .on").dataset.v,"Дата: "+($("#d").value||"—")+", "+$("#t").value,"Гостей: "+$("#n").value+", часов: "+$("#h").value]);toast(T("Сообщение скопировано — открываю WhatsApp","Хабарлама көшірілді"))};
