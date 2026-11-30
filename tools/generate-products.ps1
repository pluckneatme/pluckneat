$root = Split-Path -Parent $PSScriptRoot
$source = Get-Content (Join-Path $root "js\products.js") -Raw
$dir = Join-Path $root "products"
New-Item -ItemType Directory -Force -Path $dir | Out-Null
$matches = [regex]::Matches($source, "\{\s*slug:`"([^`"]+)`".*?\}", [System.Text.RegularExpressions.RegexOptions]::Singleline)
$count = 0

foreach ($m in $matches) {
    $block = $m.Value
    $slug = $m.Groups[1].Value
    function Get-Field([string]$name) {
        $pattern = $name + ':"((?:[^"\\]|\\.)*)"'
        $r = [regex]::Match($block, $pattern)
        if ($r.Success) { return $r.Groups[1].Value }
        return ""
    }
    $name = Get-Field "name"; $category = Get-Field "category"; $hs = Get-Field "hs"
    $short = Get-Field "short"; $intro = Get-Field "intro"
    $imageMatch = [regex]::Match($block, 'image:"([^"]+)"')
    $image = if ($imageMatch.Success) { $imageMatch.Groups[1].Value } else { "$slug.jpg" }
    $variantMatch = [regex]::Match($block, 'variants:\[(.*?)\]')
    $variants = if ($variantMatch.Success) { [regex]::Matches($variantMatch.Groups[1].Value, '"([^"]*)"') | ForEach-Object { $_.Groups[1].Value } } else { @("Available forms subject to buyer requirements") }
    $appMatch = [regex]::Match($block, 'applications:\[(.*?)\]')
    $applications = if ($appMatch.Success) { [regex]::Matches($appMatch.Groups[1].Value, '"([^"]*)"') | ForEach-Object { $_.Groups[1].Value } } else { @("International distribution","Food processing","Wholesale supply") }
    $tagHtml = ($variants | ForEach-Object { "<span class=`"tag`">$([System.Security.SecurityElement]::Escape($_))</span>" }) -join ""
    $appHtml = ($applications | ForEach-Object { "<li>$([System.Security.SecurityElement]::Escape($_))</li>" }) -join ""
    $hsHtml = if ($hs) { "<span class=`"meta-pill`">HS Code: $([System.Security.SecurityElement]::Escape($hs))</span>" } else { "" }

    $html = @"
<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>$([System.Security.SecurityElement]::Escape($name)) Exporter from India | Pluck n Eat</title>
<meta name="description" content="Enquire about $([System.Security.SecurityElement]::Escape($name)) from Pluck n Eat, an Indian merchant export company.">
<link rel="stylesheet" href="../css/style.css"></head><body>
<div class="topbar"><div class="container topbar-inner"><span>Indian Food &amp; Agro Products Export</span><div><a href="tel:+919671488455">+91 9671488455</a><a href="mailto:pluckneatme@gmail.com">pluckneatme@gmail.com</a></div></div></div>
<header class="header"><div class="container nav-wrap"><a class="brand" href="../index.html"><img src="../assets/images/logo/pluck-n-eat-logo.png" alt="Pluck n Eat"></a><nav class="main-nav"><a href="../index.html">Home</a><a href="../about.html">About Us</a><a href="../products.html">Products</a><a href="../experience.html">Our Experience</a><a href="../export-capabilities.html">Export Capabilities</a><a href="../contact.html">Contact Us</a></nav><div class="nav-actions"><a class="btn btn-outline" href="../products.html">Catalogue</a><a class="btn btn-primary" href="../contact.html?product=$([uri]::EscapeDataString($name))">Enquire Now</a></div><button class="hamburger" aria-label="Open menu"><span></span><span></span><span></span></button></div></header>
<main><section class="page-hero" style="--hero-bg:url('../assets/images/hero/hero-spices.jpg')"><div class="container"><div class="breadcrumbs"><a href="../index.html">Home</a> / <a href="../products.html">Products</a> / $([System.Security.SecurityElement]::Escape($name))</div><h1>$([System.Security.SecurityElement]::Escape($name))</h1></div></section>
<section class="section"><div class="container detail-grid"><div class="detail-image"><img src="../assets/images/products/$image" alt="$([System.Security.SecurityElement]::Escape($name)) for export from India"></div><div class="detail-copy"><span class="eyebrow">$([System.Security.SecurityElement]::Escape($category))</span><h1>$([System.Security.SecurityElement]::Escape($name))</h1><div class="detail-meta"><span class="meta-pill">$([System.Security.SecurityElement]::Escape($category))</span>$hsHtml</div><p class="detail-intro">$([System.Security.SecurityElement]::Escape($intro))</p><div class="detail-actions"><a class="btn btn-primary" href="../contact.html?product=$([uri]::EscapeDataString($name))">Export Enquiry</a><a class="btn btn-outline" href="../products.html">View Catalogue</a></div></div></div></section>
<section class="section section-soft"><div class="container split-grid"><div><div class="info-block"><h3>Available Forms / Variants</h3><div class="tag-list">$tagHtml</div></div><div class="info-block"><h3>Potential Applications</h3><ul class="check-list">$appHtml</ul></div></div><div><div class="info-block"><h3>Packaging Options</h3><p>Bulk and retail packaging options can be discussed according to product format, quantity and destination-market requirements.</p></div><div class="info-block"><h3>Quality and Specification Considerations</h3><p>Specifications, packing, documentation and product suitability are confirmed directly with the buyer and coordinated with the relevant supplier.</p></div><div class="info-block"><h3>Export Enquiry</h3><p>Share the required form, quantity and destination market to discuss availability and next steps.</p></div></div></div></section>
<section class="section"><div class="container"><div class="section-head left"><span class="eyebrow">Related Products</span><h2>Explore More from Our Portfolio</h2></div></div></section></main>
<footer class="footer"><div class="container footer-main"><div class="footer-brand"><img src="../assets/images/logo/pluck-n-eat-logo.png" alt="Pluck n Eat"><p>Indian merchant exporter for food and agro products.</p></div><div><h3>Products</h3><ul class="footer-links"><li><a href="../products.html">Catalogue</a></li></ul></div><div><h3>Company</h3><ul class="footer-links"><li><a href="../about.html">About Us</a></li><li><a href="../export-capabilities.html">Export Capabilities</a></li><li><a href="../contact.html">Contact Us</a></li></ul></div><div><h3>Contact</h3><p><a href="tel:+919671488455">+91 9671488455</a><br><a href="mailto:pluckneatme@gmail.com">pluckneatme@gmail.com</a></p></div></div><div class="container footer-bottom"><span>© 2026 Pluck n Eat.</span></div></footer>
<script src="../js/main.js"></script></body></html>
"@
    Set-Content -Path (Join-Path $dir "$slug.html") -Value $html -Encoding UTF8
    $count++
}
Write-Output "Generated $count product pages"
