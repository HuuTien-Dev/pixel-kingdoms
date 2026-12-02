/* RC3 shared progression rules. Works with browser and local Node server. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory;else factory(root.PK);})(typeof window!=='undefined'?window:globalThis,function(E){
'use strict';if(E.REALM)return E;
const B={storehouse:{name:'Kho bảo tồn',desc:'Mỗi cấp +1% sản lượng',res:'wood'},archive:{name:'Thư viện cổ',desc:'Mỗi cấp +1 sách khi nhận quà ngày',res:'stone'},workshop:{name:'Xưởng chế tác',desc:'Mỗi cấp giảm 2% chi phí nâng kỹ năng',res:'stone'},guild:{name:'Sảnh liên minh',desc:'Mỗi cấp +5 điểm danh dự khi quyên góp',res:'wood'}};
const R={trade:{name:'Thương mại',desc:'Mỗi cấp +3% sản lượng'},culture:{name:'Văn hóa',desc:'Mỗi cấp +10 đá quý khi nhận quà ngày'},craft:{name:'Chế tác',desc:'Mỗi cấp giảm 3% chi phí nâng kỹ năng'}};
const maxProfile=p=>p.id==='p0'&&!p.bot&&p.xp>=100000&&p.heroes.every(x=>x===100);
function init(s){s.realm??={guilds:{}};for(const p of Object.values(s.players)){if(p.realm)continue;let m=maxProfile(p)&&s.mode!=='lan';p.realm={gems:m?9999:50,buildings:Object.fromEntries(Object.keys(B).map(k=>[k,m?10:1])),research:Object.fromEntries(Object.keys(R).map(k=>[k,m?10:0])),skills:p.heroes.map(()=>Array(5).fill(m?5:1)),stars:p.heroes.map(()=>m?6:1),gearSlots:p.heroes.map(()=>[m?5:0,m?5:0,m?5:0]),bookmarks:[],mail:[],jobs:[],daily:-1,season:-1,donated:0,honor:0,completed:0};}return s;}
const old={create:E.create,migrate:E.migrate,addPlayer:E.addPlayer,act:E.act,tick:E.tick};
E.create=(...a)=>init(old.create(...a));E.migrate=s=>init(old.migrate(s));E.addPlayer=(s,...a)=>{let id=old.addPlayer(s,...a);init(s);return id;};
const reject=m=>{throw Error(m);};const own=(o,k)=>Object.hasOwn(o,k);const int=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
function spend(p,c){if(!Object.entries(c).every(([k,v])=>Number.isFinite(p.resources[k])&&p.resources[k]>=v))reject('Không đủ tài nguyên');for(const [k,v] of Object.entries(c))p.resources[k]-=v;}
function mail(p,title,msg){p.realm.mail.unshift({title,msg});p.realm.mail=p.realm.mail.slice(0,30);}
function credit(p,k,n){p.resources[k]=Math.min(999999,p.resources[k]+n);}
function guild(s,p){if(!p.team)reject('Hãy gia nhập liên minh trước');let key='team:'+p.team;return s.realm.guilds[key]??=( {xp:0,level:1});}
const buildingCost=(p,k)=>({[B[k].res]:150*(p.realm.buildings[k]+1),gold:80*(p.realm.buildings[k]+1)});
const researchCost=(p,k)=>({gold:220*(p.realm.research[k]+1),wood:100*(p.realm.research[k]+1)});
const skillCost=(p,i,j)=>Math.ceil(150*p.realm.skills[i][j]*(1-.02*p.realm.buildings.workshop-.03*p.realm.research.craft));
const gearCost=(p,i,j)=>({gold:180*(p.realm.gearSlots[i][j]+1),stone:100*(p.realm.gearSlots[i][j]+1)});
const day=s=>Math.floor(s.clock/300),season=s=>Math.floor(s.clock/900);
const shop={book:{name:'5 sách kinh nghiệm',cost:15,qty:5},speed:{name:'5 đồng hồ',cost:10,qty:5},woodPack:{name:'3 kiện gỗ',cost:8,qty:3},stonePack:{name:'3 kiện đá',cost:8,qty:3},foodPack:{name:'3 kiện lương thực',cost:8,qty:3},goldPack:{name:'3 túi vàng',cost:8,qty:3}};
E.act=function(s,id,a){init(s);let p=s.players[id];if(!p||!a)reject('Hồ sơ không hợp lệ');let r=p.realm,k=a.key,i=a.n,j=a.slot;
 switch(a.type){
 case 'realmBuild':{if(!own(B,k)||r.buildings[k]>=10||r.buildings[k]>=p.buildings.hall)reject('Cần nâng thành chính hoặc đã MAX');if(r.jobs.some(x=>x.key===k)||r.jobs.length>=2)reject('Hàng đợi đã đầy');spend(p,buildingCost(p,k));r.jobs.push({type:'build',key:k,end:s.clock+5+r.buildings[k]*2});break;}
 case 'realmResearch':{if(!own(R,k)||r.research[k]>=10||r.research[k]>=p.buildings.academy)reject('Cần nâng học viện hoặc đã MAX');if(r.jobs.some(x=>x.type==='research')||r.jobs.length>=2)reject('Đang nghiên cứu hoặc hàng đợi đầy');spend(p,researchCost(p,k));r.jobs.push({type:'research',key:k,end:s.clock+6+r.research[k]*2});break;}
 case 'realmSkill':{if(!int(i,0,E.HERO.length-1)||!int(j,0,4)||p.heroes[i]<Math.max(1,j*20)||r.skills[i][j]>=5||E.heroBusy(s,p,i))reject('Kỹ năng chưa mở, đang bận hoặc MAX');spend(p,{gold:skillCost(p,i,j)});r.skills[i][j]++;break;}
 case 'realmStar':{if(!int(i,0,E.HERO.length-1)||r.stars[i]>=6||p.heroes[i]<r.stars[i]*15||E.heroBusy(s,p,i))reject('Chưa đủ cấp hoặc đã MAX');spend(p,{gold:250*r.stars[i]});r.stars[i]++;break;}
 case 'realmGear':{if(!int(i,0,E.HERO.length-1)||!int(j,0,2)||r.gearSlots[i][j]>=5||E.heroBusy(s,p,i))reject('Trang bị không hợp lệ hoặc đã MAX');spend(p,gearCost(p,i,j));r.gearSlots[i][j]++;if(j===0&&p.gear[i]<10)p.gear[i]++;break;}
 case 'realmDaily':{if(r.daily===day(s))reject('Đã nhận quà ngày này');r.daily=day(s);r.gems+=20+10*r.research.culture;p.bag.book+=1+r.buildings.archive;p.bag.speed+=2;mail(p,'Quà ngày Asteria','Đã nhận đá quý, sách và đồng hồ.');break;}
 case 'realmShop':{if(!own(shop,k)||r.gems<shop[k].cost)reject('Không đủ đá quý hoặc vật phẩm không tồn tại');r.gems-=shop[k].cost;p.bag[k]+=shop[k].qty;break;}
 case 'realmDonate':{let g=guild(s,p);spend(p,{gold:200});r.donated++;r.honor+=20+5*r.buildings.guild;g.xp+=100;g.level=1+Math.floor(g.xp/500);break;}
 case 'realmGuildReward':{let g=guild(s,p);if(r.honor<100)reject('Cần 100 danh dự');r.honor-=100;p.bag.speed+=g.level;break;}
 case 'realmSeason':{if(r.season===season(s)||r.completed<3)reject('Cần hoàn thành 3 chuyến hoặc đã nhận');r.season=season(s);r.gems+=100;for(let k of E.RES)credit(p,k,1000);mail(p,'Quà mùa Asteria','+100 đá quý và 1.000 mỗi tài nguyên.');break;}
 case 'realmMark':{if(!int(a.tile,0,s.tiles.length-1))reject('Vị trí không hợp lệ');if(r.bookmarks.includes(a.tile))r.bookmarks=r.bookmarks.filter(x=>x!==a.tile);else{if(r.bookmarks.length>=20)reject('Tối đa 20 dấu');r.bookmarks.push(a.tile);}break;}
 case 'realmMailClear':r.mail=[];break;
 default:return old.act(s,id,a);
 }return s;};
E.tick=function(s,n=1){init(s);for(let z=0;z<n;z++){let seq=s.eventSeq;old.tick(s,1);if(s.clock%900===0)for(let p of Object.values(s.players))p.realm.completed=0;for(let p of Object.values(s.players)){let r=p.realm;for(let job of r.jobs.filter(j=>j.end<=s.clock)){(job.type==='build'?r.buildings:r.research)[job.key]++;mail(p,'Hoàn thành', (job.type==='build'?B:R)[job.key].name);}r.jobs=r.jobs.filter(j=>j.end>s.clock);}for(let ev of s.events.filter(e=>e.id>seq)){let p=s.players[ev.owner];if(!p)continue;if(ev.won)p.realm.completed++;mail(p,'Chuyến đi hoàn tất',`Ô ${ev.tile} · ${ev.won?'Đạt thử thách':'Chưa đạt'} · ${ev.points} điểm`);}}return s;};
E.REALM={B,R,shop,day,season,buildingCost,researchCost,skillCost,gearCost};return E;
});
