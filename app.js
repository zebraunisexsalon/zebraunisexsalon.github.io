(function(){
var API='https://script.google.com/macros/s/AKfycbyKCoqyqKTcFmgmT1-FKg4zLCqAOKNrc0blLnK-HB0P1qtNSC4JfAf4eszd5YY7txCWdg/exec';
var LS='zpin_'+KEY,pin='',rid='',busy=false;
try{pin=localStorage.getItem(LS)||'';}catch(e){}
var a=document.getElementById('a');
var SVC=['कटिंग','दाढ़ी / शेव','ट्रिमिंग','हेयर वॉश','कलर','स्पा','फेशियल','मसाज','अन्य'];
var ERR={pin:'PIN गलत है',lock:'बहुत गलत कोशिश। 15 मिनट रुको',shut:'रात का ताला लगा है। सर से बोलो',bad:'कोई खाना खाली या गलत है',err:'दिक्कत हुई, मालिक को बताओ'};
function $(i){return document.getElementById(i);}
function show(s){a.innerHTML='<header style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:16px 14px"><b style="font-size:17px;letter-spacing:2px;text-align:left">ZEBRA UNISEX SALON</b><span style="white-space:nowrap;background:#ffd23f;color:#111;border-radius:20px;padding:5px 14px;font-size:17px">'+STAFF+'</span></header><main>'+s+'</main>';window.scrollTo(0,0);}
function say(t){$('er').textContent=t;$('er').scrollIntoView({block:'nearest'});}
function call(q){q.s=STAFF;return fetch(API,{method:'POST',body:JSON.stringify(q),headers:{'Content-Type':'text/plain;charset=utf-8'},credentials:'omit'}).then(function(r){return r.json();});}
function wait(b,on,t){busy=on;b.disabled=on;b.textContent=on?'रुको...':t;}
function setup(msg){
 show('<div style="margin-top:56px;font-size:22px;font-weight:800;letter-spacing:3px">ZEBRA UNISEX SALON</div><div style="font-size:30px;font-weight:900;color:#ffd23f;margin-top:10px">'+STAFF+'</div><p style="color:#bbb">PIN डालो</p><div style="display:flex;gap:6px"><input id="p" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="PIN" style="flex:1;min-width:0"><button id="ok" class="go" style="width:auto;margin:0;padding:0 20px;font-size:17px;white-space:nowrap">चालू करो</button></div><div id="er"></div>');
 document.querySelector('header').style.display='none';
 if(msg)say(msg);
 $('ok').onclick=function(){var v=$('p').value.trim(),b=this;if(busy)return;if(v.length!==4){say('4 अंक डालो');return;}wait(b,true);
  call({a:'check',p:v}).then(function(r){wait(b,false,'चालू करो');if(!r.ok){say(ERR[r.e]||ERR.err);return;}pin=v;try{localStorage.setItem(LS,v);}catch(e){}form();}).catch(function(){wait(b,false,'चालू करो');say('इंटरनेट देखो, फिर दबाओ');});};
}
function chips(n,list,type){return '<div class="ch">'+list.map(function(x){return '<label><input type="'+type+'" name="'+n+'" value="'+x+'"><span>'+x+'</span></label>';}).join('')+'</div>';}
function num(id){return '<input id="'+id+'" type="number" inputmode="numeric" min="0">';}
function picked(n){return Array.prototype.map.call(document.querySelectorAll('input[name="'+n+'"]:checked'),function(x){return x.value;});}
function today(){return new Date(Date.now()-5*3600000).toLocaleDateString('en-CA',{timeZone:'Asia/Kolkata'});}
function savedCode(){try{var x=JSON.parse(localStorage.getItem('zcode_'+KEY));return x&&x.d===today()?x.c:'';}catch(e){return '';}}
function saveCode(c){try{localStorage.setItem('zcode_'+KEY,JSON.stringify({d:today(),c:c.toUpperCase()}));}catch(e){}}
function shut(){
 show('<div style="font-size:80px;margin-top:40px">🔒</div><h1>दुकान बंद है</h1><p style="font-size:26px;font-weight:900;color:#ffd23f">सर से बोलो</p><button id="re" class="go">फिर देखो</button><div id="er"></div>');
 $('re').onclick=form;
}
function form(){
 show('<h1 style="margin-top:80px">रुको...</h1>');
 call({a:'check',p:pin}).then(function(r){if(r.ok&&r.shut)shut();else draw();}).catch(draw);
}
function draw(){
 rid=Date.now()+'-'+Math.random().toString(36).slice(2);
 var old=savedCode();var DAY=new Date(today()+'T12:00:00').toLocaleDateString('hi-IN',{weekday:'long'});
 show('<div style="border:2px solid #3ddc84;background:#173d2a;border-radius:14px;padding:10px;margin-bottom:10px"><b>1. परमानेंट PIN</b><div style="font-size:20px;margin-top:4px">● ● ● ● ✅</div></div><div style="border:2px solid #ffd23f;background:#3a3010;border-radius:14px;padding:10px"><b>2. रेगुलर कोड (आज का)</b><input id="code" autocomplete="off" autocapitalize="characters" placeholder="Q __" style="margin-top:8px"><div id="cs" hidden style="font-size:24px;margin-top:6px"><b id="cv"></b> ✅ <button id="ch" type="button" style="font-size:15px;padding:6px 14px;margin-left:10px;border-radius:8px">बदलो</button></div><div style="font-size:22px;font-weight:800;margin-top:6px">('+DAY+')</div></div><h2>कुल बिल ₹ (डिस्काउंट के बाद)</h2>'+num('total')+'<h2>भुगतान</h2>'+chips('mode',['Cash','Paytm','Card','आधा-आधा'],'radio')+'<div id="half" hidden><h2>Paytm कितना ₹</h2>'+num('ptm')+'</div><h2>काम (हो तो)</h2>'+chips('svc',SVC,'checkbox')+'<h2>ग्राहक का कोड या मोबाइल (हो तो)</h2><input id="cust" autocomplete="off"><h2>टिप ₹ (हो तो)</h2>'+num('tip')+'<h2>मेंबरशिप कार्ड बेचा?</h2>'+chips('memb',['नहीं','हाँ'],'radio')+'<div id="mem" hidden><h2>ग्राहक का नाम</h2><input id="mname" autocomplete="off"><h2>ग्राहक का मोबाइल (10 अंक)</h2><input id="mmob" type="tel" inputmode="numeric" maxlength="10"></div><button id="ok" class="go">एंट्री भेजो</button><div id="er"></div>');
 document.querySelector('input[name="memb"][value="नहीं"]').checked=true;
 a.onchange=function(){if($('half'))$('half').hidden=picked('mode')[0]!=='आधा-आधा';if($('mem'))$('mem').hidden=picked('memb')[0]!=='हाँ';};
 if(old){$('code').value=old;$('code').hidden=true;$('cv').textContent=old;$('cs').hidden=false;}
 $('ch').onclick=function(){$('cs').hidden=true;$('code').hidden=false;$('code').value='';$('code').focus();};
 $('ok').onclick=function(){
  if(busy)return;var b=this;
  var d={total:Number($('total').value),mode:picked('mode')[0]||'',ptm:Number($('ptm').value||0),code:$('code').value.trim(),svc:picked('svc'),cust:$('cust').value.trim(),tip:Number($('tip').value||0),memb:picked('memb')[0],mname:$('mname').value.trim(),mmob:$('mmob').value.trim()};
  if(d.mode!=='आधा-आधा')d.ptm=0;
  if(!(d.total>0))return say('कुल बिल डालो');
  if(!d.mode)return say('भुगतान चुनो');
  if(d.mode==='आधा-आधा'&&!(d.ptm>0&&d.ptm<d.total))return say('Paytm की सही रक़म डालो');
  if(!d.code)return say('आज का कोड डालो');
  if(d.memb==='हाँ'&&(!d.mname||!/^[0-9]{10}$/.test(d.mmob)))return say('ग्राहक का नाम और 10 अंकों का मोबाइल डालो');
  wait(b,true);
  call({a:'add',p:pin,id:rid,d:d}).then(function(r){wait(b,false,'एंट्री भेजो');
   if(r.ok){saveCode(d.code);return done(r,d.total);}
   if(r.e==='shut')return shut();
   if(r.e==='pin'){pin='';try{localStorage.removeItem(LS);}catch(e){}return setup('PIN दोबारा डालो');}
   say(ERR[r.e]||ERR.err);}).catch(function(){wait(b,false,'एंट्री भेजो');say('इंटरनेट देखो, फिर से भेजो');});
 };
}
function done(r,total){
 show('<div class="ok">✓</div><h1>एंट्री पहुँच गई</h1><p class="no"></p><button id="nx" class="go">नई एंट्री</button>');
 document.querySelector('.no').textContent=r.no+'  ·  ₹'+total+(r.card?'  ·  कार्ड '+r.card:'');
 $('nx').onclick=form;
}
if(pin)form();else setup();
})();
