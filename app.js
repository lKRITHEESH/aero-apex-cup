const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));
const val=c=>c?(c.f??c.v??""):"";const norm=s=>String(s??"").trim().replace(/\s+/g," ").toLowerCase();
let S={settings:{},drivers:[],results:[]};
async function tab(n){const r=await fetch(`https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(n)}&_=${Date.now()}`);
 if(!r.ok)throw new Error("HTTP "+r.status);const t=await r.text(),j=JSON.parse(t.slice(t.indexOf("{"),t.lastIndexOf("}")+1));
 let h=j.table.cols.map(c=>(c.label||"").trim()),rows=j.table.rows||[];
 if(h.every(x=>!x)&&rows.length){h=rows[0].c.map(c=>String(val(c)).trim());rows=rows.slice(1)}
 return rows.map(r=>Object.fromEntries(h.map((k,i)=>[k||"c"+i,val(r.c[i])]))).filter(o=>Object.values(o).some(v=>String(v).trim()))}
const posNum=p=>{const n=parseInt(String(p).replace(/\D/g,""),10);return/^\s*\d+/.test(String(p))&&n>0?n:null};
const pts=p=>{const n=posNum(p);return n?(POINTS[n-1]||0):0};
function races(){const m=new Map();S.results.forEach(r=>{const k=String(r.race||"").trim()||"Race";if(!m.has(k))m.set(k,{name:k,track:r.track,date:r.date,rows:[]});const x=m.get(k);if(!x.track&&r.track)x.track=r.track;if(!x.date&&r.date)x.date=r.date;x.rows.push(r)});
 m.forEach(x=>x.rows.sort((a,b)=>(posNum(a.position)||999)-(posNum(b.position)||999)));return[...m.values()]}
function standings(){const t={};S.drivers.forEach(d=>t[norm(d.name)]={name:d.name,races:0,wins:0,pod:0,pts:0});
 S.results.forEach(r=>{const k=norm(r.driver);if(!k)return;const o=t[k]||(t[k]={name:r.driver,races:0,wins:0,pod:0,pts:0}),n=posNum(r.position);
  if(String(r.position).trim().toUpperCase()!="DNS")o.races++;o.pts+=pts(r.position);if(n==1)o.wins++;if(n&&n<=3)o.pod++});
 return Object.values(t).sort((a,b)=>b.pts-a.pts||b.wins-a.wins||b.pod-a.pod||a.name.localeCompare(b.name))}
function render(){const s=S.settings,R=races(),st=standings();$("hub").href=$("hub2").href=HUB_URL;
 $("dc").textContent=st.length||"–";$("rc").textContent=R.length||"–";if(s.circuit)$("circuit").textContent=s.circuit;
 $("when").textContent=[s.eventDate,s.time].filter(Boolean).join(" · ")||"Dates to be announced";
 const w=String(s.winner||"").trim();$("champ").hidden=!w;if(w){$("cn").textContent=w;$("pod").textContent=[s.runnerUp&&"2nd: "+s.runnerUp,s.third&&"3rd: "+s.third].filter(Boolean).join("  ·  ")}
 const n=$("note");n.hidden=!!SHEET_ID;n.textContent="Race results will appear here once the Google Sheet is connected.";
 $("st").innerHTML=st.length?st.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r.name)}</td><td>${r.races}</td><td>${r.wins}</td><td>${r.pod}</td><td>${r.pts}</td></tr>`).join(""):'<tr><td colspan="6">No standings yet.</td></tr>';
 $("legend").textContent="Points: "+POINTS.map((p,i)=>"P"+(i+1)+" "+p).join(" · ")+". DNF and DNS score 0.";
 const f=$("rf"),old=f.value;f.innerHTML='<option value="all">All races</option>'+R.map(r=>`<option>${esc(r.name)}</option>`).join("");f.value=R.some(r=>r.name==old)?old:"all";
 const L=f.value=="all"?R:R.filter(r=>r.name==f.value);
 $("rlist").innerHTML=L.length?L.slice().reverse().map(r=>{const p=r.rows.slice(0,3);
  return `<div class="race"><h3>${esc(r.name)}</h3><div class="meta">${[r.track,r.date].filter(Boolean).map(esc).join(" · ")}</div>
  <div class="pod">${p.map((x,i)=>`<div><small>P${i+1}</small><b>${esc(x.driver)}</b><span> ${esc(x.time||"")}</span></div>`).join("")}</div>
  <details><summary>Full classification</summary><div class="tw"><table><thead><tr><th>Pos</th><th>Driver</th><th>Time / gap</th><th>Pts</th></tr></thead><tbody>${r.rows.map(x=>`<tr><td>${esc(x.position)}</td><td>${esc(x.driver)}</td><td>${esc(x.time||"")}</td><td>${pts(x.position)}</td></tr>`).join("")}</tbody></table></div></details></div>`}).join(""):'<div class="empty">No race results yet.</div>';
 const q=$("q").value.trim().toLowerCase(),D=st.filter(d=>d.name.toLowerCase().includes(q)),car=x=>(S.drivers.find(d=>norm(d.name)==norm(x))||{}).car||"";
 $("dgrid").innerHTML=D.length?D.map((d,i)=>`<div class="dc"><small>DRIVER ${i+1}</small><b>${esc(d.name)}</b>${car(d.name)?`<span>${esc(car(d.name))}</span>`:""}</div>`).join(""):'<div class="empty" style="grid-column:1/-1">No drivers yet.</div>';
 $("up").textContent=SHEET_ID?"Updated "+new Date().toLocaleString("en-IN",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):""}
async function load(){if(!SHEET_ID)return render();
 try{const[a,d,r]=await Promise.all([tab(SHEET_TABS.settings).catch(()=>[]),tab(SHEET_TABS.drivers).catch(()=>[]),tab(SHEET_TABS.results)]);
  const s={};a.forEach(x=>{const k=Object.keys(x),key=String(x[k[0]]).trim();if(key)s[key]=x[k[1]]});S={settings:s,drivers:d,results:r};render()}
 catch(e){console.error(e);render();$("up").textContent='Could not load the sheet. Check it is shared as "Anyone with the link can view" and has a Results tab.'}}
$("q").oninput=render;$("rf").onchange=render;load();setInterval(load,window.REFRESH_MS||30000);
