# ShopKart — Frontend of an E-Commerce Website

BCA Third Semester Mini Project (Practical)

A responsive e-commerce frontend built with **HTML5, CSS3 and JavaScript**.
No backend or database is used — product data is in `js/products.js` and
cart data is stored in the browser using `localStorage`.

**Faculty Coordinator:** Mr. Vikash Kumar Mishra

**Live Demo (GitHub Pages):** https://ayushbajpai-sudo.github.io/shopkart-ecommerce/

**GitHub Repository:** https://github.com/ayushbajpai-sudo/shopkart-ecommerce

---

## Features

- Home page with hero banner, categories and featured products
- Shop page with **search, category filter and sorting** (price / rating / discount)
- Product detail modal (View button)
- Shopping cart with quantity change, remove item, order summary,
  savings and delivery charge (free above ₹999)
- Cart saved in `localStorage` (remains after refresh)
- Checkout form with JavaScript validation and demo order confirmation
- Login / Register UI with validation
- About and Contact pages with validated contact form
- Fully responsive design for desktop, tablet and mobile

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Page structure (semantic tags, forms) |
| CSS3 | Styling, Flexbox, Grid, media queries, responsive layout |
| JavaScript | Rendering, search/filter/sort, cart, validation, localStorage |
| Git / GitHub Pages | Version control and free static hosting |

## Folder Structure

```text
ecommerce-frontend-bca/
|-- index.html        Home
|-- shop.html         Shop (search / filter / sort)
|-- cart.html         Shopping cart
|-- checkout.html     Checkout & order confirmation
|-- login.html        Login / Register
|-- about.html        About the project
|-- contact.html      Contact & FAQs
|-- css/style.css     All styling
|-- js/products.js    Product catalogue (24 demo products)
|-- js/app.js         Cart, rendering, search, filter, sort
|-- report/           Mini project report (DOCX + PDF), diagrams, screenshots
`-- README.md
```

## How to Run Locally

1. Download / extract the project ZIP.
2. Double-click `index.html`, **or** open the folder in VS Code and use
   the Live Server extension.
3. Add products to cart → open Cart → Checkout → place a demo order.

## How to Host on GitHub Pages (Free)

### Option A — Upload from browser (easiest)

1. Create a free account at https://github.com
2. Click **New Repository** → name it `shopkart-ecommerce` → **Public** → Create.
3. Click **uploading an existing file** and upload all project files
   (`index.html`, `shop.html`, `cart.html`, `checkout.html`, `login.html`,
   `about.html`, `contact.html`, `css/`, `js/`, `README.md`).
4. Go to **Settings → Pages**.
5. Source: **Deploy from a branch**, Branch: **main**, Folder: **/ (root)** → Save.
6. Wait 1–2 minutes. Your live link will appear, e.g.
   `https://ayushbajpai-sudo.github.io/shopkart-ecommerce/`

### Option B — Push using Git commands

```bash
git init
git add .
git commit -m "ShopKart e-commerce frontend - BCA mini project"
git branch -M main
git remote add origin https://github.com/ayushbajpai-sudo/shopkart-ecommerce.git
git push -u origin main
```

Then enable GitHub Pages as in Option A, steps 4–6.

## Submission (as per instructions)

- Report file: minimum 40 pages, spiral binding, page numbers, index,
  DFD / ER / flowchart / use case diagrams, screenshots and source code.
  Report is in `report/ShopKart-Mini-Project-Report.docx` and `.pdf` (53 pages).
  **Fill in your name, roll number, college and GitHub link before printing.**
- Bring the running project for demonstration.
- Email the **project link or ZIP file** to **doca.cgc@gmail.com**.
- Submit both hard copy (spiral-bound) and soft copy.

## Limitations & Future Scope

- Frontend only: no backend database, no real payment gateway, demo login.
- Future: PHP/Node.js backend + MySQL, secure authentication, payment
  gateway, admin panel, order tracking, wishlist and reviews.

## Demo Data Note

Product names, prices and ratings are demo data for educational purposes only.
No real orders or payments are processed.
