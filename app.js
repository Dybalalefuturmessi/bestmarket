const state={all:[],query:"",category:"",sort:"rank"};
const fmt=n=>n==null?"—":new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR"}).format(n);
async function init(){
 document.getElementById("year").textContent=new Date().getFullYear();
 try{
  const res=await fetch("products.json");const data=await res.json();state.all=data.products||[];
  const valid=state.all.filter(p=>p.name&&p.asin);
  const cats=[...new Set(valid.map(p=>p.category).filter(Boolean))].sort();
  const select=document.getElementById("category");cats.forEach(c=>{const o=document.createElement("option");o.value=c;o.textContent=c;select.appendChild(o);});
  select.addEventListener("change",e=>{state.category=e.target.value;render();});
  document.getElementById("search").addEventListener("input",e=>{state.query=e.target.value.toLowerCase();render();});
  document.getElementById("sort").addEventListener("change",e=>{state.sort=e.target.value;render();});
  const stamp=data.last_successful_sync?new Date(data.last_successful_sync).toLocaleString("fr-FR"):"jamais";
  document.getElementById("syncStatus").innerHTML='<span class="status-dot"></span><span>Dernière synchronisation : '+stamp+'</span>';
  if(valid.length){document.getElementById("notice").innerHTML='<b>Catalogue connecté</b><br>'+valid.length+' références vérifiées sont chargées. Contrôlez les dates et les liens sur Amazon avant toute publication.';}
  state.all=valid;render();
 }catch(e){document.getElementById("rows").innerHTML='<tr><td colspan="7" class="loading">Impossible de charger products.json.</td></tr>';}
}
function render(){
 let list=state.all.filter(p=>(!state.category||p.category===state.category)&&(!state.query||(p.name+" "+p.category+" "+p.asin).toLowerCase().includes(state.query)));
 if(state.sort==="priceAsc")list.sort((a,b)=>(a.price??Infinity)-(b.price??Infinity));
 if(state.sort==="priceDesc")list.sort((a,b)=>(b.price??-Infinity)-(a.price??-Infinity));
 if(state.sort==="rating")list.sort((a,b)=>(b.rating??-Infinity)-(a.rating??-Infinity));
 if(state.sort==="rank")list.sort((a,b)=>(a.position??a.sales_rank??Infinity)-(b.position??b.sales_rank??Infinity));
 document.getElementById("rows").innerHTML=list.length?list.map((p,i)=>`<tr><td class="rank">#${p.position??i+1}</td><td><span class="product-name">${esc(p.name)}</span><br><span class="muted">${esc(p.asin||"")}</span></td><td>${esc(p.category||"—")}</td><td>${fmt(p.price)}</td><td>${p.rating==null?"—":"★ "+esc(p.rating)}</td><td>${esc(p.verified_at||"—")}</td><td>${p.affiliate_url?`<a class="buy-link" href="${safeUrl(p.affiliate_url)}" target="_blank" rel="nofollow sponsored noopener">Voir sur Amazon ↗</a>`:"<span class='muted'>Lien non activé</span>"}</td></tr>`).join(""):'<tr><td colspan="7" class="loading">Aucune donnée produit vérifiée n’est encore importée. Les 100 emplacements sont prêts.</td></tr>';
 document.getElementById("empty").hidden=list.length>0;
}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function safeUrl(s){try{const u=new URL(s);return u.protocol==="https:"&&u.hostname.endsWith("amazon.fr")?u.href:"#";}catch{return "#";}}
init();
