(function(){
var API='https://script.google.com/macros/s/AKfycbyKCoqyqKTcFmgmT1-FKg4zLCqAOKNrc0blLnK-HB0P1qtNSC4JfAf4eszd5YY7txCWdg/exec';
var LS='zpin_'+KEY,pin='',rid='',busy=false;
try{pin=localStorage.getItem(LS)||'';}catch(e){}
var a=document.getElementById('a');
var asN=0,AS='',INSIDE=null,ADVI=null,ADVB=['Ajay','Durgesh','S.K','Shubham','B.S','A. Gaikwad'];
var SVC=['कटिंग','दाढ़ी / शेव','ट्रिमिंग','हेयर वॉश','कलर','स्पा','फेशियल','मसाज','अन्य'];
var SVCX={shubham:['कटिंग','दाढ़ी / शेव','ट्रिमिंग','हेयर वॉश','हेड मसाज','महिला हेयर कट','महिला ब्लो ड्राय','पुरुष कलर','महिला कलर','फेशियल','डी-टैन','पर्मिंग','स्पा','आयरनिंग','हाइलाइट्स','पैकेज','स्ट्रेटनिंग','केराटिन','नैनोप्लास्टिया'],gaikwad:['कटिंग','दाढ़ी / शेव','ट्रिमिंग','हेयर वॉश','हेड मसाज','महिला हेयर कट','महिला ब्लो ड्राय','पुरुष कलर','महिला कलर','फेशियल','डी-टैन','पर्मिंग','स्पा','आयरनिंग','हाइलाइट्स','पैकेज','स्ट्रेटनिंग','केराटिन','नैनोप्लास्टिया']}[KEY];
if(SVCX)SVC=SVCX;
var ERR={pin:'PIN गलत है',lock:'बहुत गलत कोशिश। 15 मिनट रुको',shut:'रात का ताला लगा है। सर से बोलो',bad:'कोई खाना खाली या गलत है',err:'दिक्कत हुई, मालिक को बताओ',off:'आज आप ऑफ हो। सर से बात करो'};
function $(i){return document.getElementById(i);}
function show(s){a.innerHTML='<header style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:12px 14px"><b style="font-size:17px;letter-spacing:2px;text-align:left">ZEBRA UNISEX SALON</b><span style="display:flex;flex-direction:column;align-items:flex-end;gap:5px"><button id="rfb" type="button" style="background:none;border:0;padding:0;width:44px;color:#fff;font-size:10px;font-weight:700;font-family:inherit"><span style="width:34px;height:34px;margin:0 auto 2px;border-radius:50%;background:conic-gradient(#ff3d9a,#ffc42e,#00c4f0,#8a4dff,#ff3d9a);display:flex;align-items:center;justify-content:center"><span style="width:28px;height:28px;border-radius:50%;background:#15131f;display:flex;align-items:center;justify-content:center"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M19.8 2.8v4.6h-4.6"/></svg></span></span>Refresh</button><span style="white-space:nowrap;background:#ffd23f;color:#111;border-radius:20px;padding:5px 14px;font-size:17px">'+(AS||STAFF)+'</span></span></header><main>'+(INSIDE?'<div style="text-align:left"><button id="bk" type="button" style="background:#333;color:#fff;border:0;border-radius:10px;padding:10px 18px;font-weight:800;font-size:16px;margin-bottom:10px">⬅ वापस</button></div>':'')+s+'</main>';if($('bk'))$('bk').onclick=function(){if(!busy)INSIDE();};if($('rfb'))$('rfb').onclick=function(){if(busy||!pin)return;if(AS)asForm();else if(KEY==='roshan'){INSIDE=pick;form();}else form();};window.scrollTo(0,0);}
function say(t){$('er').textContent=t;$('er').scrollIntoView({block:'nearest'});}
function call(q){q.s=STAFF;if(AS&&(q.a==='add'||q.a==='adv'||q.a==='check'||q.a==='mine'||q.a==='bday'))q.as=AS;return fetch(API,{method:'POST',body:JSON.stringify(q),headers:{'Content-Type':'text/plain;charset=utf-8'},credentials:'omit'}).then(function(r){return r.json();});}
function wait(b,on,t){busy=on;b.disabled=on;b.textContent=on?'रुको...':t;}
function setup(msg){
 show('<div style="margin-top:56px;font-size:22px;font-weight:800;letter-spacing:3px">ZEBRA UNISEX SALON</div><div style="font-size:30px;font-weight:900;color:#ffd23f;margin-top:10px">'+STAFF+'</div><p style="color:#bbb">PIN डालो</p><div style="display:flex;gap:6px"><input id="p" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="PIN" style="flex:1;min-width:0"><button id="ok" class="go" style="width:auto;margin:0;padding:0 20px;font-size:17px;white-space:nowrap">चालू करो</button></div><div id="er"></div>');
 document.querySelector('header').style.display='none';
 if(msg)say(msg);
 $('ok').onclick=function(){var v=$('p').value.trim(),b=this;if(busy)return;if(v.length!==4){say('4 अंक डालो');return;}wait(b,true);
  call({a:'check',p:v}).then(function(r){wait(b,false,'चालू करो');if(!r.ok){say(ERR[r.e]||ERR.err);return;}pin=v;try{localStorage.setItem(LS,v);}catch(e){}home();}).catch(function(){wait(b,false,'चालू करो');say('इंटरनेट देखो, फिर दबाओ');});};
}
function chips(n,list,type){return '<div class="ch">'+list.map(function(x){return '<label><input type="'+type+'" name="'+n+'" value="'+x+'"><span>'+x+'</span></label>';}).join('')+'</div>';}
var PAIRS={CP:['Cash','Paytm'],CK:['Cash','Card'],PK:['Paytm','Card']},HI={Cash:['💵','#38ef7d'],Paytm:['📱','#6dd5ed'],Card:['💳','#d0b0ff']},pair='',typed=1;
var PON='flex:1;padding:12px 2px;border-radius:12px;font-weight:800;font-size:15px;background:#ffd23f;color:#111;border:3px solid #fff',POFF='flex:1;padding:12px 2px;border-radius:12px;font-weight:800;font-size:15px;background:#2a2a38;color:#fff;border:3px solid #2a2a38';
function pills(){return Object.keys(PAIRS).map(function(k){return '<button type="button" class="pr" data-k="'+k+'" style="'+POFF+'">'+PAIRS[k].join(' + ')+'</button>';}).join('');}
function hbox(i){return '<div style="flex:1;min-width:0"><div id="hl'+i+'" style="font-weight:800;margin-bottom:6px"></div><input id="h'+i+'" type="number" inputmode="numeric" min="0" style="font-size:28px;font-weight:900"><div id="hn'+i+'" style="font-size:13px;color:#bbb;margin-top:4px;height:18px"></div></div>';}
function fill(){var t=Number($('total').value),f=$('h'+typed),o=$('h'+(3-typed)),v=Number(f.value),ok=f.value!==''&&t>0&&v>=0&&v<=t;o.value=ok?t-v:'';$('hn'+typed).textContent=ok?'आप डालो':'';$('hn'+(3-typed)).textContent=ok?'अपने-आप':'';}
function halfSetup(){pair='';typed=1;Array.prototype.forEach.call(document.querySelectorAll('.pr'),function(p){p.onclick=function(){pair=p.getAttribute('data-k');Array.prototype.forEach.call(document.querySelectorAll('.pr'),function(q){var on=q===p;q.style.cssText=on?PON:POFF;q.textContent=PAIRS[q.getAttribute('data-k')].join(' + ')+(on?' ✅':'');});PAIRS[pair].forEach(function(n,i){$('hl'+(i+1)).textContent=HI[n][0]+' '+n+' ₹';$('hl'+(i+1)).style.color=HI[n][1];});$('h1').value='';$('h2').value='';$('hn1').textContent='';$('hn2').textContent='';$('hb').style.display='flex';};});
$('h1').oninput=function(){typed=1;fill();};$('h2').oninput=function(){typed=2;fill();};$('total').oninput=function(){if(pair)fill();};}
function num(id){return '<input id="'+id+'" type="number" inputmode="numeric" min="0">';}
function picked(n){return Array.prototype.map.call(document.querySelectorAll('input[name="'+n+'"]:checked'),function(x){return x.value;});}
function today(){return new Date(Date.now()-5*3600000).toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'});}
function savedCode(){try{var x=JSON.parse(localStorage.getItem('zcode_'+KEY));return x&&x.d===today()?x.c:'';}catch(e){return '';}}
function saveCode(c){try{localStorage.setItem('zcode_'+KEY,JSON.stringify({d:today(),c:c.toUpperCase()}));}catch(e){}}
function offScreen(){
 show('<div style="font-size:80px;margin-top:40px">🔒</div><h1>आज आप ऑफ हो</h1><p style="font-size:22px;font-weight:800;color:#ffd23f">लॉगिन और एंट्री बंद है।<br>सर से बात करो।</p><button id="re" class="go">फिर देखो</button><div id="er"></div>');
 $('re').onclick=form;
}
function shut(){
 show('<div style="font-size:80px;margin-top:40px">🔒</div><h1>दुकान बंद है</h1><p style="font-size:26px;font-weight:900;color:#ffd23f">सर से बोलो</p><button id="re" class="go">फिर देखो</button><div id="er"></div>');
 $('re').onclick=form;
}
var lg=null;
var BIG='background:linear-gradient(135deg,#0b6b4f,#38ef7d);color:#fff;border:0;border-radius:18px;width:100%;font-weight:900;text-shadow:0 1px 3px rgba(0,0,0,.45);font-family:inherit';
var RED=BIG.replace('#0b6b4f,#38ef7d','#7a1010,#ef473a');
function home(){if(KEY==='roshan')pick();else form();}
function open_(){draw();}
function pick(){
 AS='';INSIDE=null;
 var B='width:100%;border:0;border-radius:18px;padding:34px 10px;margin-top:18px;font-size:30px;font-weight:900;font-family:inherit;';
 show('<h1 style="margin-top:40px">किसकी एंट्री?</h1><button type="button" id="p0" style="'+B+'background:linear-gradient(135deg,#0b6b4f,#38ef7d);color:#fff">Roshan</button><button type="button" id="p1" style="'+B+'background:linear-gradient(135deg,#4b1d95,#8e44ec);color:#fff">Sandeep</button><button type="button" id="p2" style="'+B+'background:linear-gradient(135deg,#f7b500,#ffe259);color:#221a00">Shravan</button><button type="button" id="p3" style="'+B+'background:linear-gradient(135deg,#0369a1,#22d3ee);color:#fff">Samarth</button>');
 $('p0').onclick=function(){AS='';INSIDE=pick;form();};
 $('p1').onclick=function(){AS='Sandeep';asForm();};
 $('p2').onclick=function(){AS='Shravan';asForm();};
 $('p3').onclick=function(){AS='Samarth';asForm();};
}
function asForm(){
 var n=++asN,me=AS;INSIDE=function(){asN++;pick();};
 function go(v){if(n!==asN||AS!==me)return;ADVI=v;lg=null;draw();}
 show('<h1 style="margin-top:80px">रुको...</h1>');
 call({a:'check',p:pin}).then(function(r){go(r.ok&&r.adv?r.adv:null);}).catch(function(){go(null);});
}
function gate(r){if(r.e==='off'){offScreen();return true;}if(r.e==='shut'){shut();return true;}if(r.e==='nolog'){lg={i:'',o:''};loginScreen();return true;}if(r.e==='out'){form();return true;}return false;}
function newId(){return Date.now()+'-'+Math.random().toString(36).slice(2);}
function mineBox(){
 var m=a.querySelector('main'),d=document.createElement('div');d.style.cssText='margin-top:28px';
 d.innerHTML='<div style="border:2px solid #ffd23f;border-radius:14px;padding:8px;background:#1d1b30"><div style="font-size:13px;font-weight:800">आज क्लाइंट</div><div id="mn" style="font-size:28px;font-weight:900;color:#ffd23f">…</div></div><div id="ml"></div>';
 m.appendChild(d);
 var me=AS;call({a:'mine',p:pin}).then(function(r){if(!r.ok||me!==AS||!d.isConnected)return;$('mn').textContent=r.n;
  $('ml').innerHTML='';(r.list||[]).forEach(function(x){var w=document.createElement('div');w.style.cssText='display:flex;justify-content:space-between;gap:10px;background:#1d1b30;border-radius:10px;padding:10px 12px;margin-top:6px;font-weight:800;font-size:17px';
   var t=document.createElement('span');t.textContent=x.time+(x.bd?'  🎂':'');var v=document.createElement('span');v.style.color='#38ef7d';v.textContent='₹'+x.amt;w.appendChild(t);w.appendChild(v);$('ml').appendChild(w);});
 }).catch(function(){});
}
function sameCheck(total,send,stop){
 var me=AS;call({a:'mine',p:pin}).then(function(r){
  var x=r.ok&&me===AS?(r.list||[]).filter(function(x){return !x.bd&&x.bill===total&&x.ms&&r.now-x.ms<300000;})[0]:null;
  if(!x)return send();
  var o=document.createElement('div');o.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center;padding:18px;z-index:99';
  var B='width:100%;border:0;border-radius:14px;padding:18px 10px;margin-top:12px;font-size:19px;font-weight:900;color:#fff;font-family:inherit;';
  o.innerHTML='<div style="background:#1d1b30;border:2px solid #ffd23f;border-radius:18px;padding:18px;width:100%;max-width:360px;text-align:center"><div style="font-size:24px;font-weight:900;color:#ffd23f">क्या यह वही क्लाइंट है?</div><div id="sct" style="font-weight:800;margin:10px 0;color:#fff"></div><button type="button" id="scy" style="'+B+'background:#125a94">हाँ, वही है (दोबारा मत लगाओ)</button><button type="button" id="scn" style="'+B+'background:#0b6b4f">नहीं, दूसरा क्लाइंट है (लगाओ)</button></div>';
  document.body.appendChild(o);
  $('sct').textContent='₹'+total+' की एंट्री '+x.time+' पर लग चुकी है';
  $('scy').onclick=function(){o.remove();stop();};
  $('scn').onclick=function(){o.remove();send();};
 }).catch(send);
}
function bdayBox(){
 var er=$('er'),w=document.createElement('div'),id=newId(),armed=0;
 var T='🎂 बर्थडे ऑफर ₹500';
 w.innerHTML='<button id="bdb" type="button" style="width:100%;margin-top:22px;padding:16px;font-size:18px;font-weight:900;border:0;border-radius:14px;background:linear-gradient(135deg,#c2185b,#ff6a88);color:#fff;font-family:inherit">'+T+'</button><div id="bdm" style="font-weight:800;margin-top:8px"></div>';
 $('mbox').appendChild(w);
 $('bdb').onclick=function(){var b=this,m=$('bdm');if(busy)return;
  var o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:99;background:rgba(0,0,0,.88);display:flex;align-items:center;justify-content:center;padding:18px';
  o.innerHTML='<div style="width:100%;max-width:340px;background:#211f2e;border:2px solid #ff6a88;border-radius:18px;padding:20px 16px;text-align:center"><div style="font-size:22px;font-weight:900;color:#ff6a88">'+T+'</div><div style="font-size:22px;font-weight:900;margin-top:18px">क्या आपने ग्राहक को<br>बर्थडे ऑफर दिया?</div><div style="font-size:18px;color:#ffd23f;font-weight:800;margin-top:10px">₹500 · '+STAFF+' के नाम</div><button id="byes" type="button" style="width:100%;margin-top:22px;padding:16px;font-size:19px;font-weight:900;border:0;border-radius:14px;background:#1faa5c;color:#fff;font-family:inherit">हाँ, दिया — भेजो</button><button id="bno" type="button" style="width:100%;margin-top:14px;padding:16px;font-size:19px;font-weight:900;border:0;border-radius:14px;background:#55526a;color:#fff;font-family:inherit">नहीं, वापस</button></div>';
  document.body.appendChild(o);
  $('bno').onclick=function(){o.remove();};
  $('byes').onclick=function(){o.remove();if(busy)return;wait(b,true);
  call({a:'bday',p:pin,id:id}).then(function(r){wait(b,false,T);if(!r.ok){if(gate(r))return;m.style.color='#ff7b6b';m.textContent=ERR[r.e]||ERR.err;return;}
   id=newId();show('<div class="ok">✓</div><h1>बर्थडे ऑफर पहुँच गया</h1><p>₹500 · इस महीने '+r.n+'</p><button id="nx" class="go">ठीक</button>');$('nx').onclick=AS?draw:form;
  }).catch(function(){wait(b,false,T);m.style.color='#ff7b6b';m.textContent='इंटरनेट देखो, फिर से भेजो';});};};
}
function prodBox(){
 var er=$('er'),w=document.createElement('div'),id=newId(),edit='',items=[];
 w.style.cssText='margin-top:34px;border:2px solid #0d9f96;border-radius:14px;padding:12px';
 w.innerHTML='<div style="font-size:22px;font-weight:900;color:#38ef7d">📦 प्रोडक्ट</div><h2>सामान (English में लिखो)</h2><textarea id="it" rows="5" maxlength="300" style="width:100%;font-size:20px;border-radius:12px;border:2px solid #4b3a8f;background:#1d1b30;color:#fff;padding:12px;font-family:inherit"></textarea><h2>कुल रकम ₹</h2>'+num('pamt')+'<button id="pok" type="button" class="go">प्रोडक्ट भेजो</button><div id="per" style="font-weight:800;margin-top:8px"></div><div id="pl"></div>';
 er.parentNode.appendChild(w);
 function msg(t,c){$('per').style.color=c||'#ff7b6b';$('per').textContent=t;}
 function list(l){items=l;if(!w.isConnected)return;$('pl').innerHTML='';l.forEach(function(x){
  var d=document.createElement('div');d.style.cssText='background:#1d1b30;border-radius:12px;padding:10px;margin-top:8px;text-align:left';
  var t=document.createElement('div');t.style.cssText='font-weight:800;white-space:pre-wrap';t.textContent=x.item+'  ·  ₹'+x.amt;d.appendChild(t);
  if(x.amt>0){var row=document.createElement('div');row.style.cssText='display:flex;gap:8px;margin-top:8px';
   ['बदलो','हटाओ'].forEach(function(n,i){var b=document.createElement('button');b.type='button';b.textContent=n;b.style.cssText='flex:1;border:0;border-radius:10px;padding:10px;font-weight:800;font-size:15px;color:#fff;background:'+(i?'#b5132a':'#125a94');
    b.onclick=function(){if(busy)return;if(!i){edit=x.id;$('it').value=x.item;$('pamt').value=x.amt;$('pok').textContent='बदलाव भेजो';$('it').scrollIntoView({block:'center'});return;}
     if(b.textContent!=='पक्का हटाओ?'){b.textContent='पक्का हटाओ?';return;}wait(b,true);
     call({a:'pdel',p:pin,pid:x.id}).then(function(r){wait(b,false,'हटाओ');if(!r.ok){if(gate(r))return;return msg(ERR[r.e]||ERR.err);}if(edit===x.id)reset();list(r.list);}).catch(function(){wait(b,false,'हटाओ');msg('इंटरनेट देखो, फिर दबाओ');});};
    row.appendChild(b);});d.appendChild(row);}
  $('pl').appendChild(d);});}
 function reset(){edit='';$('it').value='';$('pamt').value='';$('pok').textContent='प्रोडक्ट भेजो';}
 $('pok').onclick=function(){var b=this,it=$('it').value.trim(),v=Number($('pamt').value),t=b.textContent;if(busy)return;if(!it)return msg('सामान लिखो');if(!(v>0))return msg('कुल रकम डालो');wait(b,true);
  call(edit?{a:'pedit',p:pin,pid:edit,item:it,amt:v}:{a:'product',p:pin,id:id,item:it,amt:v}).then(function(r){wait(b,false,t);
   if(!r.ok){if(gate(r))return;return msg(ERR[r.e]||ERR.err);}
   var was=edit;id=newId();reset();msg(was?'✓ बदल गया':'✓ प्रोडक्ट पहुँच गया','#38ef7d');
   if(was)list(r.list);else call({a:'plist',p:pin}).then(function(q){if(q.ok)list(q.list);});
  }).catch(function(){wait(b,false,t);msg('इंटरनेट देखो, फिर से भेजो');});};
 call({a:'plist',p:pin}).then(function(r){if(r.ok)list(r.list);}).catch(function(){});
}
function advBox(){
 var er=$('er'),d=document.createElement('div');d.id='advb';d.style.cssText='margin-top:34px;border:2px solid #ffd23f;border-radius:14px;padding:12px';
 function sum(){return 'इस महीने कुल: ₹'+ADVI.total+(ADVI.wait?'<div style="font-size:15px;color:#ffb74d">अभी बाकी: ₹'+ADVI.wait+'</div>':'');}
 var box=function(id,t){return '<div style="flex:1;min-width:0"><div style="font-weight:800;margin-bottom:6px">'+t+' ₹</div><input id="'+id+'" type="number" inputmode="numeric" min="0" style="font-size:28px;font-weight:900"></div>';};
 d.innerHTML='<div style="font-size:22px;font-weight:900;color:#ffd23f">एडवांस</div><div id="asum" style="font-weight:800;margin:6px 0 12px">'+sum()+'</div><div style="display:flex;gap:10px">'+box('ac','Cash')+box('ao','Online')+'</div><button id="advs" type="button" class="go">'+(AS?'एडवांस दे दिया ✓':'एडवांस भेजो')+'</button><div id="aer" style="font-weight:800;margin-top:8px;color:#ff7b6b"></div>';
 er.parentNode.insertBefore(d,er.nextSibling);
 var aid=Date.now()+'-'+Math.random().toString(36).slice(2);
 $('advs').onclick=function(){var b=this,c=Number($('ac').value||0),o=Number($('ao').value||0),m=$('aer');if(busy)return;m.style.color='#ff7b6b';
  if(!(c+o>0)){m.textContent='रक़म डालो';return;}
  wait(b,true);
  call({a:'adv',p:pin,id:aid,cash:c,online:o}).then(function(r){wait(b,false,AS?'एडवांस दे दिया ✓':'एडवांस भेजो');
   if(!r.ok){if(r.e==='off')return offScreen();if(r.e==='shut')return shut();m.textContent=ERR[r.e]||ERR.err;return;}
   ADVI=r.adv;aid=Date.now()+'-'+Math.random().toString(36).slice(2);$('asum').innerHTML=sum();$('ac').value='';$('ao').value='';m.style.color='#38ef7d';m.textContent='✓ ₹'+(c+o)+(AS?' शीट में जुड़ गया':' सर को पहुँच गया');
  }).catch(function(){wait(b,false,AS?'एडवांस दे दिया ✓':'एडवांस भेजो');m.textContent='इंटरनेट देखो, फिर से भेजो';});};
}
function form(){
 show('<h1 style="margin-top:80px">रुको...</h1>');
 call({a:'check',p:pin}).then(function(r){
  lg=r.ok&&r['in']!==undefined?{i:r['in'],o:r.out}:null;ADVI=r.ok&&r.adv?r.adv:null;
  if(lg&&lg.o)return gone();
  if(r.ok&&r.off)return offScreen();
  if(r.ok&&r.shut)return shut();
  if(lg&&!lg.i)return loginScreen();
  open_();
 }).catch(function(){lg=null;open_();});
}
function loginScreen(){
 show('<div style="margin-top:90px;font-size:22px;font-weight:800">सुप्रभात, '+STAFF+'</div><button id="li" style="'+BIG+';margin-top:28px;padding:56px 10px;font-size:34px">🟢 लॉगिन करो</button><p style="color:#bbb;margin-top:18px">लॉगिन के बाद ही एंट्री होगी</p><div id="er"></div>');
 $('li').onclick=function(){var b=this;if(busy)return;wait(b,true);
  call({a:'login',p:pin}).then(function(r){wait(b,false,'🟢 लॉगिन करो');if(!r.ok)return say(ERR[r.e]||ERR.err);
   lg={i:r['in'],o:r.out};if(lg.o)return gone();if(r.shut)return shut();form();
  }).catch(function(){wait(b,false,'🟢 लॉगिन करो');say('इंटरनेट देखो, फिर दबाओ');});};
}
function gone(){
 show('<div style="font-size:70px;margin-top:50px">🙏</div><h1>आज का काम खत्म</h1>'+(lg&&lg.o?'<p style="font-size:19px;font-weight:800;color:#ff8a80">🔴 लॉग आउट '+lg.o+'</p>':'')+'<p style="color:#bbb">कल सुबह फिर लॉगिन करना।<br>गलती से लॉग आउट हुआ? सर से बोलो।</p><button id="re" class="go">फिर देखो</button><div id="er"></div>');
 $('re').onclick=form;
}
function logoutButton(){
 var m=a.querySelector('main');
 m.insertAdjacentHTML('afterbegin','<div style="color:#38ef7d;font-weight:800;font-size:17px;margin-bottom:10px">✔ लॉगिन '+lg.i+'</div>');
 m.insertAdjacentHTML('beforeend','<button id="lo" type="button" style="'+RED+';margin-top:46px;padding:18px;font-size:19px">🔴 लॉग आउट (घर जा रहा हूँ)</button>');
 $('lo').onclick=function(){var b=this;if(busy||!window.confirm('पक्का घर जा रहे हो?'))return;wait(b,true);
  call({a:'logout',p:pin}).then(function(r){wait(b,false,'🔴 लॉग आउट (घर जा रहा हूँ)');if(!r.ok)return say(ERR[r.e]||ERR.err);lg={i:r['in'],o:r.out};gone();
  }).catch(function(){wait(b,false,'🔴 लॉग आउट (घर जा रहा हूँ)');say('इंटरनेट देखो, फिर दबाओ');});};
}
function draw(){
 rid=Date.now()+'-'+Math.random().toString(36).slice(2);
 var old=savedCode();var DAY=new Date(today()+'T12:00:00').toLocaleDateString('hi-IN',{weekday:'long'});
 show('<div style="border:2px solid #3ddc84;background:#173d2a;border-radius:14px;padding:10px;margin-bottom:10px"><b>1. परमानेंट PIN</b><div style="font-size:20px;margin-top:4px">● ● ● ● ✅</div></div><div style="border:2px solid #ffd23f;background:#3a3010;border-radius:14px;padding:10px"><b>2. रेगुलर कोड (आज का)</b><input id="code" autocomplete="off" autocapitalize="characters" placeholder="Q __" style="margin-top:8px"><div id="cs" hidden style="font-size:24px;margin-top:6px"><b id="cv"></b> ✅ <button id="ch" type="button" style="font-size:15px;padding:6px 14px;margin-left:10px;border-radius:8px">बदलो</button></div><div style="font-size:22px;font-weight:800;margin-top:6px">('+DAY+')</div></div><h2>कुल बिल ₹ (डिस्काउंट के बाद)</h2>'+num('total')+'<h2>भुगतान</h2>'+chips('mode',['Cash','Paytm','Card','आधा-आधा'],'radio')+'<div id="half" hidden><h2>कौन सा आधा-आधा?</h2><div style="display:flex;gap:6px">'+pills()+'</div><div id="hb" style="display:none;gap:10px;margin-top:14px">'+hbox(1)+hbox(2)+'</div></div><h2>'+(SVCX?'काम (ज़रूर चुनो)':'काम (हो तो)')+'</h2>'+chips('svc',SVC,'checkbox')+'<h2>ग्राहक का कोड या मोबाइल (हो तो)</h2><input id="cust" autocomplete="off"><h2>ग्राहक का नाम (हो तो)</h2><input id="nm" autocomplete="off"><h2>एरिया (हो तो)</h2><input id="area" autocomplete="off"><h2>टिप ₹ (हो तो)</h2>'+num('tip')+'<div id="mbox" style="border:2px solid #ff6a88;border-radius:16px;padding:0 10px 12px;margin-top:18px"><h2>मेंबरशिप कार्ड बेचा?</h2>'+chips('memb',['नहीं','हाँ'],'radio')+'<div id="mem" hidden><h2>ग्राहक का नाम</h2><input id="mname" autocomplete="off"><h2>ग्राहक का मोबाइल (10 अंक)</h2><input id="mmob" type="tel" inputmode="numeric" maxlength="10"></div></div><button id="ok" class="go">एंट्री भेजो</button><div id="er"></div>');
 document.querySelector('input[name="memb"][value="नहीं"]').checked=true;
 halfSetup();
 bdayBox();
 if(KEY==='kunal')prodBox();
 if(lg&&lg.i)logoutButton();
 if(ADVI&&(AS||ADVB.indexOf(STAFF)>=0))advBox();
 mineBox();
 a.onchange=function(){if($('half'))$('half').hidden=picked('mode')[0]!=='आधा-आधा';if($('mem'))$('mem').hidden=picked('memb')[0]!=='हाँ';};
 if(old){$('code').value=old;$('code').hidden=true;$('cv').textContent=old;$('cs').hidden=false;}
 $('ch').onclick=function(){$('cs').hidden=true;$('code').hidden=false;$('code').value='';$('code').focus();};
 $('ok').onclick=function(){
  if(busy)return;var b=this;
  var d={total:Number($('total').value),mode:picked('mode')[0]||'',ptm:0,pair:pair,amt:Number($('h1').value||0),code:$('code').value.trim(),svc:picked('svc'),cust:$('cust').value.trim(),nm:$('nm').value.trim(),area:$('area').value.trim(),tip:Number($('tip').value||0),memb:picked('memb')[0],mname:$('mname').value.trim(),mmob:$('mmob').value.trim()};
  if(d.mode!=='आधा-आधा'){d.pair='';d.amt=0;}else d.ptm=d.pair==='PK'?d.amt:d.pair==='CP'?d.total-d.amt:0;
  if(!(d.total>0))return say('कुल बिल डालो');
  if(SVCX&&!d.svc.length)return say('काम चुनो');
  if(!d.mode)return say('भुगतान चुनो');
  if(d.mode==='आधा-आधा'&&!d.pair)return say('कौन सा आधा-आधा, वो चुनो');
  if(d.mode==='आधा-आधा'&&!(d.amt>0&&d.amt<d.total))return say('आधी रक़म सही डालो');
  if(!d.code)return say('आज का कोड डालो');
  if(d.memb==='हाँ'&&(!d.mname||!/^[0-9]{10}$/.test(d.mmob)))return say('ग्राहक का नाम और 10 अंकों का मोबाइल डालो');
  wait(b,true);
  sameCheck(d.total,function(){call({a:'add',p:pin,id:rid,d:d}).then(function(r){wait(b,false,'एंट्री भेजो');
   if(r.ok){saveCode(d.code);return done(r,d.total);}
   if(r.e==='off')return offScreen();if(r.e==='shut')return shut();
   if(r.e==='nolog'){lg={i:'',o:''};return loginScreen();}
   if(r.e==='out'){lg={i:'',o:''};return form();}
   if(r.e==='pin'){pin='';try{localStorage.removeItem(LS);}catch(e){}return setup('PIN दोबारा डालो');}
   say(ERR[r.e]||ERR.err);}).catch(function(){wait(b,false,'एंट्री भेजो');say('इंटरनेट देखो, फिर से भेजो');});},function(){wait(b,false,'एंट्री भेजो');draw();});
 };
}
function done(r,total){
 show('<div class="ok">✓</div><h1>एंट्री पहुँच गई</h1><p class="no"></p><button id="nx" class="go">नई एंट्री</button>');
 document.querySelector('.no').textContent=r.no+'  ·  ₹'+total+(r.card?'  ·  कार्ड '+r.card:'');
 $('nx').onclick=AS?draw:form;
}
if(pin)home();else setup();
})();
