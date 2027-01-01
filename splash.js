var ZC=['#ff915a','#ff5fa0','#aa73ff','#41beff','#28e1c8','#ffcd32'],ZBG='#0e0e12';
function zG(x){var k=2048/.505,g=x.createLinearGradient(.132*k,.108*k,.418*k,.342*k);ZC.forEach(function(c,i){g.addColorStop(i/5,c);});return g;}
function zDot(x,a,b,r,c){x.fillStyle=c;x.beginPath();x.arc(a,b,r,0,6.2832);x.fill();}
function zRings(x,a){x.strokeStyle=zG(x);[[781.9,11.3],[734.5,22.5]].forEach(function(q){x.lineWidth=q[1];x.beginPath();x.arc(1024,1024,q[0],-1.5708,-1.5708+6.2832*a);x.stroke();});}
function zZebra(img){var c=document.createElement('canvas');c.width=1018;c.height=860;var x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(img,0,0,1018,860);x.globalCompositeOperation='source-in';x.translate(-515,-494);x.fillStyle=zG(x);x.fillRect(515,494,1018,860);x.globalCompositeOperation='source-over';zDot(x,754,903,20,'#000');zDot(x,761,896,5,'#fff');return c;}
function zCrown(x){var g=x.createLinearGradient(764,0,1284,0);[1,2,3,4].forEach(function(j,i){g.addColorStop(i/3,ZC[j]);});x.fillStyle=g;x.beginPath();[[914,450],[886,350],[964,392],[1024,325],[1084,392],[1162,350],[1134,450]].forEach(function(p){x.lineTo(p[0],p[1]);});x.fill();[[886,348],[1024,325],[1162,348]].forEach(function(p){zDot(x,p[0],p[1],18,g);});x.fillRect(914,462,220,22);}
function zLabel(x,n){x.textAlign='center';x.textBaseline='alphabetic';if(n){x.font='125px ZP,Poppins,sans-serif';var w=Math.max(x.measureText(n).width+140,460);x.fillStyle='#ffd23f';x.beginPath();x.moveTo(1114-w/2,1400);x.arc(934+w/2,1490,90,-1.5708,1.5708);x.arc(1114-w/2,1490,90,1.5708,4.7124);x.fill();x.fillStyle=ZBG;x.fillText(n,1024,1536);}else{x.font='132px ZP,Poppins,sans-serif';x.fillStyle=zG(x);x.fillText('ZEBRA SALON',1023,1523);}}
function zFont(u){return fetch(u).then(function(r){return r.arrayBuffer();}).then(function(b){return new FontFace('ZP',b).load();}).then(function(f){document.fonts.add(f);});}
(function(){
var d=document,me=d.currentScript;if(!me)return;var n=me.getAttribute('data-n')||'';
var o=d.createElement('div'),c=d.createElement('canvas');
o.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;background:'+ZBG+';z-index:2147483647;transition:opacity .4s';
var S=Math.round(Math.min(innerWidth,innerHeight,700)),r=window.devicePixelRatio||1;
c.width=c.height=Math.round(S*r);
c.style.cssText='position:absolute;left:50%;top:50%;width:'+S+'px;height:'+S+'px;margin:-'+S/2+'px 0 0 -'+S/2+'px';
o.appendChild(c);d.body.appendChild(o);
window.addEventListener('message',function(e){if(e.data&&e.data.zebra==='ready'&&/script\.googleusercontent\.com$/.test(e.origin))window.zReady=true;});
var done=false;function end(){if(done)return;done=true;o.style.opacity=0;setTimeout(function(){o.remove();},450);}
o.onclick=end;setTimeout(end,7000);
var img=new Image();img.onerror=end;
img.onload=function(){zFont('z-font.ttf').catch(function(){}).then(function(){try{
 var x=c.getContext('2d'),z=zZebra(img),k=c.width/2048*1.15,t0=null;x.imageSmoothingQuality='high';
 function ease(u){u=Math.min(1,Math.max(0,u));return 1-Math.pow(1-u,3);}
 function draw(now){if(done)return;if(t0===null)t0=now;var s=(now-t0)/1000*(n?1:1.5);
  x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.setTransform(k,0,0,k,c.width/2-1024*k,c.width/2-1024*k);
  var sp=me.getAttribute('data-spin')?(1-ease((s-.2)/1.8))*-12.5664:0;x.translate(1024,1024);x.rotate(sp);x.translate(-1024,-1024);
  var a=ease((s-.2)/.9);if(a>0)zRings(x,a);
  var b=ease((s-.75)/.7);if(b>0){var f=.8+.2*b;x.save();x.translate(1024,1024);x.scale(f,f);x.translate(-1024,-1024);x.globalAlpha=b;x.drawImage(z,515,494);x.restore();}
  x.setTransform(k,0,0,k,c.width/2-1024*k,c.width/2-1024*k);
  var q=ease((s-1.3)/.5);if(!n&&q>0){x.save();x.globalAlpha=q;x.translate(0,-(1-q)*90);zCrown(x);x.restore();}
  var t=ease((s-1.6)/.6);if(t>0){x.save();x.globalAlpha=t;x.translate(0,(1-t)*80);zLabel(x,n);x.restore();}
  if(n?s<2.9:!(s>=2.5&&window.zReady))requestAnimationFrame(draw);else end();}
 requestAnimationFrame(draw);}catch(e){end();}});};
img.src='z-zebra.png';
})();
