# Pluck n Eat Website

## Run locally

Open `index.html` directly in a browser, or serve the folder with the included Windows server:

```powershell
powershell -ExecutionPolicy Bypass -File tools/serve.ps1
```

Then visit `http://localhost:8080`.

## Structure

- `index.html` - homepage
- `about.html` - company profile
- `products.html` - searchable and filterable catalogue
- `experience.html` - quick-commerce supply experience
- `export-capabilities.html` - export process
- `contact.html` - contact and enquiry form
- `products/*.html` - individual product pages
- `css/` - shared styles
- `js/` - navigation, catalogue filters and enquiry behaviour
- `assets/images/` - logo, supplied compliance images and downloaded local photography

## Updating products

Approved products are maintained in `js/products.js`. Each product needs a name, category, description, variants, applications and optional HS code and image filename.

After changing `js/products.js`, regenerate all 16 detail pages:

```powershell
powershell -ExecutionPolicy Bypass -File tools/generate-products.ps1
```

## Updating contact information

Update the phone, email and office addresses consistently in the page headers, footers and `contact.html`.

## Enquiry form configuration

The current form opens the visitor's email application and prepares an email addressed to `pluckneatme@gmail.com`. It does not pretend to deliver submissions through a configured server.

For direct server-side delivery, connect `js/enquiry.js` to the chosen email or form service and add the API endpoint. No API credentials are included in this project.
