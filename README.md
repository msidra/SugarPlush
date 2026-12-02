# 🧸 SugarPlush 🎀

SugarPlush is a plushie storefront with Amazon-style navigation, built with plain **HTML, CSS and JavaScript**. It runs entirely in the browser: the catalog, cart, sign-in and orders are stored in `localStorage`, so no server or database is needed.

## Running it

Open `index.html` in a browser, or serve the folder with any static server (for example `npx serve .`) or GitHub Pages.

## Pages

| Page | What it does |
| --- | --- |
| `index.html` | Home page: hero carousel, category cards, Today's Deals and Best Sellers rows, recently viewed items |
| `shopping.html` | Search results and browsing, with department, rating, price and deals filters and sorting (`?q=`, `?cat=`, `?deals=1`, `?sort=`) |
| `product.html?id=…` | Product page: image gallery with zoom, buy box, delivery estimate, reviews, related items |
| `cart.html` | Cart with quantity steppers, save for later, free-delivery progress bar |
| `checkout.html` | Address, payment, delivery speed (same-day / next-day / standard), time window, review and place order |
| `delivery.html?id=…` | **Out for delivery / tracking page**: ETA and countdown, progress tracker, live map with truck position and stops away, driver and truck details, shipment activity, items, address, payment and full order summary, printable receipt |
| `orders.html` | Your Orders with tabs (out for delivery, not yet delivered, delivered) and order search |
| `account.html` | Account overview, saved address and card, help |
| `signin.html`, `signup.html` | Demo sign-in. Any email with a 6+ character password works |

Shared code lives in `app.js` (catalog, cart, demo auth, orders, header and footer) and `styles.css`.

## Demo data

Three sample orders are always shown, with dates generated relative to the current time: one **out for delivery**, one **arriving tomorrow** and one **delivered**. Orders you place with same-day delivery go straight to "out for delivery".

Only a card's brand and last four digits are kept, in your browser. No real payment is processed.

## Legacy files

The PHP files (`database.php`, `signin.php`, `process_payment.php`, etc.) are from the original MySQL version and are no longer used by the front end. The DB Maintenance pages have been removed.
