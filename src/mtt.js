const fs=require('fs');let src=fs.readFileSync('m1_core.js','utf8').replace("if(typeof module!='undefined')module.exports=M;","");
const {M}=new Function(src+";return {M};")();
for(const t of ['v_f=\\dfrac{1000(12)}{2500}=4.8','v_{f}=\\dfrac{a}{b}','v=\\dfrac{a}{b}'])console.log(t,'=>',M.qh('$'+t+'$').replace(/<[^>]+>/g,'').slice(0,60))
