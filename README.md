# NexaMart

Multi-page responsive e-commerce storefront built with HTML5, Bootstrap 5.3, and Vanilla JavaScript, featuring live catalog search, `localStorage`-persisted authentication, a dynamic shopping cart with navbar dropdown, and bidirectional wishlist management.

- **Live Application:** [felobater-dawoud.github.io/NexaMart](https://felobater-dawoud.github.io/NexaMart/)
- **Repository:** [Felobater-Dawoud/NexaMart](https://github.com/Felobater-Dawoud/NexaMart)

### Technology Stack

| Layer | Technologies | Role |
| --- | --- | --- |
| Markup & Routing | HTML5 (`index.html`, `pages/index.html`, `pages/cart.html`, `pages/Login.html`, `pages/Register.html`) | Multi-page storefront architecture with root redirect to `pages/index.html` |
| Styling & Components | Bootstrap 5.3.6 (`css/bootstrap.min.css`), Custom CSS3 (`css/style.css`), Font Awesome (`webfonts/`) | Responsive navbar, product card grid, cart dropdown, badges, and icon system |
| Client Logic & State | Vanilla JavaScript ES6+ (`js/script.js`, `js/Login.js`, `js/Register.js`), `localStorage` | Live search filtering, client-side registration/login, persistent cart and wishlist state |
| Hosting | GitHub Pages | Static zero-build deployment |

---

## 1. Overview & Problem Solved

`NexaMart` demonstrates core client-side e-commerce engineering fundamentals—product discovery, session state handling, cart quantity accounting, and wishlist synchronization—without relying on heavy frontend frameworks or backend APIs. Every state transition persists seamlessly across browser refreshes and multi-page navigation via `localStorage`.

---

## 2. Application Preview

### Product Catalog & Dual-Mode Search

![NexaMart storefront view at 1440x900 showing Login and Register controls, dual-mode search bar, and responsive luxury accessory product cards](docs/screenshots/storefront.png)

- **Responsive Storefront (`pages/index.html`):** Displays the 9-item curated accessory catalog with instant Add/Remove cart buttons, wishlist heart toggles, and real-time filtering by product name or category.

### Shopping Cart & Wishlist Manager

![NexaMart cart and wishlist page showing Golden Watch and Gefilily Perfume in the cart totaling $165.00 alongside a saved wishlist item](docs/screenshots/cart-wishlist.png)

- **Dedicated Cart & Wishlist View (`pages/cart.html`):** Supports per-item quantity adjustments (`-` / `+`), live line-item subtotals and cart total calculation (`$165.00`), item removal, **Save to Wishlist**, and **Move to Cart** transfers.

---

## 3. Key Features & Technical Deep Dive

### Product Catalog & Live Search (`js/script.js`)

- **Curated Inventory (`AllProducts`):** Nine items across five categories — **Watches** (*Golden Watch* `$120`, *Silver Watch* `$90`), **Perfumes** (*Gefilily Perfume* `$45`, *Black Perfume* `$60`, *Visconti Perfume* `$50`), **Necklaces** (*Silver Necklace* `$30`, *Gold Necklace* `$25`), **Rings** (*Golden Ring* `$80`), and **Offers** (*Luxury Offer* `$110`).
- **Dual-Mode Search:** Users select `SearchByProductName` or `SearchByCategory`; results update dynamically on `input`, `Enter` keydown, or button click while preserving live heart/wishlist states (`refreshHeartStates`).

### Client-Side Auth Flow (`js/Register.js`, `js/Login.js`)

- **Registration & Login:** Validates required fields, persists `FirstName`, `LastName`, `UserName`, `Email`, `Password`, and `IsLoggedIn` in `localStorage`, and toggles between guest buttons (`Login` / `Register`) and the authenticated navbar state (`Hello, <UserName>`, cart badge dropdown, and `Logout`).

### Persistent Cart & Wishlist Architecture (`pages/cart.html`, `js/script.js`)

- **Synchronized Storage Keys:** Maintains `Cart`, `CartCount`, and `Wishlist` in `localStorage` so changes made in the navbar cart dropdown, main product grid, or dedicated `cart.html` view stay synchronized.
- **Event Delegation:** Uses single delegated click listeners on `document` to handle quantity increments/decrements, item deletion, cart-to-wishlist saving, and wishlist-to-cart transfers without rebinding listeners after re-renders.

---

## 4. Repository Structure

```text
NexaMart/
├── index.html                        # Root entry redirecting to ./pages/index.html
├── pages/
│   ├── index.html                    # Main storefront catalog and search interface
│   ├── cart.html                     # Shopping cart totals and wishlist management
│   ├── Login.html                    # Client-side login page
│   └── Register.html                 # Client-side account registration page
├── js/
│   ├── script.js                     # Catalog renderer, search, cart & wishlist controller
│   ├── Login.js                      # Login validation against localStorage credentials
│   ├── Register.js                   # Account creation and redirect flow
│   ├── bootstrap.bundle.min.js       # Bootstrap 5.3.6 bundle
│   └── all.min.js                    # Font Awesome script
├── css/
│   ├── bootstrap.min.css             # Bootstrap 5.3.6 styles
│   ├── all.min.css                   # Font Awesome styles
│   └── style.css                     # Custom storefront styles
├── images/                           # Brand logo and product photography
├── webfonts/                         # Local Font Awesome icon fonts
├── docs/
│   └── screenshots/                  # 1440x900 live application screenshots
│       ├── storefront.png
│       └── cart-wishlist.png
├── README.md
└── .gitignore
```

---

## 5. Local Setup & Usage

No build tools or package installation are required.

```bash
git clone https://github.com/Felobater-Dawoud/NexaMart.git
cd NexaMart
```

Serve the repository root with any static server:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` (automatically redirects to `pages/index.html`).
