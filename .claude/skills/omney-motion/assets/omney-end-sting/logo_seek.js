
function logoSeek(t){ // t seconds since reveal start, ~3s
 const c=(x)=>Math.min(1,Math.max(0,x)), oc=x=>1-Math.pow(1-x,3), io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
 const arc=document.getElementById('arc'); const L=arc.getTotalLength();
 arc.style.strokeDasharray=L; arc.style.strokeDashoffset=L*(1-io(c(t/1.0)));
 const f=document.getElementById('fill'); const fk=oc(c((t-.55)/.6));
 const h=+f.getAttribute('data-h')||(f.setAttribute('data-h',f.getAttribute('height')),+f.getAttribute('height'));
 const y0=+f.getAttribute('data-y')||(f.setAttribute('data-y',f.getAttribute('y')),+f.getAttribute('y'));
 f.setAttribute('y',y0+h*(1-fk)); f.setAttribute('height',h*fk);
 const st=document.getElementById('st'); const sk=oc(c((t-1.0)/.5)); const bb=[300,20+52+48];
 st.setAttribute('transform',`translate(${bb[0]} ${bb[1]}) rotate(${(1-sk)*-180}) scale(${sk}) translate(${-bb[0]} ${-bb[1]})`);
 const wm=document.getElementById('wm'); const wk=oc(c((t-1.1)/.7));
 wm.style.opacity=wk; wm.setAttribute('letter-spacing',22+(1-wk)*40);
 const sh=document.getElementById('sh'); const s2=c((t-1.9)/.9); sh.setAttribute('x',-200+s2*900);
}