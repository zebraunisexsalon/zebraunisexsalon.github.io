(function(){
var d=document,o=d.createElement('div'),c=d.createElement('canvas');
o.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;background:#0e0e12;z-index:2147483647;transition:opacity .4s';
c.style.cssText='width:100%;height:100%;display:block';o.appendChild(c);d.body.appendChild(o);
var done=false;function end(){if(done)return;done=true;o.style.opacity=0;setTimeout(function(){o.remove();},450);}
o.onclick=end;setTimeout(end,7000);
var img=new Image();img.onerror=end;
img.onload=function(){
 var r=window.devicePixelRatio||1,w=c.width=Math.round(innerWidth*r),h=c.height=Math.round(innerHeight*r);
 var x=c.getContext('2d'),cx=w/2,cy=h*0.43,R=Math.min(w*0.38,h*0.23),k=R/800,t0=null;
 x.imageSmoothingQuality='high';
 var g=x.createLinearGradient(cx-R*0.73,cy-R*0.6,cx+R*0.73,cy+R*0.6);
 ['#ff915a','#ff5fa0','#aa73ff','#41beff','#28e1c8','#ffcd32'].forEach(function(col,i){g.addColorStop(i/5,col);});
 function ease(u){u=Math.min(1,Math.max(0,u));return 1-Math.pow(1-u,3);}
 function draw(now){
  if(t0===null)t0=now;var s=(now-t0)/1000;
  x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,w,h);
  x.strokeStyle='#fff';var a=ease((s-0.2)/0.9);
  if(a>0)[[790,16],[735,30]].forEach(function(q){x.lineWidth=q[1]*k;x.lineCap='round';x.beginPath();x.arc(cx,cy,q[0]*k,-Math.PI/2,-Math.PI/2+6.2832*a);x.stroke();});
  var b=ease((s-0.75)/0.7);
  if(b>0){var zw=1220*k*(0.8+0.2*b),zh=zw*img.height/img.width;x.globalAlpha=b;x.drawImage(img,cx-zw/2,cy-zh/2,zw,zh);}
  var t=ease((s-1.45)/0.6);
  if(t>0){x.globalAlpha=t;x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';
   x.font='bold '+Math.round(210*k)+'px Poppins,Roboto,"Segoe UI",sans-serif';x.fillText('ZEBRA SALON',cx,cy+(1160+(1-t)*120)*k,w*0.92);}
  x.globalAlpha=1;x.globalCompositeOperation='source-in';x.fillStyle=g;x.fillRect(0,0,w,h);
  if(s<2.7&&!done)requestAnimationFrame(draw);else end();
 }
 requestAnimationFrame(draw);
};
img.src='z-zebra.png';
})();
