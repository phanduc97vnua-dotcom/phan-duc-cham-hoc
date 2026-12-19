/* App học ngoại ngữ một thứ tiếng, theo khuôn app "Học song ngữ Anh – Trung".
   File này giống hệt nhau ở hoc-tieng-anh và hoc-tieng-trung; phần khác nằm ở cfg.js và src/data. */
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true});
{
const C=CFG,ZH=C.lang==='zh',TL=ZH?'zh-CN':'en-US',KEY=C.key;
document.documentElement.dataset.lang=C.lang;document.title=C.title;
const $=s=>document.querySelector(s);
const h=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const LS={get(k,d){try{const v=localStorage.getItem(KEY+'-'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(KEY+'-'+k,JSON.stringify(v))}catch(e){}}};
const shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);

/* ---------- Dữ liệu ---------- */
const S=STAGES.slice().sort((a,b)=>a.n-b.n);
const U=UNITS.slice().sort((a,b)=>a.st-b.st||a.o-b.o);U.forEach(u=>{u.k=u.k||'tu'});
const W=[];U.forEach(u=>u.w.forEach((s,i)=>{const p=s.split('|');W.push({id:u.id+'.'+i,u:u.id,st:u.st,vi:p[0],t:p[1],x:p[2]||'',k:p[3]||''})}));
const unitOf=id=>U.find(u=>u.id===id);
const sen=c=>ZH?{t:c[0],x:c[1],vi:c[2]}:{t:c[0],vi:c[1],x:c[2]||''};
const ORDER=['Cơ bản','Đời sống','Đi lại','Công việc','IELTS Speaking','IELTS Writing','Khi đi thi HSK','Câu từ bài đọc','Marketing','Đàm phán','Dệt may'];
const P={};PHR.forEach(([g,rows])=>{(P[g]=P[g]||[]).push(...rows)});
{const rows=[];U.filter(u=>u.k==='doc').forEach(u=>(u.mau||[]).forEach(i=>{const c=sen(u.s[i]);rows.push([c.vi,c.t,c.x])}));if(rows.length)P['Câu từ bài đọc']=rows}
const PG=Object.keys(P).sort((a,b)=>(ORDER.indexOf(a)+1||99)-(ORDER.indexOf(b)+1||99));

/* ---------- Ngày, tiến độ ---------- */
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const addD=n=>{const d=new Date();d.setDate(d.getDate()+n);return ymd(d)};
const today=()=>ymd(new Date());
const IV=[0,1,3,7,14,30];
let srs=LS.get('srs',{}),meta=LS.get('meta',{streak:0,last:''}),gram=LS.get('gram',{});
let scope=LS.get('scope','1'),dir=LS.get('dir','vi'),qscope='1',pscope=PG[0],hide=false;
let queue=[],cur=null,shown=false,sess={seen:0};
const save=()=>{LS.set('srs',srs);LS.set('meta',meta)};
const learned=w=>srs[w.id]&&srs[w.id].b>=2;
const inScope=(w,sc)=>sc==='all'?true:w.st===+sc||w.u===sc;
function tick(){const t=today();if(meta.last!==t){meta.streak=meta.last===addD(-1)?meta.streak+1:1;meta.last=t}}

/* ---------- Giọng đọc (như app song ngữ: bỏ giọng robot, tự bỏ giọng câm) ---------- */
const NOV=/albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|princess|deranged|hysterical|grandma|grandpa|rocko|shelley|eddy|flo\b|reed|sandy/i;
let VO=[],VP=LS.get('voice',{name:'',rate:1});
const vScore=v=>{const l=v.lang.replace('_','-');let s=0;
 if(!ZH){if(!/^en/i.test(l))return -99;s+=l==='en-US'?3:/en-(GB|AU|CA)/i.test(l)?2:0}
 else{if(!/^(zh|cmn)/i.test(l)||/HK|yue/i.test(l))return -99;s+=/CN|Hans/i.test(l)?3:1}
 if(NOV.test(v.name))s-=20;if(/^(flo|shelley|sandy)\b/i.test(v.name))s+=1;if(/grandma|grandpa|rocko/i.test(v.name))s-=2;if(/premium|enhanced|natural|neural|online/i.test(v.name))s+=5;if(/google/i.test(v.name))s+=3;
 if(/samantha|ava|allison|susan|zoe|aria|jenny|guy|michelle|daniel|karen|serena|tingting|lili|xiaoxiao|yunxi|yaoyao/i.test(v.name))s+=2;return s};
let BAD=LS.get('badv',[]),LIVE=[];
const vAll=()=>VO.map(v=>[vScore(v),v]).filter(p=>p[0]>-50&&!BAD.includes(p[1].name)).sort((a,b)=>b[0]-a[0]).map(p=>p[1]);
const vList=()=>{const a=vAll(),g=a.filter(v=>vScore(v)>-5);return g.length?g:a};
const pickV=()=>{const L2=vList();return L2.find(v=>v.name===VP.name)||L2[0]||null};
const SAYAS={'I':'eye'};
const spoken=t=>{t=String(t);if(SAYAS[t.trim()])return SAYAS[t.trim()];const s=t.replace(/…/g,' ').replace(/’/g,"'").replace(/_+/g,' ').replace(/\([^)]*\)/g,' ').replace(/\s*\/\s*/g,', ').replace(/\s+/g,' ').trim();return s||t.replace(/[()]/g,'')};
const nUnits=t=>ZH?(spoken(t).match(/[一-鿿]/g)||[]).length:spoken(t).replace(/[^a-z]/gi,'').length;
const mute=(t,ms)=>{const n=nUnits(t);return ZH?n>=1&&ms<Math.max(260,150*n):n>=5&&ms<220};
function mkU(t,v,vol,retry,r){
 const u=new SpeechSynthesisUtterance(spoken(t));u.lang=TL;if(v)u.voice=v;u.rate=(r||(ZH?.8:.88))*VP.rate;u.pitch=1;u.volume=vol;let st=0;
 u.onstart=()=>{st=performance.now()};
 u.onend=()=>{LIVE=LIVE.filter(x=>x!==u);if(u._x||!v||!st)return;
  if(mute(t,performance.now()-st)){if(!BAD.includes(v.name)){BAD.push(v.name);LS.set('badv',BAD)}vUI();const nv=pickV();if(nv&&nv.name!==v.name)retry(nv)}};
 u.onerror=()=>{LIVE=LIVE.filter(x=>x!==u)};
 LIVE.push(u);return u}
function speakOne(t,v,vol,r){try{speechSynthesis.speak(mkU(t,v,vol,nv=>speakOne(t,nv,vol,r),r))}catch(e){}}
let probed=false;
function probe(){if(probed)return;probed=true;try{if(!speechSynthesis.speaking&&pickV())speakOne(ZH?'你好谢谢':'hello there',pickV(),0)}catch(e){}}
document.addEventListener('pointerdown',probe,{once:true});
const sayQ=(arr,r)=>{try{const s=window.speechSynthesis;if(!s)return;const busy=s.speaking||s.pending;LIVE.forEach(u=>u._x=1);LIVE=[];s.cancel();
 const go=()=>arr.forEach(t=>speakOne(t,pickV(),1,r));
 busy?setTimeout(go,80):go()}catch(e){}};
const say=(t,r)=>sayQ([t],r);
const hush=()=>{try{LIVE.forEach(u=>u._x=1);LIVE=[];speechSynthesis.cancel()}catch(e){}};
function vUI(){
 const cur=pickV();$('#vsel').innerHTML=vList().map(v=>`<option value="${h(v.name)}"${cur&&cur.name===v.name?' selected':''}>${h(v.name)} (${h(v.lang)})</option>`).join('')||'<option value="">Máy chưa có giọng này</option>';
 const miss=!vList().length;$('#vwarn').hidden=!miss||!VO.length;
 $('#vwarn').textContent=miss?`Máy này chưa có giọng đọc ${ZH?'tiếng Trung':'tiếng Anh'} dùng được, nên phần nghe sẽ không ra tiếng. Hãy cài giọng theo hướng dẫn bên dưới rồi tải lại trang.`:'';
 if(miss&&VO.length)$('#vset').open=true;
 if(ZH&&!miss&&cur&&vScore(cur)<=-5){$('#vwarn').hidden=false;$('#vwarn').textContent=`Giọng tiếng Trung chuẩn của máy đang không đọc được chữ Hán, nên app tạm dùng giọng dự phòng ${cur.name.split(' (')[0]}. Hãy tải giọng Tingting theo hướng dẫn bên dưới rồi bấm Dò lại giọng.`}
 $('#vrate').value=VP.rate;$('#vrv').textContent=Math.round(VP.rate*100)+'%';
}
const loadV=()=>{try{VO=speechSynthesis.getVoices()}catch(e){VO=[]}vUI()};
try{speechSynthesis.onvoiceschanged=loadV}catch(e){}

/* ---------- Cách đọc gần đúng ---------- */
/* Pinyin → cách đọc gần đúng kiểu Việt (thanh 1 ngang, 2 sắc, 3 hỏi, 4 huyền), lấy nguyên từ app song ngữ */
const VZ=(()=>{
 const INI={b:'p',p:"p'",m:'m',f:'ph',d:'t',t:'th',n:'n',l:'l',g:'c',k:'kh',h:'h',j:'ch',q:"ch'",x:'x',zh:'tr',ch:"tr'",sh:'s',r:'r',z:'ch',c:"ts'",s:'x'};
 const FIN={a:'a',e:'ơ',ai:'ai',ei:'ây',ao:'ao',ou:'âu',an:'an',en:'ân',ang:'ang',eng:'âng',ong:'ung',er:'ơ',i:'i',ia:'ia',ie:'iê',iao:'eo',iu:'iêu',ian:'iên',in:'in',iang:'iêng',ing:'inh',iong:'iung',u:'u',ua:'oa',uo:'ua',uai:'oai',ui:'uây',uan:'oan',un:'uân',uang:'oang',ueng:'uâng','ü':'uy','üe':'uê','üan':'uyên','ün':'uyn'};
 const Y={i:'i',a:'da',e:'dê',ao:'dao',ou:'dâu',an:'dên',in:'in',ang:'dang',ing:'inh',ong:'dung',u:'uy',ue:'uê',uan:'uyên',un:'uyn'};
 const Wm={u:'u',a:'oa',o:'ua',ai:'oai',ei:'uây',an:'oan',en:'uân',ang:'oang',eng:'uâng'};
 const RE=/(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(iang|iong|uang|ueng|iao|ian|uai|uan|üan|ang|eng|ing|ong|ai|ei|ao|ou|an|en|in|un|ün|ia|ie|iu|ua|uo|ui|üe|ue|er|a|o|e|i|u|ü)(?![aeiouü])/y;
 const TM=['','','́','̉','̀'];
 const tone=(s,t)=>{if(!TM[t])return s;const v='aăâeêioôơuưy',ch=[...s];const idx=[];ch.forEach((c,i)=>{if(v.includes(c))idx.push(i)});if(!idx.length)return s;
  let k=idx.filter(i=>'êơâô'.includes(ch[i])).pop();
  if(k==null){const last=idx[idx.length-1],cl=idx.map(i=>ch[i]).join('');
   if(last<ch.length-1&&!"'".includes(ch[last+1]))k=last;else if(idx.length===1)k=idx[0];
   else if(['oa','oe','uy'].includes(cl.slice(0,2))&&idx.length===2)k=idx[1];else if(idx.length===3)k=idx[1];else k=idx[0]}
  ch[k]=ch[k]+TM[t];return ch.join('').normalize('NFC')};
 const syl=(ini,fin,t)=>{let o;if(fin==='er'&&ini){const r=syl(ini,'e',t);return r&&r+'r'}
  if(ini==='y')o=Y[fin];else if(ini==='w')o=Wm[fin];
  else{if('jqx'.includes(ini||'-')&&fin[0]==='u')fin='ü'+fin.slice(1);
   let f=FIN[fin];if(fin==='i'&&/^(z|c|s|zh|ch|sh|r)$/.test(ini||''))f='ư';if(fin==='o')f=/^[bpmf]$/.test(ini||'')?'ua':'ô';
   if(f==null)return null;let i=ini?INI[ini]:'';if(i==='c'&&/^[ieêy]/.test(f))i='k';o=i+f}
  return o==null?null:tone(o,t)};
 return py=>{const d=py.normalize('NFD');let base='',tn=[];
  for(const c of d){const m={'̄':1,'́':2,'̌':3,'̀':4}[c];if(m){tn[base.length-1]=m;continue}if(c==='̈'){base=base.slice(0,-1)+'ü';continue}base+=c;tn.push(0)}
  const low=base.toLowerCase();let i=0,out=[],raw='';
  while(i<low.length){RE.lastIndex=i;const m=RE.exec(low);let r=null;
   if(m){const t=Math.max(0,...tn.slice(i,i+m[0].length));r=syl(m[1],m[2],t)}
   if(r!=null){if(raw){out.push(raw);raw=''}out.push(' '+r+' ');i+=m[0].length}
   else if(low[i]==='r'&&out.length&&!raw&&!/[a-zü]/.test(low[i+1]||'')){out[out.length-1]=out[out.length-1].trimEnd()+'r ';i++}
   else if("'’".includes(base[i])){i++}
   else{raw+=base[i];i++}}
  if(raw)out.push(raw);
  return out.join('').replace(/\s+([,.?!，。？！])/g,'$1').replace(/\s+/g,' ').trim()}
})();
/* Dòng cách đọc: tiếng Anh ghi sẵn trong dữ liệu; tiếng Trung hiện pinyin và cách đọc tự sinh */
const rdx=x=>!x?'':ZH?`<span class="py">${h(x)}</span><span class="rd">≈ ${h(VZ(x))}</span>`:`<span class="rd">≈ ${h(x)}</span>`;
const tg=t=>ZH?`<span class="hz zhc">${h(t)}</span>`:`<span class="en">${h(t)}</span>`;
const spk=(t,r,lab)=>`<button class="spk" data-say="${h(t)}"${r?` data-r="${r}"`:''}>▶ ${lab?h(lab):'Nghe'}</button>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b)say(b.dataset.say,+b.dataset.r||0)});
const wordAns=w=>ZH?`<div class="ans"><div><div class="line">${rdx(w.x)}${spk(w.t)}</div></div><div class="grid hz${w.t.length>2?' long':''}"><span>${h(w.t)}</span></div></div>`
 :`<div class="ans"><div><div class="line"><span class="w en">${h(w.t)}</span>${spk(w.t)}${rdx(w.x)}</div></div></div>`;
const fb=(ok,w)=>`<span class="${ok?'okx':'nox'}">${ok?'Đúng.':'Chưa đúng.'}</span> ${h(w.vi)} · ${tg(w.t)}${ZH?` <span class="py">${h(w.x)}</span>`:''}`;

/* ---------- So đáp án gõ ---------- */
const normEn=s=>s.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\b(to|the|a|an)\b/g,' ').replace(/\s+/g,'');
const normPy=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/v/g,'u').replace(/[^a-z]/g,'');
const lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]};
const near=(n,t)=>n===t||(t.length>=14&&lev(n,t)<=Math.floor(t.length*.12));
const okEn=(x,t)=>{const n=normEn(x);if(!n){const r=s=>s.toLowerCase().replace(/[^a-z]/g,'');return r(x)!==''&&r(x)===r(t)}let alts=t.replace(/\(.*?\)/g,'').split(/[,\/;]/).map(normEn).filter(Boolean);alts.push(normEn(t.replace(/[()]/g,'')));return alts.some(a=>near(n,a))};
const ZP=/[\s…，,。？！?!.、；;：:“”"]/g;
const okZh=(x,w)=>{const t=x.replace(ZP,'');if(!t)return false;if(t===w.t.replace(ZP,''))return true;const p=normPy(x);return p!==''&&near(p,normPy(w.x))};
const okT=(x,w)=>ZH?okZh(x,w):okEn(x,w.t);
/* Bài pinyin: phải đúng cả thanh. Gõ số (ma3) hoặc có dấu (mǎ) đều được */
const toneSig=s=>{const d=s.normalize('NFD').toLowerCase();let b='',t=[];for(const c of d){const m={'̄':1,'́':2,'̌':3,'̀':4}[c];if(m){t.push(m);continue}if(/[1-4]/.test(c)){t.push(+c);continue}if(/[a-z]/.test(c))b+=c==='v'?'u':c}return b+':'+t.join('')};
const okTone=(x,w)=>{if(x.replace(ZP,'')===w.t.replace(ZP,''))return true;return toneSig(x)===toneSig(w.x)};
const plainPy=s=>s.normalize('NFD').replace(/u\u0308/g,'ü').replace(/[\u0300-\u036f]/g,'').normalize('NFC');
const addTone=(b,t)=>{const mk=['','\u0304','\u0301','\u030c','\u0300'][t];if(!mk)return b;let i=b.search(/[ae]/);if(i<0)i=b.indexOf('ou');if(i<0){const m=[...b.matchAll(/[iouü]/g)];i=m.length?m[m.length-1].index:-1}if(i<0)return b;return (b.slice(0,i+1)+mk+b.slice(i+1)).normalize('NFC')};
const toneOf=py=>{const m=py.normalize('NFD').match(/[\u0304\u0301\u030c\u0300]/);return m?{'\u0304':1,'\u0301':2,'\u030c':3,'\u0300':4}[m[0]]:0};

/* ---------- Đầu trang ---------- */
function stats(){
 const due=W.filter(w=>srs[w.id]&&srs[w.id].d<=today()).length;
 const n=W.filter(learned).length;
 $('#stats').innerHTML=[[n+' / '+W.length,'từ đã nhớ'],[due,'thẻ cần ôn hôm nay'],[meta.last===today()||meta.last===addD(-1)?meta.streak:0,'ngày học liên tục']].map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('');
 $('#ladder').innerHTML=S.map((s,i)=>{const ws=W.filter(w=>w.st===s.n),p=ws.length?Math.round(100*ws.filter(learned).length/ws.length):0;return `<button class="step${s.n===C.goal?' goal':''}" style="height:${34+i*13}%" data-st="${s.n}" aria-label="Chặng ${s.n} ${h(s.t)}, ${p}%"><i class="fill" style="height:${p}%"></i><span class="pc">${p}%</span><span class="lab"><b>${s.n}. ${h(s.t)}</b><small>${h(s.lv)}</small></span></button>`}).join('');
 const cnt=[0,0,0,0,0,0];W.forEach(w=>{const r=srs[w.id];cnt[r?r.b:0]++});
 const mx=Math.max(...cnt,1);
 $('#bars').innerHTML=cnt.map((c,i)=>`<div><span>${i?'Hộp '+i:'Chưa học'}</span><i style="width:${Math.max(2,100*c/mx)}%;opacity:${i?.35+i*.13:.25}"></i><em>${c}</em></div>`).join('');
}
$('#ladder').addEventListener('click',e=>{const b=e.target.closest('[data-st]');if(!b)return;scope=b.dataset.st;LS.set('scope',scope);location.hash='the-tu';build();renderScope()});

/* ---------- Ôn tập thẻ ---------- */
function chips(el,opts,val,fn){el.innerHTML=opts.map(([v,t])=>`<button class="chip${v===val?' on':''}" data-v="${h(v)}">${h(t)}</button>`).join('');el.onclick=e=>{const b=e.target.closest('[data-v]');if(b)fn(b.dataset.v)}}
const scopeOpts=[...S.map(s=>[String(s.n),'Chặng '+s.n]),['all','Tất cả']];
const TNAME=ZH?'中文':'English';
function renderScope(){chips($('#scope'),scopeOpts,scope,v=>{scope=v;LS.set('scope',v);build();renderScope()});chips($('#dir'),[['vi','Tiếng Việt'],['t',TNAME]],dir,v=>{dir=v;LS.set('dir',v);renderScope();shown=false;card()});$('#unit').value=U.some(u=>u.id===scope)?scope:''}
$('#unit').innerHTML='<option value="">Chọn một bài…</option>'+S.map(s=>`<optgroup label="Chặng ${s.n}. ${h(s.t)}">${U.filter(u=>u.st===s.n).map(u=>`<option value="${u.id}">${h(u.t)} (${u.w.length} từ)</option>`).join('')}</optgroup>`).join('');
$('#unit').onchange=e=>{if(!e.target.value)return;scope=e.target.value;LS.set('scope',scope);build();renderScope()};
function build(){
 const ws=W.filter(w=>inScope(w,scope));
 const due=ws.filter(w=>srs[w.id]&&srs[w.id].d<=today());
 const fresh=ws.filter(w=>!srs[w.id]).slice(0,10);
 queue=[...due,...fresh];sess={seen:0};cur=queue.shift()||null;shown=false;card();
}
function card(){
 const c=$('#card');
 if(!cur){const nx=W.filter(w=>inScope(w,scope)&&srs[w.id]).map(w=>srs[w.id].d).sort()[0];
  c.innerHTML=`<div class="meta"><span>Xong phần hôm nay</span></div><div class="q">Hết thẻ trong phạm vi này.</div><p class="mut">Bạn đã ôn ${sess.seen} thẻ.${nx?' Lần ôn tiếp theo: '+nx.split('-').reverse().join('/')+'.':''} Chọn chặng khác hoặc làm bài kiểm tra nhanh.</p><button class="big" id="more">Học thêm 10 từ mới</button>`;
  $('#more').onclick=()=>{const f=W.filter(w=>inScope(w,scope)&&!srs[w.id]).slice(0,10);if(!f.length){$('#more').textContent='Đã học hết từ mới trong phạm vi này';return}queue=f;cur=queue.shift();card()};return}
 const r=srs[cur.id],u=unitOf(cur.u);
 let s=`<div class="meta"><span>${h(u.t)} · ${r?'Hộp '+r.b:'Từ mới'}</span><span>Còn ${queue.length+1} thẻ</span></div>`;
 s+=dir==='t'?`<div class="q${ZH?' hzq hz zhc':' en'}">${h(cur.t)}</div><div class="row">${spk(cur.t)}</div>`:`<div class="q">${h(cur.vi)}</div>`;
 if(!shown)s+=`<p class="mut">Nói thầm đáp án bằng ${dir==='vi'?(ZH?'tiếng Trung':'tiếng Anh'):'tiếng Việt'}, rồi lật thẻ.</p><button class="big" id="flip">Lật thẻ (phím cách)</button>`;
 else s+=(dir==='t'?`<div class="ans"><div><div class="line"><span class="w">${h(cur.vi)}</span></div>${ZH?`<div class="line">${rdx(cur.x)}</div>`:`<div class="line">${rdx(cur.x)}</div>`}</div></div>`:wordAns(cur))+`<div class="grade"><button class="g0" data-g="0">Quên (1)</button><button data-g="1">Nhớ (2)</button><button class="g2" data-g="2">Dễ (3)</button></div>`;
 c.innerHTML=s;
 const f=$('#flip');if(f)f.onclick=flip;
 c.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>grade(+b.dataset.g));
}
function flip(){shown=true;card();if(dir==='vi')say(cur.t)}
function grade(g){
 const r=srs[cur.id]||{b:0};
 if(g===0){r.b=1;r.d=today();queue.push(cur)}else{r.b=Math.min(5,(r.b||0)+g);r.d=addD(IV[r.b])}
 srs[cur.id]=r;tick();sess.seen++;save();stats();
 cur=queue.shift()||null;shown=false;card();
}
document.addEventListener('keydown',e=>{if(!$('#v-the-tu').classList.contains('on')||!cur||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(e.key===' '&&!shown){e.preventDefault();flip()}else if(shown&&['1','2','3'].includes(e.key)){grade(+e.key-1)}});

/* ---------- Kiểm tra nhanh ---------- */
let qz=null;
const QT=ZH?[['vi','t','Chọn chữ Hán đúng'],['t','vi','Chữ Hán này nghĩa là gì?'],['nghe','t','Nghe và chọn chữ Hán'],['nghe','vi','Nghe và chọn nghĩa']]
 :[['vi','t','Chọn từ tiếng Anh'],['t','vi','Từ này nghĩa là gì?'],['nghe','vi','Nghe và chọn nghĩa'],['vi','t','Chọn từ tiếng Anh']];
$('#qnote').textContent=ZH?'10 câu trộn bốn kiểu: Việt → chữ Hán, chữ Hán → nghĩa, nghe → chữ Hán, nghe → nghĩa. Câu sai đưa thẻ về hộp 1 để ôn lại.':'10 câu trộn ba kiểu: Việt → Anh, Anh → Việt, nghe → nghĩa. Câu sai đưa thẻ về hộp 1 để ôn lại.';
function newQuiz(){
 const pool=W.filter(w=>inScope(w,qscope));
 const pick=shuf(pool).slice(0,10);
 qz={i:0,ok:0,items:pick.map((w,k)=>{const others=shuf(pool.filter(o=>o!==w&&o.vi!==w.vi&&o.t!==w.t)).slice(0,3);return{w,t:k%4,opts:shuf([w,...others])}}),miss:[],ans:null};
 quiz();
}
const showQ=(w,k)=>k==='t'?tg(w.t):h(w.vi);
function quiz(){
 const c=$('#quiz');
 if(!qz.items.length){c.innerHTML='<p class="mut">Phạm vi này chưa có từ.</p>';return}
 if(qz.i>=qz.items.length){c.innerHTML=`<div class="meta"><span>Kết quả</span></div><div class="q">${qz.ok} / ${qz.items.length} câu đúng</div><p class="mut">${qz.ok>=8?'Tốt. Chuyển sang chặng tiếp theo khi đạt 8/10 ba lần liên tiếp.':'Các từ sai đã được đưa về hộp 1 để ôn trong tab Ôn tập thẻ.'}</p>${qz.miss.length?`<div class="tbl"><table><tbody>${qz.miss.map(w=>`<tr><td>${h(w.vi)}</td><td>${tg(w.t)}${rdx(w.x)}</td></tr>`).join('')}</tbody></table></div>`:''}<button class="big" id="again">Làm 10 câu khác</button>`;$('#again').onclick=newQuiz;return}
 const it=qz.items[qz.i],[a,b,lbl]=QT[it.t];
 const prompt=a==='nghe'?`<div class="row"><button class="big" id="pl" style="margin:0">▶ Nghe</button><button id="peek">Không nghe được? Hiện chữ</button></div><div id="pk" class="q${ZH?' hzq':''}"></div>`:`<div class="q${a==='t'&&ZH?' hzq':''}">${showQ(it.w,a)}</div>${a==='t'?`<div class="row">${spk(it.w.t)}</div>`:''}`;
 c.innerHTML=`<div class="meta"><span>${lbl}</span><span>Câu ${qz.i+1} / ${qz.items.length} · đúng ${qz.ok}</span></div>${prompt}<div id="qfb" class="mut" style="min-height:1.6em"></div><div class="opts">${it.opts.map((o,k)=>`<button data-k="${k}">${showQ(o,b)}</button>`).join('')}</div>`;
 if(a==='nghe'){const play=()=>say(it.w.t);$('#pl').onclick=play;$('#peek').onclick=()=>{$('#pk').innerHTML=tg(it.w.t)};play()}
 c.querySelectorAll('[data-k]').forEach(btn=>btn.onclick=()=>{if(qz.ans!==null)return;const o=it.opts[+btn.dataset.k];qz.ans=o;const right=o===it.w;
  c.querySelectorAll('[data-k]').forEach(x=>{const ox=it.opts[+x.dataset.k];if(ox===it.w)x.classList.add('right');else if(ox===o)x.classList.add('wrong')});
  if(right)qz.ok++;else{qz.miss.push(it.w);srs[it.w.id]={b:1,d:today()};save();stats()}
  $('#qfb').innerHTML=fb(right,it.w);if(a!=='nghe')say(it.w.t);
  setTimeout(()=>{qz.i++;qz.ans=null;quiz()},right?1100:2300)});
}
function renderQScope(){chips($('#qscope'),scopeOpts,qscope,v=>{qscope=v;renderQScope();newQuiz()})}

/* ---------- Mẫu câu và luyện đọc ---------- */
const PR=.75;let px=null;
const HIDE_LABEL=ZH?'Che tiếng Trung để tự nói':'Che tiếng Anh để tự nói';
function phr(){
 chips($('#pscope'),PG.map(k=>[k,k+' ('+P[k].length+')']),pscope,v=>{pscope=v;px=null;phr()});
 const el=$('#phr');
 if(px)return readCard();
 el.className=hide?'hid':'';
 el.innerHTML=P[pscope].map(([vi,t,x],i)=>`<div class="ph" data-i="${i}"><div><div class="vi">${h(vi)}</div><div class="t1${ZH?' hz':''}">${h(t)}</div>${rdx(x)}</div><div>${spk(t,PR)}</div></div>`).join('');
}
$('#phr').addEventListener('click',e=>{const r=e.target.closest('.ph');if(r&&hide&&!e.target.closest('[data-say]'))r.classList.toggle('shown')});
$('#hide').onclick=()=>{hide=!hide;$('#hide').setAttribute('aria-pressed',hide);$('#hide').textContent=hide?'Hiện lại tất cả':HIDE_LABEL;px=null;phr()};
$('#pread').onclick=()=>{px={q:P[pscope].map(r=>r),n:P[pscope].length,ok:0,rev:false};readCard()};
function readCard(){
 const el=$('#phr');el.className='';
 if(!px.q.length){el.innerHTML=`<div class="card"><div class="meta"><span>Luyện đọc · ${h(pscope)}</span></div><div class="q">Đã đọc đúng cả ${px.n} câu.</div><p class="mut">Đọc lại nhóm này vào ngày mai để nhớ lâu hơn.</p><button class="big" id="pxq">Về danh sách câu</button></div>`;$('#pxq').onclick=()=>{px=null;phr()};return}
 const [vi,t,x]=px.q[0];
 el.innerHTML=`<div class="card"><div class="meta"><span>Luyện đọc · ${h(pscope)}</span><span>Còn ${px.q.length} / ${px.n} câu</span></div><p class="mut" style="margin:0">${h(vi)}</p><div class="q sm${ZH?' hz zhc':' en'}">${h(t)}</div><div class="line">${rdx(x)}</div><p class="mut">Nghe mẫu, rồi đọc to theo một hoặc hai lần.</p><div class="row"><button id="pxp">▶ Nghe lại</button><button id="pxs">▶ Nghe chậm</button></div><div class="grade two"><button class="g0" id="pxn">Đọc lại sau</button><button class="g2" id="pxy">Mình đọc đúng</button></div><button id="pxq" style="align-self:flex-start">Thoát luyện đọc</button></div>`;
 const play=r=>say(t,r||PR);play();
 $('#pxp').onclick=()=>play();$('#pxs').onclick=()=>play(.55);
 $('#pxn').onclick=()=>{px.q.push(px.q.shift());readCard()};
 $('#pxy').onclick=()=>{px.q.shift();readCard()};
 $('#pxq').onclick=()=>{hush();px=null;phr()};
}

/* ---------- Tab Phát âm / Pinyin ---------- */
const AMU=U.filter(u=>u.k==='am');
const capItem=s=>{const p=s.split('|');return{say:p[0],lab:p[1]||p[0]}};
const CAPS=AMU.flatMap(u=>(u.cap||[]).map(g=>g.map(capItem)));
const TONEPOOL=ZH?W.filter(w=>w.t.length===1&&/[\u3400-\u9fff]/.test(w.t)&&toneOf(w.x)&&/^[a-zü]+$/.test(plainPy(w.x).toLowerCase())).filter((w,i,a)=>a.findIndex(o=>o.t===w.t)===i):[];
let am={kind:'cap',it:null,ok:0,n:0,a:null};
function amNew(){
 const useTone=ZH&&TONEPOOL.length&&am.kind==='tone';
 if(useTone){const w=TONEPOOL[Math.floor(Math.random()*TONEPOOL.length)],b=plainPy(w.x).toLowerCase(),tt=toneOf(w.x);am.it={say:w.t,opts:[1,2,3,4].map(t=>({lab:addTone(b,t)})),ans:tt-1,w}}
 else if(CAPS.length){const g=CAPS[Math.floor(Math.random()*CAPS.length)],ans=Math.floor(Math.random()*g.length);am.it={say:g[ans].say,opts:g,ans}}
 else am.it=null;
 am.a=null;
}
function amQuiz(){
 const box=$('#amq');if(!box)return;
 if(!am.it){box.innerHTML='<p class="note">Chưa có dữ liệu luyện nghe.</p>';return}
 const it=am.it;
 box.innerHTML=`${ZH&&TONEPOOL.length?`<div class="row">${[['cap','Nghe phân biệt âm'],['tone','Nghe chọn thanh']].map(([k,t])=>`<button class="chip${am.kind===k?' on':''}" data-kind="${k}">${t}</button>`).join('')}</div>`:''}<div class="row"><button class="big" id="amp" style="margin:0">▶ Nghe</button><span class="note">Đúng ${am.ok} / ${am.n}</span></div><div id="amfb" class="mut" style="min-height:1.6em"></div><div class="opts">${it.opts.map((o,k)=>`<button data-ak="${k}"${ZH?' class="py"':''}>${h(o.lab)}</button>`).join('')}</div>`;
 const play=()=>say(it.say,.75);$('#amp').onclick=play;play();
 box.querySelectorAll('[data-kind]').forEach(b=>b.onclick=()=>{am.kind=b.dataset.kind;amNew();amQuiz()});
 box.querySelectorAll('[data-ak]').forEach(b=>b.onclick=()=>{if(am.a!=null)return;am.a=+b.dataset.ak;const ok=am.a===it.ans;am.n++;if(ok)am.ok++;
  box.querySelectorAll('[data-ak]').forEach(x=>{const k=+x.dataset.ak;if(k===it.ans)x.classList.add('right');else if(k===am.a)x.classList.add('wrong')});
  $('#amfb').innerHTML=`<span class="${ok?'okx':'nox'}">${ok?'Đúng.':'Chưa đúng.'}</span> Máy đọc: <b${ZH?' class="hz zhc"':''}>${h(it.say)}</b> (${h(it.opts[it.ans].lab)})${it.w?' · '+h(it.w.vi):''}`;
  setTimeout(()=>{amNew();amQuiz()},ok?1300:2600)});
}
function amView(){
 let s='';
 s+=`<div class="study" style="margin-top:0"><div class="card" style="min-height:0"><h2 style="margin:0">Luyện nghe</h2><p class="note" style="margin:0">${ZH?'Máy đọc một chữ, bạn chọn pinyin đã nghe. Chế độ "Nghe chọn thanh" lấy chữ trong các bài đã có.':'Máy đọc một từ, bạn chọn từ đã nghe. Các từ trong một nhóm chỉ khác nhau ở một âm.'}</p><div id="amq" class="ammini"></div></div><aside class="side"><div class="box"><h3>Cách dùng</h3><p class="note">${ZH?'Bấm vào ô bất kỳ trong bảng để nghe chữ đại diện của âm đó. Mỗi âm phát qua một chữ Hán vì giọng máy đọc chữ Hán chuẩn hơn đọc pinyin.':'Bấm vào từ ví dụ để nghe. Giọng máy không đọc được âm đứng riêng, nên mỗi âm được nghe qua từ ví dụ.'}</p></div></aside></div>`;
 if(ZH){
  s+=`<h2 style="margin-top:28px">Bốn thanh</h2><div class="pygrid">${[['妈','mā','Thanh 1: cao, bằng'],['麻','má','Thanh 2: lên giọng'],['马','mǎ','Thanh 3: xuống rồi lên'],['骂','mà','Thanh 4: xuống mạnh'],['吗','ma','Thanh nhẹ: ngắn, nhẹ']].map(([c,p,n])=>`<button data-say="${c}" title="${h(n)}"><b class="hz">${c}</b><small>${p}</small><small>${h(n.split(':')[0])}</small></button>`).join('')}</div>`;
  if(PY)[['ini','Thanh mẫu (phụ âm đầu)'],['fin','Vận mẫu (phần vần)']].forEach(([k,t])=>{s+=`<h2>${t}</h2><div class="pygrid">${(PY[k]||[]).map(([a,c,p,n])=>`<button data-say="${h(c)}" data-pyn="${h(a+': '+n+' Chữ mẫu: '+c+' '+p)}"><b>${h(a)}</b><small class="hz">${h(c)} ${h(p)}</small></button>`).join('')}</div>`});
  s+=`<p class="note" id="pyn" style="min-height:1.6em"></p>`;
 }
 s+=AMU.map(u=>`<h2 style="margin-top:28px">${h(u.t)}</h2>${u.d?`<p class="mut">${h(u.d)}</p>`:''}<div class="tbl"><table><thead><tr><th>Âm</th><th>Cách đọc</th><th>Ví dụ</th></tr></thead><tbody>${u.am.map(a=>`<tr><td><b class="${ZH?'zhc':'en'}" style="font-size:18px">${h(a[0])}</b><br><span class="note">${h(a[1])}</span></td><td>${h(a[2])}</td><td><div class="row">${W.filter(w=>w.u===u.id&&w.k===a[0]).map(w=>`<button class="spk" data-say="${h(w.t)}" title="${h(w.vi)}">${ZH?`<span class="hz">${h(w.t)}</span>&nbsp;${h(w.x)}`:h(w.t)}</button>`).join('')}</div></td></tr>`).join('')}</tbody></table></div>`).join('');
 if(!AMU.length)s+='<p class="mut">Các bài phát âm đang được soạn.</p>';
 $('#amv').innerHTML=s;
 if(!am.it)amNew();amQuiz();
}
$('#amv').addEventListener('click',e=>{const b=e.target.closest('[data-pyn]');if(b&&$('#pyn'))$('#pyn').textContent=b.dataset.pyn});

/* ---------- Lộ trình ---------- */
function stages(){
 $('#stages').innerHTML=S.map(s=>{const ws=W.filter(w=>w.st===s.n),n=ws.filter(learned).length,p=ws.length?Math.round(100*n/ws.length):0;const us=U.filter(u=>u.st===s.n).map(u=>h(u.t)).join(' · ');
 const ck=s.g.map((g,i)=>{const id=`g${s.n}-${i}`;return `<label class="ck"><input type="checkbox" id="${id}" ${gram[id]?'checked':''}><span>${h(g)}</span></label>`}).join('');
 return `<div class="stage"><h3>Chặng ${s.n}. ${h(s.t)}</h3><p><span class="tag">${h(s.lv)}</span><span class="note">${h(s.wk)}</span></p><p>${h(s.goal)}</p><div class="meter"><i style="width:${p}%"></i></div><p class="note">${n} / ${ws.length} từ đã nhớ · ${U.filter(u=>u.st===s.n).length} bài</p><b>Ngữ pháp</b>${ck}<p class="units">Bài: ${us}</p></div>`}).join('');
}
$('#stages').addEventListener('change',e=>{if(e.target.id){gram[e.target.id]=e.target.checked;LS.set('gram',gram)}});

/* ---------- Toàn bộ từ ---------- */
function dict(){
 const strip=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').toLowerCase();
 const qs=strip($('#q').value.trim());
 const rows=W.filter(w=>!qs||[w.vi,w.t,w.x].some(x=>strip(x).includes(qs)));
 $('#dcount').textContent=rows.length+' / '+W.length+' từ';
 $('#dict').innerHTML=rows.slice(0,600).map(w=>`<tr><td>${h(w.vi)}</td><td>${tg(w.t)}${ZH?'':rdx(w.x)}</td>${ZH?`<td>${rdx(w.x)}</td>`:''}<td>${h(unitOf(w.u).t)}</td><td>${srs[w.id]?srs[w.id].b:'–'}</td></tr>`).join('')+(rows.length>600?`<tr><td colspan="5" class="note">Còn ${rows.length-600} từ, gõ thêm để lọc.</td></tr>`:'');
}
$('#q').addEventListener('input',dict);

/* ---------- Bài học: nghe → nói → viết → kiểm tra ---------- */
const les=LS.get('les',{});
const lp=id=>les[id]||{s:0,sc:0};
const saveL=(id,p)=>{les[id]=p;LS.set('les',les)};
const STEPN={tu:['Nghe','Nói','Viết','Kiểm tra'],am:['Nghe','Nói','Viết','Kiểm tra'],doc:['Nghe','Đọc to','Viết','Kiểm tra']};
const TIPS={
 tu:ZH?['Nghe mẫu từng từ: nhìn chữ Hán, pinyin và cách đọc, nghe rồi nhẩm theo. Sau đó nghe và chọn nghĩa, đúng từ 70% là qua bước.','Nhìn nghĩa tiếng Việt, nói to tiếng Trung trước khi nghe đáp án. Nghe xong nhắc lại hai lần, chú ý thanh điệu, rồi tự chấm; từ chưa đúng quay lại cuối lượt.','Gõ pinyin (không cần dấu thanh, ü gõ v hoặc u) hoặc chữ Hán. Từ viết sai quay lại đến khi đúng hết.','10 câu trộn nghe, chọn và gõ. Đúng từ 80% là xong bài. Từ đúng vào hộp 2, từ sai về hộp 1 để ôn ở tab Ôn tập thẻ.']
  :['Nghe mẫu từng từ: nhìn chữ và cách đọc gần đúng, nghe rồi nhẩm theo. Sau đó nghe và chọn nghĩa, đúng từ 70% là qua bước.','Nhìn nghĩa tiếng Việt, nói to tiếng Anh trước khi nghe đáp án. Nghe xong nhắc lại hai lần rồi tự chấm; từ chưa đúng quay lại cuối lượt.','Nhìn nghĩa, gõ từ tiếng Anh. Từ viết sai quay lại đến khi đúng hết.','10 câu trộn nghe, chọn và gõ. Đúng từ 80% là xong bài. Từ đúng vào hộp 2, từ sai về hộp 1 để ôn ở tab Ôn tập thẻ.'],
 am:['Đọc cách phát âm từng âm, nghe các từ ví dụ và nhẩm theo. Sau đó nghe rồi chọn đúng cái vừa nghe, đúng từ 70% là qua bước.','Nhìn nghĩa và âm cần luyện, đọc to trước khi nghe mẫu, rồi tự chấm. Từ chưa đúng quay lại cuối lượt.',ZH?'Nghe một chữ rồi gõ pinyin kèm số thanh, ví dụ ma3 (gõ có dấu như mǎ cũng được). Phải đúng cả thanh.':'Nghe một từ rồi gõ lại đúng chính tả. Từ sai quay lại đến khi đúng hết.','10 câu trộn nghe phân biệt và nghe gõ. Đúng từ 80% là xong bài.'],
 doc:['Nghe cả đoạn, bật bản dịch khi cần. Sau đó nghe từng câu và chọn nghĩa, đúng từ 70% là qua bước.','Đọc to từng câu theo mẫu rồi tự chấm; câu chưa ổn quay lại cuối lượt. Cuối bước đọc liền cả đoạn.','Điền từ mới vào chỗ trống trong câu của đoạn văn. Từ sai quay lại đến khi đúng hết.','Câu hỏi hiểu bài và câu về từ mới. Đúng từ 80% là xong bài; từ mới vào lịch ôn.']};
let L=null;
const KINDN={tu:'từ',am:'từ ví dụ',doc:'câu'};
const usize=u=>u.k==='doc'?u.s.length+' câu · '+u.w.length+' từ mới':u.w.length+' '+KINDN[u.k];
const kname=u=>u.k==='am'?'Phát âm · ':u.k==='doc'?'Bài đọc · ':'';
function lhome(){
 L=null;hush();$('#lesson').hidden=true;$('#lhome').hidden=false;
 const nx=U.find(u=>lp(u.id).s<4),doneN=U.filter(u=>lp(u.id).s>=4).length;
 let s=`<div class="next">${nx?`<div><p class="note">Bài tiếp theo · Chặng ${nx.st}</p><h2>${h(nx.t)}</h2><p class="mut" style="margin:0">${kname(nx)}${usize(nx)} · đang ở bước ${Math.min(lp(nx.id).s,3)+1}: ${STEPN[nx.k][Math.min(lp(nx.id).s,3)]}</p></div><button class="big go" data-u="${nx.id}">Học tiếp</button>`:'<h2>Bạn đã hoàn thành tất cả các bài.</h2>'}</div><p class="note">Đã xong ${doneN} / ${U.length} bài. Mỗi bài đi đúng thứ tự nghe, nói, viết, kiểm tra; bước sau chỉ mở khi xong bước trước.</p>`;
 s+=S.map(st=>`<h3 style="margin-top:24px">Chặng ${st.n}. ${h(st.t)} <span class="note">${h(st.lv)}</span></h3><div class="ulist">${U.filter(u=>u.st===st.n).map(u=>{const p=lp(u.id);return `<button class="unit${p.s>=4?' ok':''}" data-u="${u.id}"><span><b>${h(u.t)}</b><small>${kname(u)}${usize(u)}${p.sc?' · kiểm tra '+p.sc+'%':''}</small></span><span class="dots" aria-label="Đã xong ${p.s} trên 4 bước">${[0,1,2,3].map(i=>`<i class="${p.s>i?'on':''}"></i>`).join('')}</span></button>`}).join('')||'<p class="note">Đang soạn.</p>'}</div>`).join('');
 $('#lhome').innerHTML=s;
}
$('#lhome').addEventListener('click',e=>{const b=e.target.closest('[data-u]');if(b)openL(b.dataset.u)});
const FN={};
function openL(id,step){
 const p=lp(id);if(step==null)step=Math.min(p.s,3);if(step>p.s)return;
 hush();$('#lhome').hidden=true;$('#lesson').hidden=false;
 const u=unitOf(id);
 L={u,k:u.k,ws:W.filter(w=>w.u===id),step,ss:u.k==='doc'?u.s.map(sen):null};
 FN[u.k][step]();
 $('#tabs').scrollIntoView({block:'start'});
}
function lrender(body){
 const p=lp(L.u.id),SN=STEPN[L.k];
 $('#lesson').innerHTML=`<div class="lh"><button id="back">← Danh sách bài</button><div><p class="note" style="margin:0">Chặng ${L.u.st} · ${kname(L.u)}${usize(L.u)}</p><h2 style="margin:0">${h(L.u.t)}</h2></div></div><ol class="stepper">${SN.map((s,i)=>`<li><button data-step="${i}" class="${i===L.step?'cur':''}${p.s>i?' did':''}" ${i>p.s?'disabled':''}><b>${p.s>i?'✓':i+1}</b>${s}</button></li>`).join('')}</ol><div class="study"><div class="card">${body}</div><aside class="side"><div class="box"><h3>Bước ${L.step+1}: ${SN[L.step]}</h3><p class="note">${TIPS[L.k][L.step]}</p></div>${L.u.d?`<div class="box"><p class="note" style="margin:0">${h(L.u.d)}</p></div>`:''}</aside></div>`;
 $('#back').onclick=lhome;
 document.querySelectorAll('#lesson [data-step]').forEach(b=>b.onclick=()=>openL(L.u.id,+b.dataset.step));
}
function finishStep(i){const p=lp(L.u.id);p.s=Math.max(p.s,i+1);saveL(L.u.id,p)}
function doneCard(title,msg,btn,fn){lrender(`<div class="meta"><span>Bước ${L.step+1} · ${STEPN[L.k][L.step]}</span></div><div class="q">${title}</div><p class="mut">${msg}</p><button class="big" id="nx">${btn}</button>`);$('#nx').onclick=fn}
const optsOf=(w,pool)=>{let o=shuf(pool.filter(x=>x!==w&&x.vi!==w.vi&&x.t!==w.t)).slice(0,3);if(o.length<3)o=o.concat(shuf(W.filter(x=>x.st===w.st&&x!==w&&x.vi!==w.vi&&!o.includes(x))).slice(0,3-o.length));return shuf([w,...o])};
const mkOpts=w=>optsOf(w,L.ws);
/* chọn đáp án; it.opts, it.ans (chỉ số) hoặc it.w (đối tượng đúng) */
function mc(it,next,msg){
 document.querySelectorAll('#lesson [data-k]').forEach(b=>b.onclick=()=>{
  if(it.a!=null)return;const k=+b.dataset.k;it.a=k;const right=it.ans!=null?k===it.ans:it.opts[k]===it.w;
  document.querySelectorAll('#lesson [data-k]').forEach(x=>{const kx=+x.dataset.k,isR=it.ans!=null?kx===it.ans:it.opts[kx]===it.w;if(isR)x.classList.add('right');else if(kx===k)x.classList.add('wrong')});
  $('#qfb').innerHTML=msg(right);setTimeout(()=>next(right),right?1100:(it.long?3800:2400))});
}
const optBtns=(opts,lab,cls)=>`<div class="opts${cls?' '+cls:''}">${opts.map((o,k)=>`<button data-k="${k}">${lab(o)}</button>`).join('')}</div>`;
const listenHead=(lb,i,n,ok,showT)=>`<div class="meta"><span>${lb}</span><span>Câu ${i+1} / ${n} · đúng ${ok}</span></div><div class="row"><button class="big" id="pl" style="margin:0">▶ Nghe</button><button id="peek">Không nghe được? Hiện chữ</button></div><div id="pk" class="q${showT&&ZH?' hzq hz zhc':' sm'}"></div><div id="qfb" class="mut" style="min-height:1.6em"></div>`;

/* --- Bài từ vựng --- */
function tuNghe(){L.ph='mau';L.i=0;tuNgheR(true)}
function tuNgheR(auto){
 if(L.ph==='mau'){
  const w=L.ws[L.i],last=L.i===L.ws.length-1;
  lrender(`<div class="meta"><span>Bước 1 · Nghe mẫu</span><span>${L.i+1} / ${L.ws.length}</span></div><div class="q">${h(w.vi)}</div>${wordAns(w)}<div class="row" style="margin-top:auto"><button id="rep">▶ Nghe lại</button><button class="big" id="nx" style="margin:0;flex:1">${last?'Sang phần nghe và chọn':'Từ tiếp theo'}</button></div>`);
  $('#rep').onclick=()=>say(w.t);
  $('#nx').onclick=()=>{L.i++;if(L.i>=L.ws.length){L.ph='chon';L.i=0;L.ok=0;L.q=shuf(L.ws).slice(0,Math.min(10,L.ws.length)).map(x=>({w:x,opts:mkOpts(x)}))}tuNgheR(true)};
  if(auto)say(w.t);return}
 if(L.i>=L.q.length){
  const pass=L.ok>=Math.ceil(L.q.length*.7);if(pass)finishStep(0);
  return doneCard(`${L.ok} / ${L.q.length} câu nghe đúng`,pass?'Qua bước nghe. Giờ đến lượt bạn nói.':'Chưa đạt 70%. Nghe lại mẫu một lượt rồi làm lại.',pass?'Sang bước 2: Nói':'Nghe lại từ đầu',()=>pass?openL(L.u.id,1):tuNghe())}
 const it=L.q[L.i],play=()=>say(it.w.t);
 lrender(listenHead('Bước 1 · Nghe và chọn nghĩa',L.i,L.q.length,L.ok,true)+optBtns(it.opts,o=>h(o.vi)));
 $('#pl').onclick=play;$('#peek').onclick=()=>{$('#pk').innerHTML=tg(it.w.t)};
 if(auto)play();
 mc(it,ok=>{if(ok)L.ok++;L.i++;tuNgheR(true)},ok=>fb(ok,it.w));
}
function tuNoi(){L.q=shuf(L.ws);L.rev=false;tuNoiR()}
function tuNoiR(){
 if(!L.q.length){finishStep(1);return doneCard(L.k==='am'?'Đã đọc hết các từ':'Đã nói hết các từ','Bạn đã nói đúng tất cả các từ của bài. Tiếp theo là viết.','Sang bước 3: Viết',()=>openL(L.u.id,2))}
 const w=L.q[0];
 lrender(`<div class="meta"><span>Bước 2 · Nói</span><span>Còn ${L.q.length} từ</span></div>${w.k?`<p class="note" style="margin:0">Luyện âm: <b class="${ZH?'zhc':'en'}">${h(w.k)}</b></p>`:''}<div class="q">${h(w.vi)}</div>${L.rev?`${wordAns(w)}<p class="mut">Nhắc lại theo hai lần. Bạn đã nói đúng chưa?</p><div class="grade two"><button class="g0" id="no">Chưa đúng, nói lại sau</button><button class="g2" id="yes">Mình nói đúng</button></div>`:`<p class="mut">Nói to bằng ${ZH?'tiếng Trung':'tiếng Anh'}${L.k==='am'?(ZH?', chú ý thanh điệu':', chú ý âm đang luyện'):''}.</p><button class="big" id="show">Nghe đáp án</button>`}`);
 if(L.rev){$('#no').onclick=()=>{L.q.push(L.q.shift());L.rev=false;tuNoiR()};$('#yes').onclick=()=>{L.q.shift();L.rev=false;tuNoiR()}}
 else $('#show').onclick=()=>{L.rev=true;tuNoiR();say(w.t)};
}
function tuViet(){L.q=shuf(L.ws);L.chk=null;tuVietR()}
function tuVietR(){
 if(!L.q.length){finishStep(2);return doneCard('Đã viết đúng hết','Bạn đã viết đúng mọi từ. Giờ làm bài kiểm tra.','Sang bước 4: Kiểm tra',()=>openL(L.u.id,3))}
 const w=L.q[0];
 lrender(`<div class="meta"><span>Bước 3 · Viết</span><span>Còn ${L.q.length} từ</span></div><div class="q">${h(w.vi)}</div><form class="vf" id="vf" autocomplete="off"><label for="wi">${ZH?'Pinyin (không cần dấu) hoặc chữ Hán':'Tiếng Anh'}</label><input id="wi" autocapitalize="off" spellcheck="false"><div id="vr" class="mut" style="min-height:1.6em"></div><button class="big" id="vb">Kiểm tra (Enter)</button></form>`);
 typeStep(w,x=>okT(x,w));
}
/* ô gõ dùng chung cho bước Viết: đúng thì đi tiếp, sai thì từ quay lại cuối lượt */
function typeStep(w,check,after,again){
 $('#wi').focus();
 $('#vf').onsubmit=e=>{e.preventDefault();
  if(!L.chk){const a=check($('#wi').value);L.chk=[a];$('#wi').readOnly=true;
   $('#vr').innerHTML=`<div><span class="${a?'okx':'nox'}">${a?'✓':'✗'}</span> ${tg(w.t)}${ZH?` <span class="py">${h(w.x)}</span>`:''}</div>${a?'':'<div>Từ này sẽ quay lại cuối lượt.</div>'}`;
   $('#vb').textContent='Tiếp theo (Enter)';$('#vb').focus();(after||(()=>say(w.t)))()}
  else{const x=L.q.shift();if(!L.chk[0])L.q.push(x);L.chk=null;(again||tuVietR)()}};
}
const TT=ZH?[['nghe','Nghe và chọn nghĩa'],['go','Viết pinyin hoặc chữ Hán'],['chon','Chọn chữ Hán đúng'],['nghia','Chữ Hán này nghĩa là gì?'],['nghechu','Nghe và chọn chữ Hán']]
 :[['nghe','Nghe và chọn nghĩa'],['go','Viết từ tiếng Anh'],['chon','Chọn từ tiếng Anh'],['nghia','Từ này nghĩa là gì?'],['chep','Nghe và gõ lại']];
const wordItem=(w,k)=>({t:TT[k%5][0],lb:TT[k%5][1],w,opts:mkOpts(w)});
function tuTest(){L.q=shuf(L.ws).slice(0,Math.min(10,L.ws.length)).map(wordItem);startTest()}
function startTest(){L.i=0;L.ok=0;L.miss=[];L.hit=[];L.miss2=[];testR()}
function testR(){
 if(L.i>=L.q.length)return testDone();
 const it=L.q[L.i],w=it.w,head=`<div class="meta"><span>Bước 4 · ${it.lb}</span><span>Câu ${L.i+1} / ${L.q.length} · đúng ${L.ok}</span></div>`;
 const rec=ok=>{if(ok){L.ok++;if(w)L.hit.push(w)}else{if(w)L.miss.push(w);if(it.q)L.miss2.push(it.q)}L.i++;testR()};
 if(it.t==='hieu'){const q=it.q;it.ans=q[2];it.long=true;
  lrender(head+`<div class="q sm">${h(q[0])}</div><div id="qfb" class="mut" style="min-height:1.6em"></div>`+optBtns(q[1],o=>h(o),'long'));
  return mc(it,rec,ok=>`<span class="${ok?'okx':'nox'}">${ok?'Đúng.':'Chưa đúng.'}</span> <span class="expl">${h(q[3])}</span>`)}
 if(it.t==='cap'){lrender(head+`<div class="row"><button class="big" id="pl" style="margin:0">▶ Nghe</button></div><div id="qfb" class="mut" style="min-height:1.6em"></div>`+optBtns(it.opts,o=>`<span${ZH?' class="py"':''}>${h(o.lab)}</span>`));
  const play=()=>say(it.opts[it.ans].say,.75);$('#pl').onclick=play;play();
  return mc(it,rec,ok=>`<span class="${ok?'okx':'nox'}">${ok?'Đúng.':'Chưa đúng.'}</span> Máy đọc: ${h(it.opts[it.ans].lab)}`)}
 const listen=['nghe','chep','nghechu','tone'].includes(it.t),typed=['go','chep','tone'].includes(it.t);
 const prompt=listen?`<div class="row"><button class="big" id="pl" style="margin:0">▶ Nghe</button>${it.t==='tone'?'':'<button id="peek">Không nghe được? Hiện chữ</button>'}</div><div id="pk" class="q${ZH?' hzq':''}"></div>${it.t==='tone'||it.t==='chep'?`<p class="note">Gợi ý nghĩa: ${h(w.vi)}</p>`:''}`:it.t==='nghia'?`<div class="q${ZH?' hzq':''}">${tg(w.t)}</div>`:`<div class="q">${h(w.vi)}</div>`;
 const lab=it.t==='go'?(ZH?'Pinyin (không cần dấu) hoặc chữ Hán':'Tiếng Anh'):it.t==='tone'?'Pinyin kèm thanh (ví dụ ma3 hoặc mǎ)':'Gõ lại từ vừa nghe';
 const opts=typed?`<form class="vf" id="tf" autocomplete="off"><label for="ta">${lab}</label><input id="ta" autocapitalize="off" spellcheck="false"><button class="big" id="tb">Trả lời (Enter)</button></form>`:optBtns(it.opts,o=>['chon','nghechu'].includes(it.t)?tg(o.t):h(o.vi));
 lrender(head+prompt+`<div id="qfb" class="mut" style="min-height:1.6em"></div>`+opts);
 if(listen){const play=()=>say(w.t,it.t==='tone'?.75:0);$('#pl').onclick=play;if($('#peek'))$('#peek').onclick=()=>{$('#pk').innerHTML=tg(w.t)};play()}
 if(typed){$('#ta').focus();$('#tf').onsubmit=e=>{e.preventDefault();if(it.a!=null)return;const v=$('#ta').value,ok=it.t==='tone'?okTone(v,w):it.t==='chep'?okEn(v,w.t):okT(v,w);it.a=1;$('#ta').readOnly=true;$('#qfb').innerHTML=fb(ok,w);if(!listen)say(w.t);setTimeout(()=>rec(ok),ok?1100:2600)}}
 else mc(it,rec,ok=>{if(!listen)say(w.t);return fb(ok,w)});
}
function testDone(){
 const n=L.q.length,pct=Math.round(100*L.ok/n),pass=pct>=80,id=L.u.id,p=lp(id);
 L.hit.forEach(w=>{const r=srs[w.id]||{b:0};if(r.b<2){r.b=2;r.d=addD(IV[2])}srs[w.id]=r});
 L.miss.forEach(w=>{srs[w.id]={b:1,d:today()}});
 if(L.k==='doc'&&pass)L.ws.forEach(w=>{if(!srs[w.id])srs[w.id]={b:2,d:addD(IV[2])}});
 tick();save();stats();
 p.sc=Math.max(p.sc||0,pct);if(pass)p.s=4;saveL(id,p);
 const nx=U.find(u=>lp(u.id).s<4);
 const missT=L.miss.length?`<div class="tbl"><table><tbody>${L.miss.map(w=>`<tr><td>${h(w.vi)}</td><td>${tg(w.t)}${rdx(w.x)}</td></tr>`).join('')}</tbody></table></div>`:'';
 const missQ=L.miss2.length?`<div class="expl">${L.miss2.map(q=>`<p><b>${h(q[0])}</b><br>Đáp án: ${h(q[1][q[2]])}. ${h(q[3])}</p>`).join('')}</div>`:'';
 lrender(`<div class="meta"><span>Bước 4 · Kết quả kiểm tra</span></div><div class="q">${L.ok} / ${n} câu đúng (${pct}%)</div><p class="mut">${pass?'Đạt. Bài này đã xong, các từ đã vào lịch ôn tập.':'Chưa đạt 80%. Xem lại các câu sai rồi kiểm tra lần nữa.'}</p>${missQ}${missT}<div class="row" style="margin-top:auto">${pass&&nx?`<button class="big" id="nb" style="margin:0;flex:1">Bài tiếp theo: ${h(nx.t)}</button>`:''}${pass?'':`<button class="big" id="rv" style="margin:0;flex:1">Quay lại bước Viết</button>`}<button id="rt">Làm lại kiểm tra</button><button id="hm">Danh sách bài</button></div>`);
 if($('#nb'))$('#nb').onclick=()=>openL(nx.id);
 if($('#rv'))$('#rv').onclick=()=>openL(id,2);
 $('#rt').onclick=()=>openL(id,3);$('#hm').onclick=lhome;
}

/* --- Bài phát âm / pinyin --- */
const capQ=u=>shuf(u.cap||[]).map(g=>{const opts=g.map(capItem);return{t:'cap',lb:'Nghe và chọn cái vừa nghe',opts,ans:Math.floor(Math.random()*opts.length)}});
function amNghe(){L.ph='mau';L.i=0;amNgheR(true)}
function amNgheR(auto){
 const A=L.u.am;
 if(L.ph==='mau'){
  const a=A[L.i],last=L.i===A.length-1,ex=L.ws.filter(w=>w.k===a[0]);
  lrender(`<div class="meta"><span>Bước 1 · Nghe mẫu</span><span>Âm ${L.i+1} / ${A.length}</span></div><div class="sound">${h(a[0])}</div><p style="margin:0"><b>${h(a[1])}</b></p><p class="mut">${h(a[2])}</p><div class="ex">${ex.map(w=>`<div class="line">${ZH?`<span class="hz zhc" style="font-size:26px">${h(w.t)}</span>${rdx(w.x)}`:`<span class="w en">${h(w.t)}</span>${rdx(w.x)}`}<span class="mut">${h(w.vi)}</span>${spk(w.t)}</div>`).join('')}</div><div class="row" style="margin-top:auto"><button id="rep">▶ Nghe các ví dụ</button><button class="big" id="nx" style="margin:0;flex:1">${last?'Sang phần nghe và chọn':'Âm tiếp theo'}</button></div>`);
  const play=()=>sayQ(ex.slice(0,4).map(w=>w.t),.8);$('#rep').onclick=play;
  $('#nx').onclick=()=>{L.i++;if(L.i>=A.length){L.ph='chon';L.i=0;L.ok=0;L.q=capQ(L.u).slice(0,10)}amNgheR(true)};
  if(auto)play();return}
 if(L.i>=L.q.length){
  const pass=L.ok>=Math.ceil(L.q.length*.7);if(pass)finishStep(0);
  return doneCard(`${L.ok} / ${L.q.length} câu nghe đúng`,pass?'Qua bước nghe. Giờ đến lượt bạn đọc.':'Chưa đạt 70%. Nghe lại mẫu một lượt rồi làm lại.',pass?'Sang bước 2: Nói':'Nghe lại từ đầu',()=>pass?openL(L.u.id,1):amNghe())}
 const it=L.q[L.i],play=()=>say(it.opts[it.ans].say,.75);
 lrender(`<div class="meta"><span>Bước 1 · Nghe và chọn</span><span>Câu ${L.i+1} / ${L.q.length} · đúng ${L.ok}</span></div><div class="row"><button class="big" id="pl" style="margin:0">▶ Nghe</button></div><div id="qfb" class="mut" style="min-height:1.6em"></div>`+optBtns(it.opts,o=>`<span${ZH?' class="py"':''}>${h(o.lab)}</span>`));
 $('#pl').onclick=play;if(auto)play();
 mc(it,ok=>{if(ok)L.ok++;L.i++;amNgheR(true)},ok=>`<span class="${ok?'okx':'nox'}">${ok?'Đúng.':'Chưa đúng.'}</span> Máy đọc: ${h(it.opts[it.ans].lab)}`);
}
function amViet(){L.q=shuf(L.ws);L.chk=null;amVietR()}
function amVietR(){
 if(!L.q.length){finishStep(2);return doneCard('Đã gõ đúng hết','Bạn đã nghe và gõ đúng mọi từ. Giờ làm bài kiểm tra.','Sang bước 4: Kiểm tra',()=>openL(L.u.id,3))}
 const w=L.q[0];
 lrender(`<div class="meta"><span>Bước 3 · Nghe và gõ</span><span>Còn ${L.q.length} từ</span></div><div class="row"><button class="big" id="pl" style="margin:0">▶ Nghe</button><button id="pls">▶ Nghe chậm</button></div><p class="note">Gợi ý nghĩa: ${h(w.vi)}</p><form class="vf" id="vf" autocomplete="off"><label for="wi">${ZH?'Pinyin kèm thanh (ví dụ ma3 hoặc mǎ)':'Gõ lại từ vừa nghe'}</label><input id="wi" autocapitalize="off" spellcheck="false"><div id="vr" class="mut" style="min-height:1.6em"></div><button class="big" id="vb">Kiểm tra (Enter)</button></form>`);
 const play=r=>say(w.t,r);$('#pl').onclick=()=>play();$('#pls').onclick=()=>play(.55);play();
 typeStep(w,x=>ZH?okTone(x,w):okEn(x,w.t),()=>{},amVietR);
}
function amTest(){
 const caps=capQ(L.u).slice(0,5),words=shuf(L.ws).slice(0,10-caps.length).map((w,k)=>k%2?{t:'nghe',lb:'Nghe và chọn nghĩa',w,opts:mkOpts(w)}:{t:ZH?'tone':'chep',lb:ZH?'Nghe và gõ pinyin có thanh':'Nghe và gõ lại',w});
 L.q=shuf([...caps,...words]);startTest();
}

/* --- Bài đọc --- */
let pv=LS.get('pview',{v:true,p:true});
const paraHTML=(ss,opt)=>`<div class="para${pv.v?'':' noV'}${pv.p?'':' noP'}">${ss.map((c,i)=>`<div class="sen"><button class="spk" data-say="${h(c.t)}" aria-label="Nghe câu ${i+1}">▶</button><div><div class="st${ZH?' hz':''}">${opt&&opt.blank!=null&&opt.blank===i?opt.html:h(c.t)}</div>${ZH?`<div class="py">${h(c.x)}</div>`:''}<div class="sv">${h(c.vi)}</div></div></div>`).join('')}</div>`;
const paraBtns=()=>`<div class="row"><button class="big" id="pall" style="margin:0">▶ Nghe cả đoạn</button><button id="pstop">■ Dừng</button><button id="tv" aria-pressed="${pv.v}">${pv.v?'Ẩn':'Hiện'} bản dịch</button>${ZH?`<button id="tp" aria-pressed="${pv.p}">${pv.p?'Ẩn':'Hiện'} pinyin</button>`:''}</div>`;
function bindPara(re){
 $('#pall').onclick=()=>sayQ(L.ss.map(c=>c.t),ZH?.75:.85);$('#pstop').onclick=hush;
 $('#tv').onclick=()=>{pv.v=!pv.v;LS.set('pview',pv);re()};
 if($('#tp'))$('#tp').onclick=()=>{pv.p=!pv.p;LS.set('pview',pv);re()};
}
function docNghe(){L.ph='doan';docNgheR(false)}
function docNgheR(auto){
 if(L.ph==='doan'){
  lrender(`<div class="meta"><span>Bước 1 · Nghe cả đoạn</span><span>${L.ss.length} câu</span></div>${paraBtns()}${paraHTML(L.ss)}<button class="big" id="nx">Sang phần nghe từng câu</button>`);
  bindPara(()=>docNgheR(false));
  $('#nx').onclick=()=>{hush();L.ph='chon';L.i=0;L.ok=0;L.q=shuf(L.ss).slice(0,Math.min(6,L.ss.length)).map(c=>({c,opts:shuf([c,...shuf(L.ss.filter(o=>o!==c)).slice(0,3)])}));docNgheR(true)};
  return}
 if(L.i>=L.q.length){
  const pass=L.ok>=Math.ceil(L.q.length*.7);if(pass)finishStep(0);
  return doneCard(`${L.ok} / ${L.q.length} câu nghe đúng`,pass?'Qua bước nghe. Giờ đến lượt bạn đọc to.':'Chưa đạt 70%. Nghe lại cả đoạn một lượt rồi làm lại.',pass?'Sang bước 2: Đọc to':'Nghe lại cả đoạn',()=>pass?openL(L.u.id,1):docNghe())}
 const it=L.q[L.i];it.w=it.c;it.long=true;const play=()=>say(it.c.t,ZH?.8:.9);
 lrender(`<div class="meta"><span>Bước 1 · Nghe câu và chọn nghĩa</span><span>Câu ${L.i+1} / ${L.q.length} · đúng ${L.ok}</span></div><div class="row"><button class="big" id="pl" style="margin:0">▶ Nghe</button><button id="peek">Không nghe được? Hiện chữ</button></div><div id="pk" class="q sm${ZH?' hz zhc':' en'}"></div><div id="qfb" class="mut" style="min-height:1.6em"></div>`+optBtns(it.opts,o=>h(o.vi),'long'));
 $('#pl').onclick=play;$('#peek').onclick=()=>{$('#pk').textContent=it.c.t};if(auto)play();
 mc(it,ok=>{if(ok)L.ok++;L.i++;docNgheR(true)},ok=>`<span class="${ok?'okx':'nox'}">${ok?'Đúng.':'Chưa đúng.'}</span> ${tg(it.c.t)}`);
}
function docNoi(){L.q=L.ss.slice();L.ph='cau';docNoiR()}
function docNoiR(){
 if(L.ph==='ca'){
  lrender(`<div class="meta"><span>Bước 2 · Đọc liền cả đoạn</span></div><p class="mut" style="margin:0">Đọc to cả đoạn một mạch. Nghe mẫu trước nếu cần, rồi tự đọc không nhìn bản dịch.</p>${paraBtns()}${paraHTML(L.ss)}<button class="big" id="done">Mình đã đọc liền cả đoạn</button>`);
  bindPara(docNoiR);
  $('#done').onclick=()=>{hush();finishStep(1);doneCard('Đã đọc xong','Bạn đã đọc to từng câu và cả đoạn. Tiếp theo là điền từ.','Sang bước 3: Viết',()=>openL(L.u.id,2))};return}
 if(!L.q.length){L.ph='ca';return docNoiR()}
 const c=L.q[0],n=L.ss.length,i=L.ss.indexOf(c);
 lrender(`<div class="meta"><span>Bước 2 · Đọc to từng câu</span><span>Câu ${i+1} / ${n} · còn ${L.q.length}</span></div><div class="q sm${ZH?' hz zhc':' en'}">${h(c.t)}</div><div class="line">${rdx(c.x)}</div><p class="mut" style="margin:0">${h(c.vi)}</p><div class="row"><button id="pl">▶ Nghe mẫu</button><button id="pls">▶ Nghe chậm</button></div><p class="mut">Nghe mẫu, rồi đọc to theo. Bạn đã đọc trôi và đúng chưa?</p><div class="grade two"><button class="g0" id="no">Đọc lại sau</button><button class="g2" id="yes">Mình đọc đúng</button></div>`);
 const play=r=>say(c.t,r||(ZH?.8:.9));play();
 $('#pl').onclick=()=>play();$('#pls').onclick=()=>play(.55);
 $('#no').onclick=()=>{L.q.push(L.q.shift());docNoiR()};$('#yes').onclick=()=>{L.q.shift();docNoiR()};
}
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const baseT=t=>t.replace(/\s*\(.*?\)/g,'').split(',')[0].trim();
function findIn(w){const b=baseT(w.t);if(!b)return null;for(let i=0;i<L.ss.length;i++){const s=L.ss[i].t,re=ZH?new RegExp(esc(b)):new RegExp('\\b'+esc(b)+'\\b','i'),m=s.match(re);if(m)return{i,s,m:m[0],at:m.index}}return null}
function docViet(){L.q=shuf(L.ws);L.chk=null;docVietR()}
function docVietR(){
 if(!L.q.length){finishStep(2);return doneCard('Đã điền đúng hết','Bạn đã viết đúng mọi từ mới của bài. Giờ làm bài kiểm tra.','Sang bước 4: Kiểm tra',()=>openL(L.u.id,3))}
 const w=L.q[0],f=findIn(w);
 const prompt=f?`<p class="note" style="margin:0">Điền từ còn thiếu vào câu:</p><div class="q sm${ZH?' hz':''}">${h(f.s.slice(0,f.at))}<span class="blank">${'\u00a0'.repeat(6)}</span>${h(f.s.slice(f.at+f.m.length))}</div><p class="mut" style="margin:0">${h(L.ss[f.i].vi)}</p><p class="note">Nghĩa của từ cần điền: <b>${h(w.vi)}</b></p>`:`<div class="q">${h(w.vi)}</div>`;
 lrender(`<div class="meta"><span>Bước 3 · Viết</span><span>Còn ${L.q.length} từ</span></div>${prompt}<form class="vf" id="vf" autocomplete="off"><label for="wi">${ZH?'Pinyin (không cần dấu) hoặc chữ Hán':'Tiếng Anh'}</label><input id="wi" autocapitalize="off" spellcheck="false"><div id="vr" class="mut" style="min-height:1.6em"></div><button class="big" id="vb">Kiểm tra (Enter)</button></form>`);
 typeStep(w,x=>okT(x,w)||(f&&!ZH&&okEn(x,f.m)),()=>say(f?f.s:w.t),docVietR);
}
function docTest(){
 const qs=(L.u.q||[]).map(q=>({t:'hieu',lb:'Hiểu bài',q}));
 const words=shuf(L.ws).slice(0,Math.max(0,10-qs.length)).map((w,k)=>{const t=k%2?'go':'nghe';return{t,lb:TT.find(x=>x[0]===t)[1],w,opts:mkOpts(w)}});
 L.q=[...qs,...shuf(words)];startTest();
}
FN.tu=[tuNghe,tuNoi,tuViet,tuTest];FN.am=[amNghe,tuNoi,amViet,amTest];FN.doc=[docNghe,docNoi,docViet,docTest];

/* ---------- Khởi động ---------- */
$('#h1').innerHTML=C.h1;$('#lede').textContent=C.lede;$('#vnote').textContent=C.voiceNote;$('#dayExtra').textContent=C.dayExtra;$('#foot').textContent=C.foot;
$('#amTab').textContent=C.amTab;$('#roadTitle').textContent=C.roadTitle;$('#roadNote').textContent=C.roadNote;$('#q').placeholder=C.search;
$('#examTitle').textContent=C.exam.title;$('#examHead').innerHTML='<tr>'+C.exam.cols.map(c=>`<th>${h(c)}</th>`).join('')+'</tr>';$('#examBody').innerHTML=C.exam.rows.map(r=>'<tr>'+r.map(c=>`<td>${h(c)}</td>`).join('')+'</tr>').join('');$('#examNote').textContent=C.exam.note||'';
$('#dhead').innerHTML=ZH?'<tr><th>Tiếng Việt</th><th>中文</th><th>Pinyin</th><th>Bài</th><th>Hộp</th></tr>':'<tr><th>Tiếng Việt</th><th>English</th><th>Bài</th><th>Hộp</th></tr>';
$('#hide').textContent=HIDE_LABEL;
const views=['bai-hoc','the-tu','luyen-tap','mau-cau','am','lo-trinh','tu-dien'];
function route(){
 const v=views.includes(location.hash.slice(1))?location.hash.slice(1):'bai-hoc';
 if(v!=='bai-hoc'||!L)hush();
 if(v==='bai-hoc'&&!L)lhome();
 views.forEach(x=>$('#v-'+x).classList.toggle('on',x===v));
 document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.v===v));
 if(v==='lo-trinh')stages();if(v==='tu-dien')dict();if(v==='luyen-tap'&&!qz)newQuiz();if(v==='am')amView();if(v==='mau-cau')phr();
}
window.addEventListener('hashchange',route);
$('#vsel').onchange=e=>{VP.name=e.target.value;LS.set('voice',VP)};
$('#vrate').oninput=e=>{VP.rate=+e.target.value;$('#vrv').textContent=Math.round(VP.rate*100)+'%';LS.set('voice',VP)};
$('#vreset').onclick=()=>{BAD=[];LS.set('badv',BAD);VP.name='';LS.set('voice',VP);loadV();probed=false;probe()};
$('#vtest').onclick=()=>say(C.voiceTest);
loadV();
stats();renderScope();renderQScope();build();route();
}
