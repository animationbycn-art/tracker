// Runs every test and exits non-zero on any real failure (the older tests always exit 0).
const {execSync}=require('child_process');const run=c=>{try{return execSync(c,{encoding:'utf8',stdio:['ignore','pipe','pipe'],env:process.env,maxBuffer:1<<26})}catch(e){return (e.stdout||'')+(e.stderr||'')+'\nCRASH'}};
const P=require('./../package.json').scripts;let bad=[];
const g=run(P['test:gen']);if(!/fails 0\b/.test(g)||/CRASH/.test(g))bad.push('maths generators');
const ph=run(P['test:phy']);const real=ph.split('\n').filter(l=>/fail|wrong|error/i.test(l)&&!/WRONG ACCEPTED|^checked/.test(l));if(/CRASH/.test(ph)||real.length)bad.push('physics: '+real.slice(0,3).join(' | '));
const pw=run('node tests/pwp.js');if(!/errors \[\]/.test(pw)||/"bad":\[[^\]]/.test(pw)||/CRASH/.test(pw))bad.push('browser exemplars');
for(const t of ['backup','offline','update','coach']){const o=run('node tests/'+t+'.js');if(!/PASS/.test(o)||/FAIL/.test(o))bad.push(t+': '+o.trim().slice(-200))}
console.log(bad.length?'TESTS FAILED:\n- '+bad.join('\n- '):'ALL TESTS PASSED');process.exit(bad.length?1:0);
