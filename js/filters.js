const grid=document.getElementById("catalog-grid");
const search=document.getElementById("product-search");
const filter=document.getElementById("category-filter");
const count=document.getElementById("catalog-count");
const params=new URLSearchParams(location.search);
const initial=params.get("category");
if(initial && [...filter.options].some(o=>o.value===initial)) filter.value=initial;
function fallbackImage(p){return p.image||p.slug+".jpg";}
function render(){
 const term=search.value.trim().toLowerCase();
 const category=filter.value;
 const result=products.filter(p=>(category==="all"||p.category===category)&&(!term||`${p.name} ${p.category} ${p.short}`.toLowerCase().includes(term)));
 count.textContent=`${result.length} ${result.length===1?"product":"products"} found`;
 grid.innerHTML=result.map(p=>`<article class="product-card"><a href="products/${p.slug}.html"><div class="product-image"><img src="assets/images/products/${fallbackImage(p)}" alt="${p.name}" loading="lazy"></div></a><div class="product-body"><span class="product-category">${p.category}</span><h3><a href="products/${p.slug}.html">${p.name}</a></h3><p>${p.short}</p>${p.hs?`<span class="hs-code">HS Code: ${p.hs}</span>`:""}<div class="card-actions"><a class="btn btn-outline" href="products/${p.slug}.html">View Details</a><a class="btn btn-green" href="contact.html?product=${encodeURIComponent(p.name)}">Enquire</a></div></div></article>`).join("");
}
search.addEventListener("input",render); filter.addEventListener("change",render); render();
document.querySelectorAll(".filter-tab").forEach(tab=>{
 tab.addEventListener("click",()=>{
  document.querySelectorAll(".filter-tab").forEach(t=>t.classList.remove("active"));
  tab.classList.add("active");
  filter.value=tab.dataset.category;
  render();
 });
});
