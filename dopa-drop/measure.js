// 投入量ごとのゴール分布を測る。node measure.js
const fs=require('fs');
const src=fs.readFileSync(__dirname+'/index.html','utf8').match(/<script id="sim">([\s\S]*?)<\/script>/)[1];
const {makeSim,W}=new Function(src+';return {makeSim,W}')();
const HZ=+process.argv[2]||360,m=W>>1;
function run(rate,half,N){
  const s=makeSim(),h=new Array(W).fill(0);let n=0,t=0,acc=0,occ=0,st=0,rej=0;const t0=Date.now(),dt=1/HZ;
  while(n<N){acc+=rate*dt;while(acc>=1){acc--;s.add(W/2+(Math.random()-.5)*2*half,.4+Math.random()*2.4,0,8,0)||rej++}
    s.step(dt,k=>{h[k]++;n++});t+=dt;occ+=s.n;st++}
  const band=(a,b)=>(h.reduce((q,v,i)=>q+(Math.abs(i-m)>=a&&Math.abs(i-m)<=b?v:0),0)/n*100).toFixed(2);
  console.log(`毎秒${rate} 口幅±${half} 平均${(occ/st)|0}玉 溢れ${rej} | +1 ${band(0,11)}% +2 ${band(12,13)}% +3 ${band(14,15)}% ハズレ ${band(16,18)}% +100 ${band(19,20)}% x3 ${band(21,21)}% | CPU/実時間 ${((Date.now()-t0)/1000/t).toFixed(2)}`)}
run(8,.15,+process.argv[3]||12000);run(200,.6,30000);run(400,2,40000);run(550,6,40000);
