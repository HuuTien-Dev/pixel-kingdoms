'use strict';
// Original pixel art and non-graphic elemental spectacle. Presentation only.
const PKArt=(()=>{
 const palettes=[['#355c43','#5a9b67','#d6eb9e'],['#574537','#d09b47','#ffedac'],['#352e64','#7764b8','#f0d0ff'],['#602d36','#bd5146','#ffd294'],['#315a78','#78b5cf','#e6ffff'],['#23565d','#54b5aa','#d6fff0'],['#332747','#7356a0','#e4c8ff'],['#694b34','#bd8a48','#fff0bd']];
 const skins=['#d7ad88','#e7bb91','#c99579','#bc896e','#e7ccc0','#b98268','#caa4ac','#d6a47c'];
 const hairs=['#375d43','#c99a4b','#65507f','#a04939','#c5dfdf','#397a76','#302b43','#795435'];
 const tau=Math.PI*2, clamp=(n)=>Math.max(0,Math.min(1,n));
 function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));}
 function poly(c,p,color){c.fillStyle=color;c.beginPath();p.forEach(([x,y],j)=>j?c.lineTo(Math.round(x),Math.round(y)):c.moveTo(Math.round(x),Math.round(y)));c.closePath();c.fill();}
 function line(c,p,col,w=1){c.strokeStyle=col;c.lineWidth=w;c.beginPath();p.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));c.stroke();}
 function ellipse(c,x,y,a,b,col,fill=true,w=1){c.beginPath();c.ellipse(x,y,Math.max(.1,a),Math.max(.1,b),0,0,tau);if(fill){c.fillStyle=col;c.fill();}else{c.strokeStyle=col;c.lineWidth=w;c.stroke();}}
 function gem(c,x,y,r,col,light){poly(c,[[x,y-r],[x+r*.65,y],[x,y+r],[x-r*.65,y]],col);poly(c,[[x,y-r],[x,y+r],[x-r*.65,y]],light);}
 function sparkle(c,x,y,r,col){poly(c,[[x,y-r],[x+r*.18,y-r*.18],[x+r,y],[x+r*.18,y+r*.18],[x,y+r],[x-r*.18,y+r*.18],[x-r,y],[x-r*.18,y-r*.18]],col);}
 function hero(c,i,x,y,s,t=0,cast=0){const [dark,mid,light]=palettes[i],skin=skins[i],hair=hairs[i],col=E.HERO[i].color,ink='#19252e',bob=Math.round(Math.sin(t*2)*1.4),wind=Math.round(Math.sin(t*3)*3),a=Math.round(Math.sin(cast*Math.PI)*12);c.save();c.translate(Math.round(x),Math.round(y+bob));c.scale(s,s);
 // Silhouette, embroidered cloak, boots and layered armor.
 poly(c,[[-18,-57],[-29,-42],[-32+wind,7],[-38+wind,25],[-17,30],[0,20],[20,30],[34+wind,22],[28+wind,-40],[17,-57]],ink);
 poly(c,[[-17,-54],[-27,-40],[-29+wind,7],[-34+wind,23],[-17,26],[0,17],[19,26],[30+wind,21],[25+wind,-40],[17,-54]],dark);
 poly(c,[[-24,-38],[-27+wind,18],[-18,23],[-15,-41]],mid);line(c,[[-27,-38],[-30+wind,20],[-17,26]],light,1);
 for(let j=0;j<5;j++)rect(c,-24+wind+j*2,18+j%2*2,2,2,light);
 for(let side of [-1,1]){let xx=side===-1?-15:3;poly(c,[[xx-1,-4],[xx+13,-4],[xx+13,30],[xx+16,38],[xx-3,38],[xx-3,29]],ink);rect(c,xx,0,11,26,dark);rect(c,xx+1,2,4,23,mid);rect(c,xx,24,11,3,light);rect(c,xx-2,32,16,5,mid);rect(c,xx-2,37,16,2,ink);}
 poly(c,[[-22,-48],[-12,-57],[12,-57],[22,-48],[18,-16],[14,4],[0,12],[-14,4],[-18,-16]],ink);
 poly(c,[[-19,-47],[-10,-53],[10,-53],[19,-47],[15,-17],[11,2],[0,8],[-11,2],[-15,-17]],mid);
 poly(c,[[0,-50],[16,-46],[13,-18],[9,0],[0,5]],dark);line(c,[[-17,-45],[-13,-17],[-9,0],[0,6],[9,0],[13,-17],[17,-45]],light,1);
 for(let j=0;j<3;j++){line(c,[[-11,-35+j*7],[0,-29+j*7],[11,-35+j*7]],dark,2);line(c,[[-10,-36+j*7],[0,-31+j*7],[10,-36+j*7]],light,1);}
 gem(c,0,-43,8,col,light);rect(c,-17,-7,34,5,'#584632');rect(c,-4,-8,8,7,light);rect(c,-2,-6,4,3,dark);
 // Jointed arms, gold trim and hovering magical lanterns.
 for(let side of [-1,1]){c.save();c.translate(side*22,-44);c.rotate(side*(.06+cast*.15));poly(c,[[-9,-6],[9,-6],[12,4],[8,15],[-8,15],[-12,4]],ink);poly(c,[[-8,-4],[8,-4],[10,4],[6,12],[-6,12],[-10,4]],mid);rect(c,-7,-3,14,2,light);rect(c,-5,14,10,16-a,ink);rect(c,-3,15,6,14-a,dark);rect(c,-5,26-a,10,4,light);rect(c,-4,30-a,8,7,skin);c.restore();}
 rect(c,-6,-62,12,11,skin);poly(c,[[-17,-83],[-12,-90],[11,-90],[17,-82],[16,-63],[8,-56],[-8,-56],[-16,-64]],ink);poly(c,[[-14,-81],[-10,-87],[10,-87],[14,-81],[13,-65],[7,-59],[-7,-59],[-13,-65]],skin);poly(c,[[9,-82],[14,-78],[13,-65],[7,-59],[5,-63],[8,-71]],shade(skin,-25));rect(c,-10,-74,6,3,ink);rect(c,4,-74,6,3,ink);rect(c,-8,-73,2,1,light);rect(c,6,-73,2,1,light);rect(c,-2,-70,3,5,shade(skin,-28));rect(c,-4,-63,8,2,'#945d55');
 poly(c,[[-17,-82],[-13,-91],[9,-93],[17,-85],[16,-74],[10,-80],[5,-85],[-6,-82],[-14,-73]],hair);line(c,[[-12,-88],[-2,-90],[8,-88],[13,-83]],shade(hair,38),2);
 // Eight distinct headpieces and decorative silhouettes.
 if(i===0){for(let k=-1;k<=1;k+=2){poly(c,[[k*12,-83],[k*25,-98],[k*20,-78],[k*14,-72]],mid);line(c,[[k*12,-83],[k*22,-94]],light,1);}gem(c,0,-88,5,col,light);}
 if(i===1){poly(c,[[-16,-84],[-16,-95],[-8,-89],[0,-103],[8,-89],[16,-95],[16,-84]],light);rect(c,-15,-86,30,3,mid);gem(c,0,-91,5,'#c98540','#fff1bd');}
 if(i===2){poly(c,[[-24,-84],[-13,-90],[-5,-111],[11,-99],[15,-86],[25,-84],[0,-79]],dark);line(c,[[-22,-84],[0,-81],[23,-84]],light,2);gem(c,2,-97,5,col,light);}
 if(i===3){poly(c,[[-17,-83],[-26,-100],[-10,-93],[-3,-105],[7,-93],[22,-102],[16,-83]],mid);line(c,[[-25,-99],[-12,-91],[-3,-103],[7,-91],[20,-99]],light,2);}
 if(i===4){for(let k=-2;k<=2;k++){gem(c,k*7,-88-Math.round(9-Math.abs(k)*4),9,col,light);}}
 if(i===5){poly(c,[[-18,-84],[-13,-92],[10,-94],[17,-84],[15,-81],[-16,-81]],mid);poly(c,[[9,-92],[31,-108],[26,-93],[15,-83]],light);}
 if(i===6){poly(c,[[-19,-68],[-20,-87],[-8,-101],[8,-101],[20,-87],[19,-68],[14,-77],[10,-88],[-10,-88],[-14,-77]],dark);ellipse(c,0,-93,5,5,light);ellipse(c,2,-95,4,4,dark);}
 if(i===7){poly(c,[[-17,-83],[-22,-94],[-10,-92],[0,-106],[10,-92],[22,-94],[17,-83]],mid);for(let k=-1;k<=1;k++)gem(c,k*10,-90,6,col,light);}
 c.restore();
 // Familiar-like lanterns float next to each commander, not weapons.
 let yy=y-35*s+Math.sin(t*2.8+i)*5*s;let xx=x+39*s;ellipse(c,xx,yy,10*s,10*s,col+'23');gem(c,xx,yy,7*s,col,light);sparkle(c,xx+8*s,yy-8*s,3*s,light);
 }
 function unit(c,x,y,col,t,j,type,walking=true){let phase=walking?Math.sin(t*10+j*1.2):Math.sin(t*2+j)*.3,b=Math.round(Math.abs(phase)*2),leg=Math.round(phase*2),d=shade(col,-65);c.save();c.translate(Math.round(x),Math.round(y-b));ellipse(c,0,7+b,type==='rider'?10:6,3,'#172a2777');
 if(type==='rider'){poly(c,[[-9,1],[-7,-3],[4,-4],[8,-10],[11,-8],[10,1],[5,5],[-8,5]],'#593c34');poly(c,[[-8,-1],[4,-2],[6,3],[-7,3]],'#b08256');rect(c,-7,4,3,5+leg,'#49332c');rect(c,4,4,3,5-leg,'#49332c');rect(c,-3,-2,8,3,col);c.translate(0,-4);}
 rect(c,-3,4,3,4+leg,'#24343b');rect(c,1,4,3,4-leg,'#24343b');rect(c,-4,6+leg,4,2,'#18252a');rect(c,1,6-leg,4,2,'#18252a');poly(c,[[-5,-3],[5,-3],[6,4],[0,6],[-6,4]],d);rect(c,-4,-2,8,5,col);rect(c,-4,-2,2,4,shade(col,30));rect(c,-2,-6,5,5,'#e5b992');poly(c,[[-4,-6],[-4,-9],[3,-9],[5,-6],[4,-4],[-4,-4]],'#263a40');rect(c,-3,-8,6,2,'#94a5a4');rect(c,-2,-7,4,1,col);rect(c,-5,1,10,1,'#e2bd73');if(type==='guard'){gem(c,-5,2,4,col,'#f3dc9b');}if(type==='ranger'){rect(c,4,-5,2,8,'#526b58');rect(c,5,-3,2,5,'#b6d5a1');}c.restore();}
 function effect(c,h,t,x,y,s=1,variant=0){if(t<0||t>=1)return;const fade=Math.sin(t*Math.PI),q=clamp(t*4),col=h.color,white='#fff7db',k=h.effect; c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha=fade;let g=c.createRadialGradient(0,-10,0,0,-10,100);g.addColorStop(0,col+'76');g.addColorStop(.5,col+'30');g.addColorStop(1,col+'00');c.fillStyle=g;c.fillRect(-102,-112,204,204);c.globalCompositeOperation='screen';
 for(let j=0;j<3;j++){let p=(t*1.6+j/3)%1;c.globalAlpha=fade*(1-p);ellipse(c,0,12,12+p*93,5+p*39,col,false,1.4);}
 c.globalAlpha=fade*.85;ellipse(c,0,12,57*q,24*q,col,false,2);ellipse(c,0,12,49*q,20*q,white,false,1);for(let j=0;j<12;j++){let a=j*tau/12+t*1.4;gem(c,Math.cos(a)*55*q,12+Math.sin(a)*24*q,3,col,white);}
 c.globalAlpha=fade*.9;
 if(k==='flame'){for(let wing of [-1,1]){for(let j=0;j<7;j++){let a=(j/7)*1.22+t*.22;let xx=wing*(12+j*8)*q,yy=-22-j*5*q;poly(c,[[0,-8],[xx,yy],[xx+wing*12,yy-14],[xx+wing*5,yy+10]],j%2?'#ffbe66':col);line(c,[[0,-8],[xx,yy],[xx+wing*12,yy-14]],white,1);}}gem(c,0,-24,16*q,'#ff9b57',white);for(let j=0;j<3;j++)line(c,[[0,-16],[Math.sin(t*6+j)*16,10+j*8],[Math.sin(t*8+j)*27,35+j*4]],col,3);}
 if(k==='ice'){for(let j=0;j<8;j++){let a=j*tau/8+t*.4,xx=Math.cos(a)*52*q,yy=Math.sin(a)*21*q;poly(c,[[xx-8,yy+13],[xx-10,yy-7],[xx,yy-42*q],[xx+11,yy-4],[xx+7,yy+13]],col);poly(c,[[xx,yy-42*q],[xx,yy+13],[xx-8,yy+13],[xx-10,yy-7]],'#e7ffff');}sparkle(c,0,-28,29*q,white);}
 if(k==='sun'){for(let j=0;j<10;j++){let a=j*tau/10+t*.6,xx=Math.cos(a)*25,yy=Math.sin(a)*12;poly(c,[[xx-2,yy+12],[xx+2,yy+12],[xx*2,-90*q+yy]],'#ffcf72');}ellipse(c,0,-27,28*q,28*q,'#ffde7a',false,5);sparkle(c,0,-27,37*q,white);}
 if(k==='stars'){for(let j=0;j<9;j++){let a=j*tau/9+t*4,xx=Math.cos(a)*(18+j*5)*q,yy=Math.sin(a)*(9+j*3)*q-16;line(c,[[xx-Math.cos(a-.6)*19,yy-15],[xx,yy]],col,2);sparkle(c,xx,yy,5+j%4, j%3?col:white);}for(let j=0;j<3;j++){let a=j*tau/3+t;ellipse(c,0,-13,40+j*10,14+j*5,col,false,1);sparkle(c,Math.cos(a)*50,Math.sin(a)*20-13,8,white);}}
 if(k==='bloom'){for(let j=0;j<10;j++){let a=j*tau/10+t*.55;c.save();c.rotate(a);poly(c,[[0,0],[-11,-21*q],[0,-63*q],[14,-21*q]],col);line(c,[[0,0],[0,-63*q]],white,1);c.restore();}sparkle(c,0,-3,19*q,'#ffffc0');}
 if(k==='wind'){for(let j=0;j<6;j++){let pts=[];for(let a=0;a<45;a++){let v=a*.15+j*tau/6+t*8;pts.push([Math.cos(v)*(11+a*1.35)*q,Math.sin(v)*(7+a*.57)*q-a*.7]);}line(c,pts,j%2?white:col,2+j%2);}}
 if(k==='moon'){ellipse(c,0,-22,39*q,39*q,col);c.globalCompositeOperation='source-over';ellipse(c,13*q,-32,35*q,35*q,'#24213e');c.globalCompositeOperation='screen';ellipse(c,0,-22,43*q,43*q,col,false,2);for(let j=0;j<6;j++){let a=j*tau/6+t*2;sparkle(c,Math.cos(a)*67*q,Math.sin(a)*45*q-14,5,white);}}
 if(k==='amber'){for(let j=0;j<6;j++){let a=j*tau/6+t,xx=Math.cos(a)*56*q,yy=Math.sin(a)*22*q;gem(c,xx,yy-16,19*q,col,white);line(c,[[xx,yy-35*q],[xx,yy+8]],white,1);}gem(c,0,-23,28*q,'#e9a853',white);}
 // Low-cost deterministic pixel particles; no allocations per particle.
 for(let j=0;j<Math.min(76,48+variant*7);j++){let p=(t*1.5+j*.6180339)%1,a=j*2.39996+t,rr=10+p*82;c.globalAlpha=fade*(1-p);rect(c,Math.cos(a)*rr,Math.sin(a)*rr*.65-p*35,2+j%3,2+j%3,j%5?col:white);}
 c.restore();}
 return {hero,unit,effect,ellipse,line,rect,sparkle};})();
// Use the same renderers in the commander hall, preview dialog and world layer.
PKFX.draw=PKArt.effect;
figure=function(c,i,t){let phase=heroAnim?Math.max(0,Math.min(1,(performance.now()-heroAnim)/2900)):0;PKArt.hero(c,i,180,242,2.0,prefs.motion?t:0,prefs.motion&&phase<1?Math.sin(phase*Math.PI):0);};
