// Backup / restore to a JSON file, with an undo copy. Data format of "sdos1" is unchanged.
const UNDO_KEY='sdos1_undo';
const bkValid=d=>d&&typeof d=='object'&&Array.isArray(d.skills)&&d.cfg&&typeof d.cfg=='object';
function bkParse(txt){let o;try{o=JSON.parse(txt)}catch(e){return null}
  if(o&&o.app=='tracker'&&bkValid(o.data))return{data:o.data,at:o.exportedAt,ver:o.version};
  if(bkValid(o))return{data:o};return null}
A.bkx=()=>{const name='skills-tracker-backup-'+day()+'.json';
  const txt=JSON.stringify({app:'tracker',version:APP_VERSION,exportedAt:new Date().toISOString(),data:S});
  const f=new File([txt],name,{type:'application/json'});
  const touch=navigator.maxTouchPoints>0&&/iPhone|iPad|Macintosh/.test(navigator.userAgent);
  if(touch&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'Tracker backup'}).catch(()=>{});return 1}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);toast('Backup exported');return 1};
A.bki=()=>{$('#bkin').click();return 1};
A.bku=()=>{const u=localStorage.getItem(UNDO_KEY),d=u&&bkParse(u);if(!d){toast('Nothing to undo');return 1}
  if(!confirm('Undo the last restore and go back to the data you had before it?'))return 1;
  try{localStorage.setItem(UNDO_KEY,JSON.stringify(S))}catch(e){}S=d.data;R();toast('Restore undone');return 1};
(()=>{const inp=document.createElement('input');inp.type='file';inp.id='bkin';inp.accept='.json,application/json';inp.hidden=true;document.body.appendChild(inp);
  inp.addEventListener('change',()=>{const file=inp.files[0];inp.value='';if(!file)return;const r=new FileReader();
    r.onload=()=>{const d=bkParse(r.result);if(!d){toast('That file isn’t a Tracker backup');return}
      const when=d.at?new Date(d.at).toLocaleString():'unknown date',kb=Math.round(r.result.length/1024);
      if(!confirm(`Restore backup from ${when}?\n${d.data.skills.length} skills · ${kb} KB\n\nYour current data will be replaced. You can undo this in Settings.`))return;
      try{localStorage.setItem(UNDO_KEY,localStorage.getItem(KEY)||JSON.stringify(S))}catch(e){}
      S=d.data;V={page:'set',rng:30};R();toast('Backup restored')};
    r.readAsText(file)})})();
if(location.protocol.startsWith('http')&&navigator.storage?.persist)navigator.storage.persist().catch(()=>{});
