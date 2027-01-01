/* पेज मिलान — ज़ेनो का अलग पन्ना */
(function(){
const el=(t,c,h)=>{const d=document.createElement(t);if(c)d.className=c;if(h!=null)d.innerHTML=h;return d;};
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const css=el('style',null,`#pmb{display:block;width:calc(100% - 8px);margin:8px 4px;padding:14px;font-size:21px;border-radius:16px}
#pm .big{width:calc(100% - 8px);padding:18px;font-size:21px}#pm .c{border:2px solid #ff3d9a;background:#211f2e;border-radius:16px;padding:12px 14px;margin:12px 4px;text-align:left;font-size:18px}
#pm .r{display:flex;justify-content:space-between;gap:8px;margin-top:6px}#pm .g{color:#3ddc84}#pm .x{color:#ff6b7a}#pm .y{color:#ffc42e}
#pm input,#pm select{font:inherit;font-size:18px;background:#1d1b30;color:#fff;border:2px solid #ff3d9a;border-radius:10px;padding:8px;width:auto;min-width:0}
#pm .e{display:flex;gap:6px;margin-top:8px}#pm .e select{flex:1}#pm .e input{width:96px}#pm .e button{margin:0}#pm img{width:100%;border-radius:10px;margin-top:8px}
#pmb,#pm button.big{border-color:#3ddc84!important}
#main>div>#rep,#main>div>#stop,#main>div>#mute,#bg{border-color:#8a4dff!important}
#chips button:nth-child(1),#chips button:nth-child(2),#chips button:nth-child(6){border-color:#ffc42e!important}
#chips button:nth-child(3),#chips button:nth-child(7){border-color:#00c4f0!important}
#chips button:nth-child(4),#chips button:nth-child(5){border-color:#ff3d9a!important}
#chips button:nth-child(8){border-color:#ff8a3d!important}
#t,#go{border-color:#8a4dff!important}
#out{border-color:#ff6b7a!important}
#pm button{border-color:#00c4f0}
#pm .c.s-ok{border-color:#3ddc84}#pm .c.s-no{border-color:#ff6b7a}#pm .c.s-ask{border-color:#ffc42e}
#pm input,#pm select{border-color:#00c4f0}
#pm .ask{border-color:#ffc42e!important}`);
document.head.appendChild(css);
const main=document.getElementById('main'),box=el('div');box.id='pm';box.hidden=true;main.after(box);
const b=el('button',null,'📄 पेज मिलान');b.id='pmb';document.getElementById('bg').after(b);
let D=null;
const dname=d=>d?new Date(d+'T12:00:00').toLocaleDateString('hi-IN',{day:'numeric',month:'long',weekday:'long'}):'तारीख़ साफ़ नहीं';
const mname=m=>new Date(m+'-15T12:00:00').toLocaleDateString('hi-IN',{month:'long'});
const rs=l=>l.length?l.map(v=>'₹'+v).join(', '):'—';
const msg=t=>{const m=box.querySelector('.msg');if(m)m.textContent=t;};
async function call(o){const r=await send(Object.assign({a:'zeno',p:pin},o));if(!r.ok)throw new Error(r.e||'नहीं हो पाया');return r;}
async function run(o,wait,then){msg(wait);box.querySelectorAll('button').forEach(x=>x.disabled=true);
 try{const r=await call(o);then(r);}catch(e){msg(e.message==='Failed to fetch'?'इंटरनेट जाँचिए':e.message);box.querySelectorAll('button').forEach(x=>x.disabled=false);}}
const btn=(t,c,f)=>{const x=el('button',c,t);x.onclick=f;return x;};
function head(t){box.innerHTML='';box.appendChild(el('div',null,'<div style="font-size:24px;margin:10px 0">'+t+'</div><div class="msg y"></div>'));}
function close(){box.hidden=true;main.hidden=false;}
b.onclick=()=>{main.hidden=true;box.hidden=false;head('पेज मिलान');box.appendChild(btn('⬅ वापस',null,close));run({pm:'list'},'खोल रहा हूँ…',r=>{D=r;home();});};
function home(){
 head('पेज मिलान');
 if(!D.key){const c=el('div','c','<b>Gemini चाबी डालो</b><div style="font-size:15px;color:#c9b8ff">सिर्फ़ एक बार। चाबी किसी को मत भेजना।</div>'),i=el('input');i.type='password';i.placeholder='चाबी यहाँ चिपकाओ';i.autocomplete='off';i.style.width='100%';i.style.boxSizing='border-box';i.style.marginTop='8px';c.appendChild(i);c.appendChild(btn('चाबी सेव करो','big',()=>run({pm:'key',key:i.value},'सेव कर रहा हूँ…',r=>{D=r;home();})));box.appendChild(c);}
 else{const f=el('input');f.type='file';f.accept='image/*';f.hidden=true;f.onchange=()=>f.files[0]&&shrink(f.files[0]).then(img=>run({pm:'add',img},'पन्ना पढ़ रहा हूँ… रुकिए',r=>{D=r;const d=D.days.find(d=>(d.date||'?'+d.pages[0].id)===r.added);d?day(d):home();})).catch(()=>msg('फ़ोटो नहीं खुली'));box.appendChild(f);box.appendChild(btn('📷 पेज की फ़ोटो डालो','big',()=>f.click()));}
 if(D.key)box.appendChild(btn('📚 महीने का जोड़','big',month));
 D.due.forEach(m=>box.appendChild(el('div','c y','⚠️ '+mname(m)+' की फ़ोटो 11 तारीख़ को मिट जाएँगी। देखनी हों तो अभी देख लीजिए।')));
 D.days.forEach(d=>{const s=d.res==='सील पैक'?['g','✔ सील पैक']:d.res==='नहीं मिला'?['x','✘ नहीं मिला']:['y','? पूछना है'];
  const c=el('div','c '+(s[0]==='g'?'s-ok':s[0]==='x'?'s-no':'s-ask'),'<div class="r"><b>'+dname(d.date)+'</b><span class="'+s[0]+'">'+s[1]+'</span></div><div style="font-size:15px;color:#c9b8ff">ऐप टोटल ₹'+(d.app||0)+' · पन्ने '+d.pages.length+'</div>');c.onclick=()=>day(d);box.appendChild(c);});
 if(!D.days.length)box.appendChild(el('div','c','अभी कोई पन्ना नहीं डाला।'));
 box.appendChild(btn('⬅ वापस',null,close));
}
function day(d){
 head(dname(d.date));
 const s=d.res==='सील पैक'?'<div class="c g" style="text-align:center;font-size:26px"><b>✔ सील पैक</b></div>':'';
 if(s)box.insertAdjacentHTML('beforeend',s);
 if(d.date&&d.diff.length){const c=el('div','c s-no','<b class="x">✘ फ़र्क</b>');d.diff.forEach(x=>c.appendChild(el('div','r',x.total?'<span>लंबा टोटल</span><span>पेज ₹'+x.page[0]+' · रकमों का जोड़ ₹'+x.app[0]+'</span>':'<span>'+E(hi(x.name))+'</span><span>पेज में ज़्यादा: '+rs(x.page)+'<br>ऐप में ज़्यादा: '+rs(x.app)+'</span>')));box.appendChild(c);}
 d.pages.forEach((p,n)=>box.appendChild(editor(p,n)));
 box.appendChild(btn('⬅ वापस',null,home));
}
function editor(p,n){
 const g=p.page,c=el('div','c','<b>पन्ना '+(n+1)+'</b>'),dt=el('input');dt.type='date';dt.value=g.date||'';dt.max=D.today;
 const dl=el('div','r','<span>तारीख़</span>');dl.appendChild(dt);c.appendChild(dl);
 const list=el('div');c.appendChild(list);
 function line(e){const ask=!e.amount||e.name==='?',w=el('div');if(ask)w.appendChild(el('div','y','समझ नहीं आया: '+E(e.seen||'—')));
  const r=el('div','e'),sel=el('select'),am=el('input'),x=btn('✕',null,()=>w.remove());
  ['?'].concat(D.staff).forEach(v=>{const o=el('option');o.value=v;o.textContent=v==='?'?'किसका?':hi(v);sel.appendChild(o);});sel.value=e.name;
  am.type='number';am.inputMode='numeric';am.placeholder='रकम';am.value=e.amount||'';if(ask){sel.className=am.className='ask';}
  r.append(sel,am,x);w.appendChild(r);w.get=()=>({name:sel.value,amount:Number(am.value)||null,seen:e.seen||''});list.appendChild(w);}
 g.entries.slice().sort((a,b)=>(!b.amount||b.name==='?')-(!a.amount||a.name==='?')).forEach(line);
 c.appendChild(btn('+ रकम जोड़ो',null,()=>line({name:'?',amount:null})));
 const tl=el('div','r','<span>लंबा टोटल'+(g.totalUnclear?' <span class="y">(साफ़ नहीं)</span>':'')+'</span>'),tot=el('input');tot.type='number';tot.style.width='120px';tot.value=g.total||'';if(g.totalUnclear)tot.className='ask';tl.appendChild(tot);c.appendChild(tl);
 const back=r=>{D=r;const d=D.days.find(d=>d.pages.some(q=>q.id===p.id))||D.days.find(d=>d.date===dt.value);d?day(d):home();};
 c.appendChild(btn('ठीक है, मिलाओ','big',()=>run({pm:'fix',id:p.id,page:{date:dt.value,total:Number(tot.value)||null,totalUnclear:g.totalUnclear&&!tot.value,entries:[...list.children].map(w=>w.get())}},'मिला रहा हूँ…',back)));
 if(p.photo){const v=btn('🖼 फ़ोटो देखो',null,()=>run({pm:'photo',id:p.id},'फ़ोटो ला रहा हूँ…',r=>{msg('');box.querySelectorAll('button').forEach(x=>x.disabled=false);const i=el('img');i.src='data:image/jpeg;base64,'+r.img;v.replaceWith(i);}));c.appendChild(v);}
 else c.appendChild(el('div',null,'<small>फ़ोटो मिट चुकी है</small>'));
 c.appendChild(btn('🗑 यह पन्ना हटाओ',null,()=>confirm('यह पन्ना और उसकी फ़ोटो हटाऊँ?')&&run({pm:'del',id:p.id},'हटा रहा हूँ…',r=>{D=r;home();})));
 return c;
}
/* महीने का जोड़: रजिस्टर के पन्नों से हर लड़के का टोटल; यह इसी फ़ोन में रहता है, शीट में कुछ नहीं लिखता */
const MK='pmMonth';let sel='';
const store=()=>{try{return JSON.parse(localStorage.getItem(MK))||{};}catch(e){return {};}};
let mem=null;
const keep=o=>{mem=o;try{localStorage.setItem(MK,JSON.stringify(o));}catch(e){}};
const inr=v=>'₹'+Number(v||0).toLocaleString('en-IN');
const who=n=>{const k=String(n||'?').trim();const f=(D.staff||[]).find(s=>s.toLowerCase()===k.toLowerCase());return f||k.charAt(0).toUpperCase()+k.slice(1).toLowerCase();};
const nice=n=>n==='?'?'किसका?':(D.staff.includes(n)?hi(n):n);
function addPage(o,pg){const days=new Set(pg.cells.map(c=>c.day).concat(pg.days.map(d=>d.day)));
 days.forEach(n=>{const t=pg.days.find(d=>d.day===n)||{};o[n]={total:t.total||null,totalUnclear:!!t.totalUnclear,cells:pg.cells.filter(c=>c.day===n).map(c=>({name:who(c.name),amount:c.amount,seen:c.seen}))};});}
async function readPages(files){
 box.querySelectorAll('button,input').forEach(x=>x.disabled=true);let done=0,err='';
 for(const f of files){msg('पन्ना '+(done+1)+' / '+files.length+' पढ़ रहा हूँ… रुकिए');
  try{const img=await shrink(f).catch(()=>{throw new Error('फ़ोटो नहीं खुली');});const r=await call({pm:'month',img});
   if(!r.page.cells.length)throw new Error('इस पन्ने में रकम नहीं मिली');
   const all=mem||store(),m=all[sel]||(all[sel]={});addPage(m,r.page);keep(all);done++;}
  catch(e){err='पन्ना '+(done+1)+': '+(e.message==='Failed to fetch'?'इंटरनेट जाँचिए':e.message);break;}}
 month();if(err)msg(err);
}
function month(){
 head('महीने का जोड़');
 if(!sel){const d=new Date(D.today+'T12:00:00');d.setDate(0);sel=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');}
 const all=mem||store(),m=all[sel]||{},days=Object.keys(m).map(Number).sort((a,b)=>a-b);
 const pick=el('div','c','<div class="r"><span>कौन सा महीना</span></div>'),mi=el('input');mi.type='month';mi.value=sel;mi.onchange=()=>{if(mi.value){sel=mi.value;month();}};pick.firstChild.appendChild(mi);box.appendChild(pick);
 const f=el('input');f.type='file';f.accept='image/*';f.multiple=true;f.hidden=true;f.onchange=()=>f.files.length&&readPages([...f.files]);box.appendChild(f);
 box.appendChild(btn('📷 रजिस्टर के पन्ने डालो','big',()=>f.click()));
 const per={},ask=[];let grand=0;const dayRows=[];
 days.forEach(n=>{const d=m[n];let sum=0,bad=0;d.cells.forEach((c,i)=>{if(!c.amount||c.name==='?'){ask.push({n,i,c});bad++;}if(c.amount){per[c.name]=(per[c.name]||0)+c.amount;sum+=c.amount;}});grand+=sum;dayRows.push({n,sum,bad,total:d.total,un:d.totalUnclear});});
 if(days.length){
  const t=el('div','c s-ok','<b>हर एक का टोटल</b> <small>('+days.length+' दिन)</small>');
  Object.keys(per).sort((a,b)=>per[b]-per[a]).forEach(n=>t.appendChild(el('div','r','<span>'+E(nice(n))+'</span><b>'+inr(per[n])+'</b>')));
  t.appendChild(el('div','r g','<b>सबका कुल</b><b>'+inr(grand)+'</b>'));box.appendChild(t);
  if(ask.length){const a=el('div','c s-ask','<b class="y">समझ नहीं आया — बताइए</b>');
   ask.forEach(q=>{a.appendChild(el('div','y','तारीख़ '+q.n+': '+E(q.c.seen||'—')));const r=el('div','e'),nm=el('select'),am=el('input');
    [...new Set(['?'].concat(D.staff,Object.keys(per),q.c.name))].forEach(v=>{const o=el('option');o.value=v;o.textContent=nice(v);nm.appendChild(o);});nm.value=q.c.name;
    am.type='number';am.inputMode='numeric';am.placeholder='रकम';am.value=q.c.amount||'';
    r.append(nm,am,btn('✔',null,()=>{const v=Number(am.value);if(!(v>0)||nm.value==='?')return msg('नाम और रकम दोनों डालो');Object.assign(m[q.n].cells[q.i],{name:nm.value,amount:v});keep(all);month();}),btn('✕',null,()=>{m[q.n].cells.splice(q.i,1);keep(all);month();}));a.appendChild(r);});
   box.appendChild(a);}
  const wrong=dayRows.some(d=>d.total&&d.total!==d.sum&&!d.bad);
  const c=el('div','c '+(wrong?'s-no':'s-ok'),'<b>हर तारीख़ का जोड़</b>');
  dayRows.forEach(d=>{const s=d.bad?'<span class="y">? पूछना है</span>':!d.total||d.un?'<span class="y">टोटल साफ़ नहीं</span>':d.total===d.sum?'<span class="g">✔</span>':'<span class="x">✘ लिखा '+inr(d.total)+'</span>';
   c.appendChild(el('div','r','<span>'+d.n+' तारीख़</span><span>'+inr(d.sum)+' '+s+'</span>'));});
  box.appendChild(c);
  box.appendChild(btn('🗑 यह महीना साफ़ करो',null,()=>{if(confirm('इस महीने का जोड़ साफ़ करूँ?')){delete all[sel];keep(all);month();}}));
 }else box.appendChild(el('div','c','रजिस्टर के पन्नों की फ़ोटो डालो। एक साथ कई फ़ोटो चुन सकते हो।'));
 box.appendChild(btn('⬅ वापस',null,home));
}
function shrink(file){return new Promise((ok,no)=>{const u=URL.createObjectURL(file),i=new Image();i.onload=()=>{const k=Math.min(1,2000/Math.max(i.width,i.height)),c=el('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.85).split(',')[1]);};i.onerror=no;i.src=u;});}
})();
