// One-off: render icons/icon.svg to PNGs. Run: node tools/icons.js
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const svg=fs.readFileSync(path.join(__dirname,'../icons/icon.svg'),'utf8');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const [n,s] of [['icon-192.png',192],['icon-512.png',512],['apple-touch-icon.png',180]]){
await p.setViewportSize({width:s,height:s});await p.setContent(`<style>*{margin:0}svg{display:block;width:${s}px;height:${s}px}</style>`+svg);
await p.screenshot({path:path.join(__dirname,'../icons',n)})}await b.close();console.log('icons ok')})();
