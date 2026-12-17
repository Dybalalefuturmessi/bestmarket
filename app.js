const state={products:[],category:"Tous",query:"",sort:"featured"};
const icons={"Maison":"⌂","High-tech":"◉","Sport":"↗","Animaux":"♡","Bricolage":"⚒","Auto":"⌁","Loisirs":"✳","À compléter":"＋"};
const euro=n=>new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR"}).format(n);
async function init(){
 document.getElementById("year").textContent=new Date().getFullYear();
 try{const r=await fetch("products.json");const d=await r.json();state.products=d.products;render();}
 catch(e){document.getElementById("productGrid").innerHTML='<p>Impossible de charger le catalogue. Vérifiez que le site est servi par un serveur web.</p>';}
 document.getElementById("searchInput").addEventListener("input",e=>{state.query=e.target.value.toLowerCase();render();});
 document.getElementById("sortSelect").addEventListener("change",e=>{state.sort=e.target.value;render();});
 document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;state.category=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render();});
}
function render(){
 let list=state.products.filter(p=>p.price!==null);
 if(state.category!=="Tous")list=list.filter(p=>p.category===state.category);
 if(state.query)list=list.filter(p=>(p.name+" "+p.category+" "+p.description).toLowerCase().includes(state.query));
 if(state.sort==="priceAsc")list.sort((a,b)=>a.price-b.price);
 if(state.sort==="priceDesc")list.sort((a,b)=>b.price-a.price);
 if(state.sort==="rating")list.sort((a,b)=>(b.rating||0)-(a.rating||0));
 document.getElementById("activeCount").textContent=list.length;
 const grid=document.getElementById("productGrid");
 document.getElementById("emptyState").hidden=list.length>0;
 grid.innerHTML=list.map(p=>`<article class="product-card">
  <div class="product-visual"><span class="product-tag">${esc(p.tag||"Sélection")}</span><span class="product-symbol">${icons[p.category]||"✳"}</span></div>
  <div class="product-info"><div class="product-category">${esc(p.category)}</div><h3>${esc(p.name)}</h3>
  <div class="product-meta"><span class="price">${euro(p.price)}</span><span class="rating">★ ${p.rating??"—"}</span></div>
  <div class="product-link" title="Lien marchand non activé dans la version démo">Lien marchand à connecter <span>↗</span></div></div></article>`).join("");
}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
init();
