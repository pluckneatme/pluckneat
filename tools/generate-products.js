const fs = require("fs");
const vm = require("vm");
const path = require("path");

const root = path.resolve(__dirname, "..");
const source = fs.readFileSync(path.join(root, "js", "products.js"), "utf8");
const context = {};
vm.createContext(context);
vm.runInContext(source, context);
const products = context.products;
const dir = path.join(root, "products");
fs.mkdirSync(dir, { recursive: true });

function esc(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

for (const p of products) {
  const related = products.filter(item => item.category === p.category && item.slug !== p.slug).slice(0, 3);
  if (related.length < 3) {
    related.push(...products.filter(item => item.slug !== p.slug && !related.includes(item)).slice(0, 3 - related.length));
  }
  const image = p.image || `${p.slug}.jpg`;
  const hs = p.hs ? `<span class="meta-pill">HS Code: ${esc(p.hs)}</span>` : "";
  const variantTags = p.variants.map(v => `<span class="tag">${esc(v)}</span>`).join("");
  const applications = p.applications.map(v => `<li>${esc(v)}</li>`).join("");
  const relatedCards = related.map(r => `<article class="product-card"><a href="${r.slug}.html"><div class="product-image"><img src="../assets/images/products/${r.image || r.slug + ".jpg"}" alt="${esc(r.name)}" loading="lazy"></div></a><div class="product-body"><span class="product-category">${esc(r.category)}</span><h3><a href="${r.slug}.html">${esc(r.name)}</a></h3><div class="card-actions"><a class="btn btn-outline" href="${r.slug}.html">View Details</a></div></div></article>`).join("");
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.name)} Exporter from India | Pluck n Eat</title><meta name="description" content="Enquire about ${esc(p.name)} from Pluck n Eat, an Indian merchant export company for international buyers.">
<link rel="stylesheet" href="../css/style.css"></head><body>
<div class="topbar"><div class="container topbar-inner"><span>Indian Food & Agro Products Export</span><div><a href="tel:+919671488455">+91 9671488455</a><a href="mailto:pluckneatme@gmail.com">pluckneatme@gmail.com</a></div></div></div>
<header class="header"><div class="container nav-wrap"><a class="brand" href="../index.html"><img src="../assets/images/logo/pluck-n-eat-logo.png" alt="Pluck n Eat"></a><nav class="main-nav"><a href="../index.html">Home</a><a href="../about.html">About Us</a><a href="../products.html">Products</a><a href="../experience.html">Our Experience</a><a href="../export-capabilities.html">Export Capabilities</a><a href="../contact.html">Contact Us</a></nav><div class="nav-actions"><a class="btn btn-outline" href="../products.html">Catalogue</a><a class="btn btn-primary" href="../contact.html?product=${encodeURIComponent(p.name)}">Enquire Now</a></div><button class="hamburger" aria-label="Open menu"><span></span><span></span><span></span></button></div></header>
<main><section class="page-hero" style="--hero-bg:url('../assets/images/hero/hero-spices.jpg')"><div class="container"><div class="breadcrumbs"><a href="../index.html">Home</a> / <a href="../products.html">Products</a> / ${esc(p.name)}</div><h1>${esc(p.name)}</h1></div></section>
<section class="section"><div class="container detail-grid"><div class="detail-image"><img src="../assets/images/products/${image}" alt="${esc(p.name)} for export from India"></div><div class="detail-copy"><span class="eyebrow">${esc(p.category)}</span><h1>${esc(p.name)}</h1><div class="detail-meta"><span class="meta-pill">${esc(p.category)}</span>${hs}</div><p class="detail-intro">${esc(p.intro)}</p><div class="detail-actions"><a class="btn btn-primary" href="../contact.html?product=${encodeURIComponent(p.name)}">Export Enquiry</a><a class="btn btn-outline" href="../products.html">View Catalogue</a></div></div></div></section>
<section class="section section-soft"><div class="container split-grid"><div><div class="info-block"><h3>Available Forms / Variants</h3><div class="tag-list">${variantTags}</div></div><div class="info-block"><h3>Potential Applications</h3><ul class="check-list">${applications}</ul></div></div><div><div class="info-block"><h3>Packaging Options</h3><p>Bulk and retail packaging options can be discussed according to product format, quantity and destination-market requirements.</p></div><div class="info-block"><h3>Quality and Specification Considerations</h3><p>Specifications, packing, documentation and product suitability are confirmed directly with the buyer and coordinated with the relevant supplier.</p></div><div class="info-block"><h3>Export Enquiry</h3><p>Share the required form, quantity and destination market to discuss availability and next steps.</p></div></div></div></section>
<section class="section"><div class="container"><div class="section-head left"><span class="eyebrow">Related Products</span><h2>Explore More from Our Portfolio</h2></div><div class="product-grid">${relatedCards}</div></div></section></main>
<footer class="footer"><div class="container footer-main"><div class="footer-brand"><img src="../assets/images/logo/pluck-n-eat-logo.png" alt="Pluck n Eat"><p>Indian merchant exporter for food and agro products.</p></div><div><h3>Products</h3><ul class="footer-links"><li><a href="../products.html">Product Catalogue</a></li><li><a href="dried-onions.html">Dried Onions</a></li><li><a href="rice.html">Rice</a></li></ul></div><div><h3>Company</h3><ul class="footer-links"><li><a href="../about.html">About Us</a></li><li><a href="../export-capabilities.html">Export Capabilities</a></li><li><a href="../contact.html">Contact Us</a></li></ul></div><div><h3>Contact</h3><p><a href="tel:+919671488455">+91 9671488455</a><br><a href="mailto:pluckneatme@gmail.com">pluckneatme@gmail.com</a></p></div></div><div class="container footer-bottom"><span>© 2026 Pluck n Eat.</span></div></footer>
<script src="../js/main.js"></script></body></html>`;
  fs.writeFileSync(path.join(dir, `${p.slug}.html`), html);
}
console.log(`Generated ${products.length} product pages`);
