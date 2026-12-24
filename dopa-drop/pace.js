// 本番と同じ進行処理を画面なしで回し、展開の速さと一致率を測る（演出で止まる時間は含まない）。node pace.js [回数]
const fs=require('fs');
const src=fs.readFileSync(__dirname+'/index.html','utf8').match(/<script id="sim">([\s\S]*?)<\/script>/)[1];
const {makeCore,W,gaussFit}=new Function(src+';return {makeCore,W,gaussFit}')();
const N=+process.argv[2]||12,marks={'2個':2n,'100個':100n,'1万個':10n**4n,'1京個':10n**16n,'無量大数':10n**68n,'500桁':10n**499n},res=[];
for(let r=0;r<N;r++){const c=makeCore(Math.random()*2**31),m={},h=new Array(W).fill(0);let first;
  while(c.T>0n&&c.steps<360*3600){c.step(e=>{h[e.k]++;if(e.kind!=='one')first??=c.steps/360});
    if(c.steps%36===0)for(const z in marks)if(!m[z]&&c.T>=marks[z])m[z]=c.steps/360;
    if(m['500桁'])break}
  res.push({dead:c.T<=0n,m,first,h,fit:gaussFit(h)})}
const med=a=>a.sort((x,y)=>x-y)[a.length>>1]?.toFixed(0),ok=res.filter(r=>!r.dead);
console.log(`最初の当たり 中央値${med(res.map(r=>r.first))}秒 / 全滅 ${res.length-ok.length}/${N}`);
for(const z in marks)console.log(z,'まで',med(ok.map(r=>r.m[z]))+'秒');
console.log('一致率',ok.map(r=>(r.fit.match*100).toFixed(1)).join(' '));
console.log('端5個ずつの割合%',ok.slice(0,3).map(r=>[...r.fit.p.slice(0,5),...r.fit.p.slice(-5)].map(v=>(v*100).toFixed(1)).join(' ')).join(' | '));
