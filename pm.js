/* पेज मिलान — ज़ेनो का अलग पन्ना */
(function(){
const el=(t,c,h)=>{const d=document.createElement(t);if(c)d.className=c;if(h!=null)d.innerHTML=h;return d;};
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const css=el('style',null,`#pmb{display:block;width:calc(100% - 8px);margin:8px 4px;padding:14px;font-size:21px;border-radius:16px}
#pm .big{width:calc(100% - 8px);padding:18px;font-size:21px}#pm .c{border:2px solid #ff3d9a;background:#211f2e;border-radius:16px;padding:12px 14px;margin:12px 4px;text-align:left;font-size:18px}
#pm .r{display:flex;justify-content:space-between;gap:8px;margin-top:6px}#pm .g{color:#3ddc84}#pm .x{color:#ff6b7a}#pm .y{color:#ffc42e}
#pm input,#pm select{font:inherit;font-size:18px;background:#1d1b30;color:#fff;border:2px solid #ff3d9a;border-radius:10px;padding:8px;width:auto;min-width:0}
#pm .e{display:flex;gap:6px;margin-top:8px}#pm .two{columns:2;column-gap:8px;margin:6px -8px 0}#pm .two .ln{break-inside:avoid;padding-top:6px}#pm .two .e{gap:2px;margin:0;align-items:center}#pm .two .e select,#pm .two .e input{font-size:15px;padding:7px 1px;border-width:1.5px;border-radius:8px}#pm .two .e select{flex:1;width:0;min-width:0}#pm .two .e input{flex:none;width:46px;text-align:center}#pm .two button{padding:5px 4px;font-size:13px;min-width:0;border-width:1.5px;border-radius:8px}#pm .two .num{min-width:20px;font-size:14px;text-align:left}#pm .two .y{font-size:13px}#pm .two input::-webkit-inner-spin-button{-webkit-appearance:none}
#pm .two .e{border:1.5px solid #00c4f0;border-radius:10px;background:#1d1b30;padding:0 3px 0 5px;height:40px}#pm .two .e select,#pm .two .e input{border:0;background:transparent;padding:6px 0}#pm .two .e select{-webkit-appearance:none;appearance:none}#pm .two .e input{width:48px;text-align:right;font-weight:bold}#pm .two .e button{border:0;background:transparent;color:#ff6b7a;padding:6px 3px;margin-left:3px}#pm .two .e select.ask,#pm .two .e input.ask{border-bottom:2px solid #ffc42e}
#pm .spin{display:inline-block;width:22px;height:22px;border-radius:50%;border:4px solid #3a3752;border-top-color:#ffc42e;box-sizing:border-box;vertical-align:middle;animation:pmr 1s linear infinite}#pm .spin.big2{width:44px;height:44px}
@keyframes pmr{to{transform:rotate(360deg)}}@keyframes pma{from{left:0}to{left:84%}}@keyframes pmb{from{left:84%}to{left:0}}
#pm .flow{display:flex;align-items:center;margin:12px -4px}#pm .sq{width:90px;height:96px;flex:none;border:3px solid;border-radius:16px;background:#1d1b30;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:17px}#pm .sq em{font-style:normal;font-size:34px;line-height:1.2}#pm .s1{border-color:#ff3d9a}#pm .s2{border-color:#00c4f0}
#pm .mid{flex:1;position:relative;height:96px}#pm .mid i{position:absolute;font-style:normal;font-weight:bold;font-size:24px;line-height:26px}#pm .a1{top:6px;color:#3ddc84;animation:pma 1s linear infinite}#pm .a2{bottom:6px;color:#ffc42e;transform:scaleX(-1);animation:pmb 1s linear infinite}
#pm .o{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px;border-radius:50%;box-sizing:border-box;background:#211f2e;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:bold}#pm .o.ok{border:4px solid #3ddc84;color:#3ddc84}#pm .o.no{border:4px solid #ff6b7a;color:#ff6b7a}#pm .o.ask{border:4px solid #ffc42e;color:#ffc42e}
#pm .ln2{position:absolute;left:0;right:0;top:46px;border-top:5px solid #3ddc84}#pm .ln2.no{border-top:5px dashed #ff6b7a}#pm .ln2.ask{border-top:5px dashed #ffc42e}
#pm .rb{border:3px solid #ff6b7a;border-radius:16px;padding:10px;text-align:center}#pm .rb.ok{border-color:#3ddc84;background:#123524}#pm .rb.no{background:#3a1a22}#pm .rb.ask2{border-color:#ffc42e}#pm .rb .h{font-size:25px;font-weight:bold}
#pm .num{min-width:30px;align-self:center;color:#ffc42e}#pm .e select{flex:1}#pm .e input{width:96px}#pm .e button{margin:0}#pm img{width:100%;border-radius:10px;margin-top:8px}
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
#pm .ask{border-color:#ffc42e!important}
#pm button.gal{border-color:#00c4f0!important}#pm button.retry{display:block;width:calc(100% - 8px);padding:16px;font-size:20px;border-color:#ffc42e}
#pm button.wide{display:block;width:calc(100% - 8px);padding:16px;font-size:20px}
#pm button.back{border-color:#ff6b7a}`);
document.head.appendChild(css);
const main=document.getElementById('main'),box=el('div');box.id='pm';box.hidden=true;main.after(box);
const b=el('button',null,'📄 पेज मिलान');b.id='pmb';document.getElementById('bg').after(b);
let D=null;
const dname=d=>d?new Date(d+'T12:00:00').toLocaleDateString('hi-IN',{day:'numeric',month:'long',weekday:'long'}):'तारीख़ साफ़ नहीं';
const wday=d=>d?new Date(d+'T12:00:00').toLocaleDateString('hi-IN',{weekday:'long'}):'';
/* रजिस्टर में साल नहीं लिखा होता: पढ़ा हुआ साल गलत हो तो चालू साल लगाओ (आगे की तारीख़ बने तो पिछला साल) */
const fixDate=d=>{if(!d||!D||!D.today)return d;const y=+D.today.slice(0,4),a=y+d.slice(4);const want=a<=D.today?a:(y-1)+d.slice(4);return want;};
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
 else{
  box.appendChild(el('div','y','एक या कई पन्ने डालो। एक ही तारीख़ वाले पन्ने आपस में जुड़ेंगे।'));
  if(TRAY.length)box.appendChild(btn('📄 रखी हुई फ़ोटो ('+TRAY.length+') — आगे बढ़ो','big',tray));
  addButtons(home);
 }
 if(D.key)box.appendChild(btn('📚 महीने का जोड़','big',month));
 D.due.forEach(m=>box.appendChild(el('div','c y','⚠️ '+mname(m)+' की फ़ोटो 11 तारीख़ को मिट जाएँगी। देखनी हों तो अभी देख लीजिए।')));
 D.days.forEach(d=>{const s=d.res==='सील पैक'?['g','✔ सील पैक']:d.res==='नहीं मिला'?['x','✘ नहीं मिला']:['y','? पूछना है'];
  const c=el('div','c '+(s[0]==='g'?'s-ok':s[0]==='x'?'s-no':'s-ask'),'<div class="r"><b>'+dname(d.date)+'</b><span class="'+s[0]+'">'+s[1]+'</span></div><div style="font-size:15px;color:#c9b8ff">ऐप टोटल ₹'+(d.app||0)+' · पन्ने '+d.pages.length+'</div>');c.onclick=()=>day(d);box.appendChild(c);});
 if(!D.days.length)box.appendChild(el('div','c','अभी कोई पन्ना नहीं डाला।'));
 box.appendChild(btn('⬅ वापस',null,close));
}
function day(d){
 head(dname(d.date));
 const tot=el('div','c s-ok');box.appendChild(tot);
 d.pages.forEach((p,n)=>box.appendChild(editor(p,n)));
 const sum=()=>{const per={};let cl=0,all=0;box.querySelectorAll('.ln').forEach(w=>{const e=w.get();if(!e.amount)return;const k=e.name||'?',o=per[k]||(per[k]={n:0,t:0});o.n++;o.t+=e.amount;cl++;all+=e.amount;});
  tot.innerHTML='<b>हर एक का टोटल</b>'+Object.keys(per).sort((a,b)=>per[b].t-per[a].t).map(k=>'<div class="r"><span>'+E(nice(k))+' <small>('+per[k].n+' क्लाइंट)</small></span><b>'+inr(per[k].t)+'</b></div>').join('')+'<div class="r g"><b>सबका कुल <small>('+cl+' क्लाइंट)</small></b><b>'+inr(all)+'</b></div>';};
 tot.id='pmsum';box.oninput=box.onchange=box.onclick=sum;sum();
 box.appendChild(btn('⬅ वापस',null,home));
}
let LAST=null;
/* कई पन्ने: पहले सब फ़ोटो इकट्ठी करो, फिर एक-एक करके पढ़ो; जोड़ तारीख़ से होता है */
let TRAY=[];
function addButtons(back){const done=list=>{TRAY.push(...list);tray();};done.label='✅ ठीक है';photoButtons(true,done,back);}
function tray(){
 if(!TRAY.length)return home();
 head('पन्ने: '+TRAY.length);
 TRAY.forEach((img,i)=>{const c=el('div','c','<div class="r"><b>पन्ना '+(i+1)+' ✅</b></div>'),im=el('img');im.src='data:image/jpeg;base64,'+img;im.style.cssText='max-height:130px;width:auto;max-width:100%';c.appendChild(im);
  c.appendChild(btn('✕ यह फ़ोटो निकालो',null,()=>{TRAY.splice(i,1);tray();}));box.appendChild(c);});
 box.appendChild(el('div',null,'<div style="margin-top:8px">➕ और पन्ना डालना है तो:</div>'));
 addButtons(tray);
 box.appendChild(btn('✅ बस, हो गया — सब जोड़ो ('+TRAY.length+')','big',addAll));
 box.appendChild(btn('⬅ वापस',null,home));
}
const pagesOf=x=>x.days.flatMap(d=>d.pages);
/* वही पन्ना दोबारा? 10 में से 8 से ज़्यादा रकम (नाम सहित) एक जैसी हों */
function same(a,b){const l=g=>g.entries.filter(e=>e.amount).map(e=>e.name+':'+e.amount);const x=l(a),y=l(b);if(!x.length||!y.length)return false;
 let n=0;const rest=y.slice();x.forEach(k=>{const i=rest.indexOf(k);if(i>=0){n++;rest.splice(i,1);}});return n/Math.max(x.length,y.length)>=.8;}
async function addAll(){
 const total=TRAY.length,dates=[];let done=0;
 head('पन्ने पढ़ रहा हूँ…');
 while(TRAY.length){
  msg('पन्ना '+(done+1)+' / '+total+' पढ़ रहा हूँ… रुकिए');
  const before=new Set(pagesOf(D).map(p=>p.id));
  try{D=await call({pm:'add',img:TRAY[0]});}
  catch(e){const t='पन्ना '+(done+1)+' नहीं पढ़ा गया: '+(e.message==='Failed to fetch'?'इंटरनेट जाँचिए':e.message);tray();msg(t);return;}
  TRAY.shift();done++;
  const np=pagesOf(D).find(p=>!before.has(p.id));if(!np)continue;
  let date=np.page.date||'';
  if(date&&fixDate(date)!==date){const g=np.page;date=fixDate(date);try{D=await call({pm:'fix',id:np.id,page:{date,total:g.total,totalUnclear:g.totalUnclear,entries:g.entries}});}catch(e){date=np.page.date;}}
  const day_=D.days.find(d=>d.pages.some(p=>p.id===np.id));
  const twin=day_&&date&&day_.pages.find(p=>p.id!==np.id&&same(p.page,np.page));
  if(twin&&confirm(dname(date)+' का यह पन्ना पहले से डला लगता है।\n\nOK = दोबारा वाला हटा दो\nCancel = यह दूसरा पन्ना है, जोड़ो')){try{D=await call({pm:'del',id:np.id});}catch(e){alert('हट नहीं पाया, तारीख़ खोलकर खुद हटाइए।');}}
  const key=date||'?'+np.id;if(!dates.includes(key))dates.push(key);
 }
 const found=dates.map(k=>D.days.find(d=>(d.date||'?'+d.pages[0].id)===k)).filter(Boolean);
 if(found.length===1)return day(found[0]);
 home();
 if(found.length>1)msg('पन्ने अलग-अलग तारीख़ के हैं, इसलिए अलग-अलग जोड़े: '+found.map(d=>d.date?dname(d.date):'तारीख़ साफ़ नहीं').join(' | '));
}

function flow(k){const a=k==='run'?[0,1,2].map(i=>'<i class="a1" style="animation-delay:-'+i/3+'s">➜</i><i class="a2" style="animation-delay:-'+i/3+'s">➜</i>').join('')+'<div class="o"><span class="spin big2"></span></div>':'<div class="ln2 '+k+'"></div><div class="o '+k+'">'+(k==='ok'?'✔':k==='no'?'✘':'?')+'</div>';
 return '<div class="flow"><div class="sq s1"><em>📄</em>पन्ना</div><div class="mid">'+a+'</div><div class="sq s2"><em>📱</em>ऐप</div></div>'+(k==='run'?'<div class="y" style="text-align:center">पन्ना और ऐप मिलाए जा रहे हैं</div>':'');}
function result(d){
 let n=0,sum=0;d.pages.forEach(p=>p.page.entries.forEach(e=>{if(e.amount){n++;sum+=e.amount;}}));
 const row=(a,b)=>'<div class="r"><span>'+a+'</span><b>'+b+'</b></div>';
 if(d.res==='पूछना है')return flow('ask')+'<div class="rb ask2"><div class="h y">❓ पूछना है</div>'+(d.date?'पीली लाइन वाले नाम या रकम भरकर दोबारा मिलाओ':'तारीख़ भरकर दोबारा मिलाओ')+'</div>';
 if(d.res==='सील पैक')return flow('ok')+'<div class="rb ok"><div style="font-size:52px;line-height:1.2">✅</div><div class="h g">बराबर मिल गया!</div>'+row('📄 पन्ना',inr(sum)+' · '+n+' क्लाइंट')+row('📱 ऐप',inr(d.app)+' · '+n+' क्लाइंट')+'</div>';
 let an=n;const lines=[];d.diff.forEach(x=>{if(x.total){lines.push('पन्ने पर लंबा टोटल '+inr(x.page[0])+' लिखा है, रकमों का जोड़ '+inr(x.app[0])+' है');return;}
  const ex=x.name==='खर्चा',who_=E(ex?x.name:hi(x.name));if(!ex)an+=x.app.length-x.page.length;
  x.page.forEach(v=>lines.push(who_+(ex?' ':' की ')+inr(v)+' ऐप में नहीं है'));x.app.forEach(v=>lines.push(who_+(ex?' ':' की ')+inr(v)+' पन्ने में नहीं है'));});
 return flow('no')+'<div class="rb no"><div class="h x">❌ नहीं मिला</div>'+row('📄 पन्ना',inr(sum)+' · '+n+' क्लाइंट')+row('📱 ऐप',inr(d.app)+' · '+an+' क्लाइंट')+'<div class="y" style="text-align:left;border-top:1px solid #ff6b7a;margin-top:8px">'+lines.map(l=>'<div style="margin-top:4px">'+l+'</div>').join('')+'</div></div>';}
function editor(p,n){
 const g=p.page,c=el('div','c','<b>पन्ना '+(n+1)+'</b>'),dt=el('input');dt.type='date';dt.value=g.date||'';dt.max=D.today;
 const dl=el('div','r','<span>तारीख़ <b class="y"></b></span>');dl.appendChild(dt);c.appendChild(dl);const wd=()=>dl.querySelector('b').textContent=wday(dt.value);dt.addEventListener('input',wd);wd();
 if(g.date&&fixDate(g.date)!==g.date){dt.value=fixDate(g.date);wd();c.appendChild(el('div','y','साल ठीक किया है। नीचे "ठीक है, मिलाओ" दबाइए।'));}
 const list=el('div','two');c.appendChild(list);
 let no=0;function line(e){const num=e.no||++no;const ask=!e.amount||e.name==='?',w=el('div');if(ask)w.appendChild(el('div','y','समझ नहीं आया: '+E(e.seen||'—')));
  const r=el('div','e'),sel=el('select'),am=el('input'),x=btn('✕',null,()=>w.remove());
  ['?'].concat(D.staff).forEach(v=>{const o=el('option');o.value=v;o.textContent=v==='?'?'किसका?':hi(v);sel.appendChild(o);});sel.value=e.name;
  am.type='number';am.inputMode='numeric';am.placeholder='रकम';am.value=e.amount||'';if(ask){sel.className=am.className='ask';}
  w.className='ln';w.no=num;r.append(el('b','num',num+'.'),sel,am,x);w.appendChild(r);w.get=()=>({name:sel.value,amount:Number(am.value)||null,seen:e.seen||''});list.appendChild(w);}
 g.entries.map(e=>Object.assign({no:++no},e)).sort((a,b)=>(!b.amount||b.name==='?')-(!a.amount||a.name==='?')).forEach(line);
 c.appendChild(btn('+ रकम जोड़ो',null,()=>line({name:'?',amount:null})));
 const tl=el('div','r','<span>लंबा टोटल'+(g.totalUnclear?' <span class="y">(साफ़ नहीं)</span>':'')+'</span>'),tot=el('input');tot.type='number';tot.style.width='120px';tot.value=g.total||'';if(g.totalUnclear)tot.className='ask';tl.appendChild(tot);c.appendChild(tl);
 const back=r=>{D=r;const d=D.days.find(d=>d.pages.some(q=>q.id===p.id))||D.days.find(d=>d.date===dt.value);d?day(d):home();};
 const go=btn('ठीक है, मिलाओ','big',async()=>{const o={pm:'fix',id:p.id,page:{date:dt.value,total:Number(tot.value)||null,totalUnclear:g.totalUnclear&&!tot.value,entries:[...list.children].sort((a,b)=>a.no-b.no).map(w=>w.get())}};
  msg('');box.querySelectorAll('button').forEach(x=>x.disabled=true);go.innerHTML='<span class="spin"></span> मिला रहा हूँ…';res.innerHTML=flow('run');res.scrollIntoView({block:'center',behavior:'smooth'});
  try{const r=await call(o);LAST=p.id;back(r);const q=box.querySelector('.res');if(q)q.scrollIntoView({block:'center'});}
  catch(e){go.textContent='ठीक है, मिलाओ';box.querySelectorAll('button').forEach(x=>x.disabled=false);res.innerHTML='<div class="rb no">'+E(e.message==='Failed to fetch'?'इंटरनेट जाँचिए':e.message)+'</div>';}});
 const res=el('div','res');c.appendChild(go);c.appendChild(res);
 {const d=D.days.find(d=>d.pages.some(q=>q.id===p.id));if(d&&(d.pages.some(q=>q.id===LAST)?p.id===LAST:p.id===d.pages[d.pages.length-1].id))res.innerHTML=result(d);}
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
async function readPages(imgs){
 box.querySelectorAll('button,input').forEach(x=>x.disabled=true);let done=0,err='';
 for(const img of imgs){msg('पन्ना '+(done+1)+' / '+imgs.length+' पढ़ रहा हूँ… रुकिए');
  try{const r=await call({pm:'month',img});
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
 box.appendChild(el('div',null,'<div style="margin-top:8px">रजिस्टर के पन्ने डालो</div>'));
 photoButtons(true,list=>{month();readPages(list);},month);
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
/* फ़ोटो: कैमरा या गैलरी, फिर देखो → काटो/घुमाओ → दोबारा → ठीक है */
function picker(camera,multiple,then){const f=el('input');f.type='file';f.accept='image/*';if(camera)f.setAttribute('capture','environment');f.multiple=multiple;f.hidden=true;f.onchange=()=>{const l=[...f.files];f.value='';l.length&&then(l);};box.appendChild(f);return ()=>f.click();}
function photoButtons(multiple,done,back){
 [[true,'📷 फ़ोटो खींचो','big'],[false,'🖼 गैलरी से डालो','big gal']].forEach(([cam,t,c])=>{const open=picker(cam,multiple&&!cam,l=>review(l,0,[],cam,done,back));box.appendChild(btn(t,c,open));});
}
function load(file){return new Promise((ok,no)=>{const u=URL.createObjectURL(file),i=new Image();i.onload=()=>{const k=Math.min(1,2600/Math.max(i.width,i.height)),c=el('canvas');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c);};i.onerror=()=>{URL.revokeObjectURL(u);no(new Error('फ़ोटो नहीं खुली'));};i.src=u;});}
function out(src){const k=Math.min(1,2000/Math.max(src.width,src.height)),c=el('canvas');c.width=Math.round(src.width*k);c.height=Math.round(src.height*k);c.getContext('2d').drawImage(src,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.85).split(',')[1];}
function review(files,n,got,cam,done,back){
 head('फ़ोटो खोल रहा हूँ…');
 load(files[n]).then(cv=>look(cv)).catch(e=>{head('पेज मिलान');msg(e.message);again();box.appendChild(btn('⬅ वापस',null,back));});
 function again(){const open=picker(cam,false,l=>{files[n]=l[0];review(files,n,got,cam,done,back);});box.appendChild(btn(cam?'🔁 दोबारा खींचो':'🔁 दोबारा डालो','retry',open));}
 function look(cv){
  head('फ़ोटो देखो'+(files.length>1?' ('+(n+1)+' / '+files.length+')':''));
  const img=el('img');img.src=cv.toDataURL('image/jpeg',.85);img.style.cssText='max-height:55vh;width:auto;max-width:100%';box.appendChild(img);
  const last=n===files.length-1;
  box.appendChild(btn(last?(done.label||'✅ ठीक है, पढ़ो'):'✅ ठीक है, अगली','big',()=>{const list=got.concat(out(cv));if(last)done(list);else review(files,n+1,list,cam,done,back);}));
  box.appendChild(btn('✂️ काटो / 🔄 घुमाओ','wide',()=>cut(cv)));
  again();
  box.appendChild(btn('⬅ वापस',null,back));
 }
 function cut(orig){
  let cv=orig,r={l:.03,t:.03,r:.97,b:.97};
  head('काटो / घुमाओ');box.appendChild(el('div','y','हरे गोले खींचकर सिर्फ़ पन्ना रखिए'));
  const wrap=el('div');wrap.style.cssText='position:relative;display:inline-block;margin:14px 0;max-width:calc(100% - 28px);line-height:0;overflow:visible';
  const pic=el('canvas'),fr=el('div');pic.style.cssText='max-width:100%;max-height:55vh';fr.style.cssText='position:absolute;border:3px dashed #3ddc84;box-sizing:border-box;box-shadow:0 0 0 2000px rgba(0,0,0,.55);pointer-events:none';
  const clip=el('div');clip.style.cssText='position:absolute;inset:0;overflow:hidden;pointer-events:none';clip.appendChild(fr);wrap.append(pic,clip);
  const dots=[['l','t'],['r','t'],['l','b'],['r','b']].map(([x,y])=>{const d=el('i');d.style.cssText='position:absolute;width:44px;height:44px;margin:-22px;touch-action:none;display:flex;align-items:center;justify-content:center';d.innerHTML='<b style="width:24px;height:24px;border-radius:12px;background:#3ddc84"></b>';
   d.onpointerdown=e=>{e.preventDefault();d.setPointerCapture(e.pointerId);d.onpointermove=m=>{const b=pic.getBoundingClientRect(),px=Math.min(1,Math.max(0,(m.clientX-b.left)/b.width)),py=Math.min(1,Math.max(0,(m.clientY-b.top)/b.height));
     r[x]=x==='l'?Math.min(px,r.r-.15):Math.max(px,r.l+.15);r[y]=y==='t'?Math.min(py,r.b-.15):Math.max(py,r.t+.15);place();};};
   d.onpointerup=d.onpointercancel=()=>d.onpointermove=null;wrap.appendChild(d);return [d,x,y];});
  function place(){fr.style.left=r.l*100+'%';fr.style.top=r.t*100+'%';fr.style.width=(r.r-r.l)*100+'%';fr.style.height=(r.b-r.t)*100+'%';dots.forEach(([d,x,y])=>{d.style.left=r[x]*100+'%';d.style.top=r[y]*100+'%';});}
  function paint(){pic.width=cv.width;pic.height=cv.height;pic.getContext('2d').drawImage(cv,0,0);place();}
  const holder=el('div');holder.style.textAlign='center';holder.appendChild(wrap);box.appendChild(holder);paint();
  box.appendChild(btn('🔄 घुमाओ','wide',()=>{const c=el('canvas');c.width=cv.height;c.height=cv.width;const g=c.getContext('2d');g.translate(c.width,0);g.rotate(Math.PI/2);g.drawImage(cv,0,0);cv=c;r={l:1-r.b,t:r.l,r:1-r.t,b:r.r};paint();}));
  box.appendChild(btn('✅ हो गया','big',()=>{const x=Math.round(r.l*cv.width),y=Math.round(r.t*cv.height),w=Math.round((r.r-r.l)*cv.width),h=Math.round((r.b-r.t)*cv.height),c=el('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(cv,x,y,w,h,0,0,w,h);look(c);}));
  box.appendChild(btn('↩️ वापस','wide back',()=>look(orig)));
 }
}
})();
