/* =========================================================
   SugarPlush – shared storefront logic
   Front-end only: catalog, cart, demo sign-in and orders are
   kept in localStorage so the site runs without a server.
   ========================================================= */
(function () {
    "use strict";

    // ---------- Catalog ----------
    const CATEGORIES = [
        { id: "farm", name: "Farm Friends", emoji: "🐮" },
        { id: "fantasy", name: "Fantasy", emoji: "🦄" },
        { id: "pets", name: "Pets", emoji: "🐶" },
        { id: "wild", name: "Wildlife", emoji: "🦁" },
        { id: "arctic", name: "Arctic & Ocean", emoji: "🐧" }
    ];

    const PRODUCTS = [
        {
            id: "moomoo", sku: 1, name: "MooMoo", emoji: "🐮", category: "farm",
            title: "MooMoo Cow Plushie – Ultra-Soft 12\" Stuffed Animal, Spotted Farm Friend",
            price: 25, listPrice: 32, rating: 4.8, reviews: 2143, badge: "best", added: 3,
            images: [
                "https://i.pinimg.com/736x/da/71/fe/da71fee1960d46dda65011cb5fbac93d.jpg",
                "https://i.pinimg.com/736x/9b/89/82/9b8982ad619de45c7a8d8f8460d921a8.jpg"
            ],
            bullets: ["Cloud-soft minky fabric with signature black-and-white spots", "Embroidered eyes, safe for ages 0+", "Machine washable on gentle cycle", "Comes gift-ready in a SugarPlush ribbon box"],
            size: "12 in (30 cm)", material: "Polyester minky, hypoallergenic fill"
        },
        {
            id: "unicorn", sku: 2, name: "Unicorn Plushy", emoji: "🦄", category: "fantasy",
            title: "Sparkle Unicorn Plushie – Pastel Rainbow Mane, Glitter Horn, 11\"",
            price: 20, listPrice: 26, rating: 4.7, reviews: 1876, badge: "deal", added: 6,
            images: ["https://i.pinimg.com/736x/50/3d/18/503d18a3561fadaeb60c5a93ce1e4ebc.jpg"],
            bullets: ["Pastel rainbow mane and soft satin horn", "Squishy, huggable shape for bedtime cuddles", "Surface washable", "A magical gift for birthdays and holidays"],
            size: "11 in (28 cm)", material: "Plush velour, satin accents"
        },
        {
            id: "aristocat", sku: 3, name: "Aristocat", emoji: "🐱", category: "pets",
            title: "Aristocat Kitty Plushie – Fluffy White Cat with Pink Bow, 10\"",
            price: 18, listPrice: null, rating: 4.6, reviews: 932, badge: null, added: 4,
            images: ["https://i.pinimg.com/736x/ba/29/79/ba29790107f4599b5382d23e745b2cee.jpg"],
            bullets: ["Extra-fluffy long-pile fur", "Hand-tied pink satin bow", "Weighted beans for a relaxed sit", "Perfect desk or shelf buddy"],
            size: "10 in (25 cm)", material: "Long-pile faux fur"
        },
        {
            id: "pingu", sku: 4, name: "Pingu", emoji: "🐧", category: "arctic",
            title: "Pingu Penguin Plushie – Chubby Arctic Penguin, Super Squishy, 12\"",
            price: 22, listPrice: null, rating: 4.9, reviews: 3012, badge: "choice", added: 5,
            images: ["https://i.pinimg.com/736x/21/35/8d/21358d9c94f2a1046e42d3a363250971.jpg"],
            bullets: ["Round, squishy body made for hugging", "Soft felt beak and wings", "Machine washable", "Our most-loved plushie in Toronto"],
            size: "12 in (30 cm)", material: "Spandex-blend plush, memory-foam fill"
        },
        {
            id: "marty", sku: 5, name: "Marty", emoji: "🦓", category: "wild",
            title: "Marty Zebra Plushie – Striped Safari Friend with Soft Mane, 14\"",
            price: 32, listPrice: null, rating: 4.5, reviews: 611, badge: null, added: 2,
            images: ["https://i.pinimg.com/736x/c0/f9/56/c0f9566ddd02ee6eb877f4db0be16125.jpg"],
            bullets: ["Bold printed stripes that never fade", "Brushed yarn mane and tail", "Standing pose, stable base", "Great for safari-themed nurseries"],
            size: "14 in (36 cm)", material: "Printed short-pile plush"
        },
        {
            id: "simba", sku: 6, name: "Simba", emoji: "🦁", category: "wild",
            title: "Simba Lion Plushie – Fluffy Shaggy Mane, Jumbo 16\" Floppy Cuddle Lion",
            price: 45, listPrice: 55, rating: 4.9, reviews: 4210, badge: "best", added: 1,
            images: ["https://i.pinimg.com/736x/75/d0/e9/75d0e93f33e8e05bf571d4c46a055436.jpg"],
            bullets: ["Jumbo size with an extra-fluffy shaggy mane", "Premium double-stitched seams", "Surface washable", "A king-sized hug for all ages"],
            size: "16 in (40 cm)", material: "Premium velboa, shaggy mane"
        },
        {
            id: "bugs", sku: 7, name: "Bugs Bunny", emoji: "🐰", category: "pets",
            title: "Bugs Bunny Plushie – Floppy-Ear Bunny, Velvety Soft, 13\"",
            price: 25, listPrice: 29, rating: 4.7, reviews: 1502, badge: "deal", added: 7,
            images: [
                "https://i.pinimg.com/736x/14/9f/ef/149fefff3be2e123a00aa5fabdd7d5ec.jpg",
                "https://i.pinimg.com/736x/18/02/57/180257c648cdb3a9be6830a35991756d.jpg"
            ],
            bullets: ["Long floppy ears with satin lining", "Velvety soft, lightweight body", "Machine washable", "Easter and baby-shower favourite"],
            size: "13 in (33 cm)", material: "Velvet plush"
        },
        {
            id: "clifford", sku: 8, name: "Clifford", emoji: "🐶", category: "pets",
            title: "Clifford Puppy Plushie – Floppy Red Dog, Kid-Safe, 10\"",
            price: 15, listPrice: 19, rating: 4.4, reviews: 788, badge: "new", added: 8,
            images: ["https://i.pinimg.com/736x/0f/b3/7c/0fb37c7a5681d00b54b2533c48c2b932.jpg"],
            bullets: ["Bright, floppy and endlessly huggable", "Kid-safe stitched features", "Machine washable", "Lightweight, easy to take everywhere"],
            size: "10 in (25 cm)", material: "Soft polyester plush"
        }
    ];

    const AVATAR = "https://www.legeland.dk/media/produkter/Squishmallows/Squishmallows_30_cm_Peety_-_Den_Pink_plettede_Gris__/squishmallows_30_cm_peety_den_pink_plettede_gris_1/squishmallows_30_cm_peety_den_pink_plettede_gris_1_full.png";
    const WAREHOUSE = { name: "SugarPlush Toronto Hub", address: "220 Yonge St, Toronto, ON M5B 2H1" };
    const TRUCKS = ["TRK111", "TRK133", "TRK562", "TRK456"];
    const DRIVERS = ["Priya S.", "Marcus L.", "Aisha K.", "Daniel R.", "Sofia M.", "Kenji T."];
    const VEHICLES = ["Pink Ford Transit · Electric", "Mercedes eSprinter", "Ram ProMaster EV"];
    const FREE_SHIP_MIN = 35;
    const TAX_RATE = 0.13; // Ontario HST
    const WINDOWS = [
        { id: "am", label: "8 AM – 12 PM", start: 8, end: 12 },
        { id: "mid", label: "12 PM – 4 PM", start: 12, end: 16 },
        { id: "pm", label: "4 PM – 8 PM", start: 16, end: 20 }
    ];

    // ---------- Storage ----------
    const KEYS = { cart: "sp_cart", saved: "sp_saved", user: "sp_user", accounts: "sp_accounts", orders: "sp_orders", recent: "sp_recent" };
    const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
    const store = (k, v) => localStorage.setItem(k, JSON.stringify(v));

    // ---------- Helpers ----------
    const $ = (s, r) => (r || document).querySelector(s);
    const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
    const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const money = (n) => "$" + Number(n || 0).toFixed(2);
    const priceHtml = (n, cls) => {
        const [w, c] = Number(n).toFixed(2).split(".");
        return `<span class="price ${cls || ""}"><span class="sym">$</span><span class="whole">${w}</span><span class="cents">${c}</span></span>`;
    };
    const starsHtml = (r) => `<span class="stars" style="--r:${r}" role="img" aria-label="${r} out of 5 stars"></span>`;
    const getProduct = (id) => PRODUCTS.find((p) => p.id === id);
    const catName = (id) => (CATEGORIES.find((c) => c.id === id) || {}).name || "";
    const param = (k) => new URLSearchParams(location.search).get(k);
    const hash = (s) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
    const pct = (p) => (p.listPrice ? Math.round((1 - p.price / p.listPrice) * 100) : 0);

    const startOfDay = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
    const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
    const dayDiff = (a, b) => Math.round((startOfDay(a) - startOfDay(b)) / 86400000);
    const fmtDate = (d, o) => new Date(d).toLocaleDateString("en-CA", o || { weekday: "long", month: "long", day: "numeric" });
    const fmtShort = (d) => new Date(d).toLocaleDateString("en-CA", { month: "short", day: "numeric", year: "numeric" });
    const fmtTime = (d) => new Date(d).toLocaleTimeString("en-CA", { hour: "numeric", minute: "2-digit" });
    const relDay = (d, now) => {
        const diff = dayDiff(d, now || new Date());
        if (diff === 0) return "today";
        if (diff === 1) return "tomorrow";
        if (diff === -1) return "yesterday";
        return fmtDate(d, { weekday: "long", month: "short", day: "numeric" });
    };

    // ---------- Auth (demo only) ----------
    const getUser = () => load(KEYS.user, null);
    function signIn(email, profile) {
        const accounts = load(KEYS.accounts, {});
        const key = email.toLowerCase();
        const existing = accounts[key];
        const user = Object.assign({ email: key, name: titleCase(key.split("@")[0].replace(/[._-]+/g, " ")) }, existing || {}, profile || {});
        accounts[key] = user;
        store(KEYS.accounts, accounts);
        store(KEYS.user, user);
        return user;
    }
    function updateUser(patch) {
        const u = getUser(); if (!u) return null;
        const next = Object.assign({}, u, patch);
        store(KEYS.user, next);
        const accounts = load(KEYS.accounts, {}); accounts[next.email] = next; store(KEYS.accounts, accounts);
        return next;
    }
    function signOut() { localStorage.removeItem(KEYS.user); location.href = "index.html"; }
    const titleCase = (s) => s.replace(/\b\w/g, (c) => c.toUpperCase()).trim();
    const firstName = (u) => (u && u.name ? u.name.split(" ")[0] : "");

    // ---------- Cart ----------
    const getCart = () => load(KEYS.cart, []).filter((l) => getProduct(l.id));
    const setCart = (c) => { store(KEYS.cart, c); updateCartCount(true); };
    const cartCount = () => getCart().reduce((s, l) => s + l.qty, 0);
    const cartLines = () => getCart().map((l) => Object.assign({ product: getProduct(l.id) }, l));
    const cartSubtotal = () => cartLines().reduce((s, l) => s + l.product.price * l.qty, 0);
    function addToCart(id, qty) {
        qty = Math.max(1, parseInt(qty, 10) || 1);
        const cart = getCart();
        const line = cart.find((l) => l.id === id);
        if (line) line.qty = Math.min(10, line.qty + qty); else cart.push({ id, qty: Math.min(10, qty) });
        setCart(cart);
        const p = getProduct(id);
        toast(`<img src="${p.images[0]}" alt="">
            <div><div class="t-title">✔ Added to cart</div>
            <div class="muted" style="font-size:12px">${esc(p.name)} · Cart subtotal ${money(cartSubtotal())}</div>
            <div class="t-actions"><a class="btn btn-secondary btn-sm" href="cart.html">Go to Cart</a><a class="btn btn-primary btn-sm" href="checkout.html">Checkout</a></div></div>`);
    }
    function setQty(id, qty) {
        let cart = getCart();
        if (qty <= 0) cart = cart.filter((l) => l.id !== id);
        else cart.forEach((l) => { if (l.id === id) l.qty = Math.min(10, qty); });
        setCart(cart);
    }
    const getSaved = () => load(KEYS.saved, []).filter((id) => getProduct(id));
    function saveForLater(id) { const s = getSaved(); if (!s.includes(id)) s.push(id); store(KEYS.saved, s); setQty(id, 0); }
    function moveToCart(id) { store(KEYS.saved, getSaved().filter((x) => x !== id)); const c = getCart(); if (!c.find((l) => l.id === id)) c.push({ id, qty: 1 }); setCart(c); }
    function removeSaved(id) { store(KEYS.saved, getSaved().filter((x) => x !== id)); }

    function pricing(subtotal, speed) {
        let shipping = 0;
        if (speed === "same") shipping = 7.99;
        else if (speed === "next") shipping = subtotal >= FREE_SHIP_MIN ? 0 : 5.99;
        else shipping = 0;
        const tax = Math.round((subtotal + shipping) * TAX_RATE * 100) / 100;
        return { subtotal, shipping, tax, total: Math.round((subtotal + shipping + tax) * 100) / 100 };
    }

    // ---------- Recently viewed ----------
    function trackView(id) { const r = load(KEYS.recent, []).filter((x) => x !== id); r.unshift(id); store(KEYS.recent, r.slice(0, 8)); }
    const recentViews = () => load(KEYS.recent, []).filter((id) => getProduct(id));

    // ---------- Orders ----------
    function genOrderId() {
        const r = (n) => String(Math.floor(Math.random() * Math.pow(10, n))).padStart(n, "0");
        return `702-${r(7)}-${r(7)}`;
    }
    function dispatchInfo(id) {
        const h = hash(id);
        return {
            truck: { code: TRUCKS[h % TRUCKS.length], driver: DRIVERS[h % DRIVERS.length], vehicle: VEHICLES[h % VEHICLES.length], rating: (4.7 + (h % 3) / 10).toFixed(1) },
            tracking: "SPX" + String(h).padStart(10, "0").slice(0, 10),
            distanceKm: 4 + (h % 24),
            stopsTotal: 10 + (h % 9)
        };
    }

    function windowFor(dateObj, win) {
        const s = new Date(dateObj); s.setHours(win.start, 0, 0, 0);
        const e = new Date(dateObj); e.setHours(win.end, 0, 0, 0);
        return { start: s, end: e };
    }

    function createOrder({ address, payment, speed, windowId, instructions }) {
        const lines = cartLines();
        if (!lines.length) throw new Error("Your cart is empty");
        const now = new Date();
        const win = WINDOWS.find((w) => w.id === windowId) || WINDOWS[1];
        const day = speed === "same" ? now : speed === "next" ? addDays(now, 1) : addDays(now, 4);
        const w = windowFor(day, win);
        const id = genOrderId();
        const sub = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
        const order = Object.assign({
            id,
            createdAt: now.toISOString(),
            items: lines.map((l) => ({ id: l.id, name: l.product.name, title: l.product.title, price: l.product.price, qty: l.qty, image: l.product.images[0] })),
            address, payment, speed, windowLabel: win.label,
            deliveryStart: w.start.toISOString(), deliveryEnd: w.end.toISOString(),
            instructions: instructions || ""
        }, pricing(sub, speed), dispatchInfo(id));
        const orders = load(KEYS.orders, []);
        orders.unshift(order);
        store(KEYS.orders, orders);
        setCart([]);
        return order;
    }

    // Demo orders are regenerated relative to "now" so the site always has
    // an example in each state (out for delivery, arriving tomorrow, delivered).
    function demoOrders() {
        const u = getUser();
        const now = new Date();
        const address = (u && u.address) || { name: (u && u.name) || "Sugar Plush", street: "350 Victoria St", city: "Toronto", state: "ON", zip: "M5B 2K3", country: "Canada", phone: "4165550123" };
        const payment = (u && u.card) || { brand: "VISA", last4: "4242" };
        const mk = (id, createdAt, items, speed, start, end, windowLabel) => {
            const its = items.map(([pid, qty]) => { const p = getProduct(pid); return { id: pid, name: p.name, title: p.title, price: p.price, qty, image: p.images[0] }; });
            const sub = its.reduce((s, i) => s + i.price * i.qty, 0);
            return Object.assign({ id, demo: true, createdAt: createdAt.toISOString(), items: its, address, payment, speed, windowLabel, deliveryStart: start.toISOString(), deliveryEnd: end.toISOString(), instructions: "Leave at front door if no answer" }, pricing(sub, speed), dispatchInfo(id));
        };
        const h = (d, hrs) => new Date(d.getTime() + hrs * 3600000);
        const roundH = (d) => { const x = new Date(d); x.setMinutes(0, 0, 0); return x; };
        const ofdStart = roundH(h(now, -1)); const ofdEnd = h(ofdStart, 4);
        const tmr = windowFor(addDays(now, 1), WINDOWS[0]);
        const past = windowFor(addDays(now, -6), WINDOWS[1]);
        return [
            mk("702-4418265-3390117", h(now, -20), [["pingu", 1], ["moomoo", 2]], "next", ofdStart, ofdEnd, `${fmtTime(ofdStart)} – ${fmtTime(ofdEnd)}`),
            mk("702-9921034-5512876", h(now, -5), [["simba", 1]], "next", tmr.start, tmr.end, WINDOWS[0].label),
            mk("702-1187730-0045219", addDays(now, -8), [["unicorn", 1], ["bugs", 1], ["clifford", 1]], "standard", past.start, past.end, WINDOWS[1].label)
        ];
    }

    const getOrders = () => load(KEYS.orders, []).concat(demoOrders())
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const getOrder = (id) => getOrders().find((o) => o.id === id);

    // Shipment milestones derived from timestamps.
    function timeline(order, nowArg) {
        const now = nowArg || new Date();
        const created = new Date(order.createdAt);
        const start = new Date(order.deliveryStart);
        const end = new Date(order.deliveryEnd);
        const sameDay = dayDiff(start, created) === 0;
        let shipped, ofd;
        if (sameDay) { shipped = new Date(created); ofd = new Date(created); }
        else {
            const dayBefore = addDays(start, -1); dayBefore.setHours(16, 30, 0, 0);
            shipped = new Date(Math.max(created.getTime() + 2 * 3600000, dayBefore.getTime()));
            ofd = new Date(start); ofd.setHours(Math.min(7, start.getHours()), 15, 0, 0);
            if (ofd > start) ofd = new Date(start.getTime() - 45 * 60000);
            if (shipped > ofd) shipped = new Date(ofd.getTime() - 3 * 3600000);
        }
        const delivered = new Date(end.getTime() - 35 * 60000);
        const steps = [
            { key: "ordered", label: "Ordered", icon: "✓", time: created },
            { key: "shipped", label: "Shipped", icon: "📦", time: shipped },
            { key: "ofd", label: "Out for delivery", icon: "🚚", time: ofd },
            { key: "delivered", label: "Delivered", icon: "🏠", time: delivered }
        ];
        let idx = 0;
        steps.forEach((s, i) => { s.done = now >= s.time; if (s.done) idx = i; });
        const status = steps[idx].key;
        let progress = 0, stopsAway = null;
        if (status === "ofd") {
            progress = Math.min(0.95, Math.max(0.05, (now - ofd) / (delivered - ofd)));
            stopsAway = Math.max(1, Math.ceil((1 - progress) * order.stopsTotal));
        } else if (status === "delivered") progress = 1;
        return { steps, idx, status, progress, stopsAway, ofd, delivered, start, end, created, shipped };
    }

    function statusText(order, t) {
        t = t || timeline(order);
        switch (t.status) {
            case "delivered": return { cls: "delivered", head: `Delivered ${relDay(t.delivered)}`, sub: `Your package was left at the front door at ${fmtTime(t.delivered)}.` };
            case "ofd": return { cls: "ofd", head: `Arriving today by ${fmtTime(t.end)}`, sub: `Out for delivery · ${t.stopsAway} stop${t.stopsAway === 1 ? "" : "s"} away` };
            case "shipped": return { cls: "", head: `Arriving ${relDay(t.start)}`, sub: `Shipped · expected ${order.windowLabel}` };
            default: return { cls: "", head: `Arriving ${relDay(t.start)}`, sub: "Preparing for shipment" };
        }
    }

    function activityLog(order, t) {
        t = t || timeline(order);
        const now = new Date();
        const ev = [];
        const add = (time, text, loc) => { if (time <= now) ev.push({ time, text, loc }); };
        add(t.created, "Order placed", "SugarPlush.ca");
        add(new Date(Math.min(t.created.getTime() + 60000, Math.max(t.created.getTime(), t.shipped.getTime() - 120000))), "Payment confirmed", "Secure checkout");
        add(new Date(Math.max(t.created.getTime(), Math.min(t.shipped.getTime() - 60000, t.created.getTime() + 45 * 60000))), "Package prepared and labelled", WAREHOUSE.name);
        add(t.shipped, "Shipped – departed sort facility", WAREHOUSE.name);
        if (dayDiff(t.start, t.created) > 1) add(new Date(t.ofd.getTime() - 2 * 3600000), "Arrived at local delivery station", "Toronto, ON");
        add(t.ofd, `Out for delivery on truck ${order.truck.code}`, "Toronto, ON");
        if (t.status === "ofd") {
            const halfway = new Date(t.ofd.getTime() + (t.delivered - t.ofd) * 0.4);
            add(halfway, "Driver is making deliveries in your area", `${order.address.city}, ${order.address.state}`);
        }
        add(t.delivered, "Delivered – left at front door", `${order.address.city}, ${order.address.state}`);
        return ev.sort((a, b) => a.time - b.time).reverse();
    }

    // ---------- Toasts ----------
    function toast(html, kind) {
        let wrap = $(".toast-wrap");
        if (!wrap) { wrap = document.createElement("div"); wrap.className = "toast-wrap"; wrap.setAttribute("aria-live", "polite"); document.body.appendChild(wrap); }
        const t = document.createElement("div");
        t.className = "toast " + (kind || "");
        t.innerHTML = html;
        wrap.appendChild(t);
        setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 300); }, 4200);
    }
    const info = (msg) => toast(`<div><div class="t-title">${esc(msg)}</div></div>`, "info");

    // ---------- Product card markup ----------
    function badgeHtml(p) {
        if (p.badge === "best") return `<span class="pill pill-best">Best Seller</span>`;
        if (p.badge === "deal") return `<span class="pill pill-deal">Limited time deal</span>`;
        if (p.badge === "choice") return `<span class="pill pill-choice">SugarPlush's Choice</span>`;
        if (p.badge === "new") return `<span class="pill pill-new">New</span>`;
        return "";
    }
    function deliveryPromise() {
        const now = new Date();
        const cutoff = new Date(now); cutoff.setHours(14, 0, 0, 0);
        return now < cutoff ? `<b>FREE</b> delivery <b>Tomorrow</b> on orders over $${FREE_SHIP_MIN}. Or same-day delivery <b>today</b>` : `<b>FREE</b> delivery <b>${fmtDate(addDays(now, 1), { weekday: "short", month: "short", day: "numeric" })}</b> on orders over $${FREE_SHIP_MIN}`;
    }
    function productCard(p) {
        return `<article class="p-card">
            <a class="p-img-wrap" href="product.html?id=${p.id}"><img loading="lazy" src="${p.images[0]}" alt="${esc(p.title)}"><span class="p-badge">${badgeHtml(p)}</span></a>
            <div class="p-body">
                <a class="p-title" href="product.html?id=${p.id}">${esc(p.title)}</a>
                <div class="rating-line">${starsHtml(p.rating)}<a href="product.html?id=${p.id}#reviews">${p.reviews.toLocaleString()}</a></div>
                <div>${priceHtml(p.price, "price-md")} ${p.listPrice ? `<span class="list-price">List: <s>${money(p.listPrice)}</s></span>` : ""}</div>
                <div class="p-delivery">${deliveryPromise()}</div>
                <div class="p-actions"><button class="btn btn-primary btn-sm" data-add="${p.id}">Add to cart</button></div>
            </div></article>`;
    }
    function miniCard(p) {
        const off = pct(p);
        return `<a class="mini-card" href="product.html?id=${p.id}">
            <img class="mc-img" loading="lazy" src="${p.images[0]}" alt="${esc(p.title)}">
            ${off ? `<div class="mc-deal"><span class="pill pill-deal">${off}% off</span><span style="color:#cc0c39;font-weight:600">Deal</span></div>` : ""}
            <div style="margin-top:6px">${priceHtml(p.price)} ${p.listPrice ? `<span class="list-price"><s>${money(p.listPrice)}</s></span>` : ""}</div>
            <div class="mc-title">${esc(p.title)}</div>
            <div class="rating-line">${starsHtml(p.rating)}<span class="muted">${p.reviews.toLocaleString()}</span></div></a>`;
    }
    function scroller(items) {
        return `<div class="scroller"><button class="scroller-btn left" aria-label="Scroll left">‹</button>
            <div class="scroller-track">${items.map(miniCard).join("")}</div>
            <button class="scroller-btn right" aria-label="Scroll right">›</button></div>`;
    }
    function wireScrollers(root) {
        $$(".scroller", root).forEach((s) => {
            const t = $(".scroller-track", s);
            $(".left", s).onclick = () => t.scrollBy({ left: -t.clientWidth * 0.8 });
            $(".right", s).onclick = () => t.scrollBy({ left: t.clientWidth * 0.8 });
        });
    }

    // ---------- Header / footer ----------
    const ICONS = {
        search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
        pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>`,
        cart: `<svg viewBox="0 0 40 34" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M2 4h6l4 19h20l4-14H11"/><circle cx="15" cy="29" r="2.5" fill="currentColor"/><circle cx="29" cy="29" r="2.5" fill="currentColor"/></svg>`,
        lock: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`
    };

    function renderHeader() {
        const el = $("#site-header"); if (!el) return;
        const u = getUser();
        const deliverTo = u && u.address ? `${esc(u.address.city)} ${esc((u.address.zip || "").split(" ")[0])}` : "Toronto M5B";
        const q = param("q") || ""; const cat = param("cat") || "";
        el.outerHTML = `
        <a class="skip-link" href="#main">Skip to main content</a>
        <header class="site-header" id="top">
          <div class="nav-belt">
            <a class="nav-item nav-logo" href="index.html" aria-label="SugarPlush home"><span class="logo-mark">🧸</span><span class="logo-text">SugarPlush</span><span class="logo-tld">.ca 🎀</span></a>
            <a class="nav-item nav-deliver" href="${u ? "account.html#addresses" : "signin.html"}">${ICONS.pin}<span><span class="l1">Deliver to ${u ? esc(firstName(u)) : ""}</span><span class="l2" style="display:block">${deliverTo}</span></span></a>
            <form class="nav-search" action="shopping.html" role="search" autocomplete="off">
              <select name="cat" aria-label="Search in category"><option value="">All</option>${CATEGORIES.map((c) => `<option value="${c.id}" ${c.id === cat ? "selected" : ""}>${c.name}</option>`).join("")}</select>
              <input name="q" type="search" placeholder="Search SugarPlush" value="${esc(q)}" aria-label="Search SugarPlush">
              <button type="submit" aria-label="Go">${ICONS.search}</button>
              <ul class="search-suggest" hidden></ul>
            </form>
            <div class="nav-account">
              <a class="nav-item" href="${u ? "account.html" : "signin.html"}">
                ${u ? `<img class="avatar" src="${AVATAR}" alt="">` : ""}
                <span><span class="l1">Hello, ${u ? esc(firstName(u)) : "sign in"}</span><span class="l2" style="display:block">Account &amp; Lists ▾</span></span>
              </a>
              <div class="flyout" role="menu">
                ${u ? `<h4>Hi, ${esc(u.name)}</h4>` : `<div class="flyout-cta"><a class="btn btn-primary" href="signin.html?redirect=${encodeURIComponent(location.pathname.split("/").pop() + location.search)}">Sign in</a>New customer? <a href="signup.html">Start here.</a></div>`}
                <h4>Your Account</h4>
                <a href="account.html">Account overview</a>
                <a href="orders.html">Your Orders</a>
                <a href="delivery.html">Track a package</a>
                <a href="cart.html">Your Cart</a>
                ${u ? `<a href="#" data-signout>Sign out</a>` : ""}
              </div>
            </div>
            <a class="nav-item nav-orders" href="orders.html"><span class="l1">Returns</span><span class="l2">&amp; Orders</span></a>
            <a class="nav-item nav-cart" href="cart.html" aria-label="Cart"><span class="cart-icon">${ICONS.cart}<span class="cart-count">${cartCount()}</span></span><span class="l2">Cart</span></a>
          </div>
          <nav class="nav-main" aria-label="Shop by">
            <button class="nav-all" type="button" aria-controls="drawer" aria-expanded="false">☰ All</button>
            <a href="shopping.html?deals=1">Today's Deals</a>
            <a href="shopping.html?sort=rating">Best Sellers</a>
            <a href="shopping.html?sort=new">New Arrivals</a>
            ${CATEGORIES.map((c) => `<a href="shopping.html?cat=${c.id}">${c.name}</a>`).join("")}
            <a href="delivery.html">Track Package</a>
            <a href="account.html#help">Customer Service</a>
            <span class="nav-promo">🎀 FREE delivery on orders over $${FREE_SHIP_MIN}</span>
          </nav>
        </header>
        <div class="drawer-backdrop"></div>
        <button class="drawer-close" aria-label="Close menu">✕</button>
        <aside class="drawer" id="drawer" aria-label="All categories">
          <div class="drawer-head">${u ? `<img src="${AVATAR}" alt="">` : "👤"} Hello, ${u ? esc(firstName(u)) : "sign in"}</div>
          <section><h3>Trending</h3><a href="shopping.html?sort=rating">Best Sellers <span>›</span></a><a href="shopping.html?sort=new">New Arrivals <span>›</span></a><a href="shopping.html?deals=1">Today's Deals <span>›</span></a></section>
          <section><h3>Shop by Category</h3>${CATEGORIES.map((c) => `<a href="shopping.html?cat=${c.id}">${c.emoji} ${c.name} <span>›</span></a>`).join("")}<a href="shopping.html">All plushies <span>›</span></a></section>
          <section><h3>Help &amp; Settings</h3><a href="account.html">Your Account</a><a href="orders.html">Your Orders</a><a href="delivery.html">Track a package</a>${u ? `<a href="#" data-signout>Sign out</a>` : `<a href="signin.html">Sign in</a>`}</section>
        </aside>`;
        wireHeader();
    }

    function wireHeader() {
        const open = () => { document.body.classList.add("drawer-open"); $(".nav-all").setAttribute("aria-expanded", "true"); };
        const close = () => { document.body.classList.remove("drawer-open"); $(".nav-all").setAttribute("aria-expanded", "false"); };
        $(".nav-all").onclick = open;
        $(".drawer-backdrop").onclick = close;
        $(".drawer-close").onclick = close;
        document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
        $$("[data-signout]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); signOut(); }));

        // live search suggestions
        const form = $(".nav-search"), input = $("input", form), list = $(".search-suggest", form);
        let active = -1;
        const render = () => {
            const v = input.value.trim().toLowerCase();
            if (!v) { list.hidden = true; return; }
            const hits = PRODUCTS.filter((p) => (p.title + " " + p.name + " " + catName(p.category)).toLowerCase().includes(v)).slice(0, 6);
            if (!hits.length) { list.hidden = true; return; }
            active = -1;
            list.innerHTML = hits.map((p) => `<li><a href="product.html?id=${p.id}"><img src="${p.images[0]}" alt="">${esc(p.name)} <span class="sugg-cat">in ${catName(p.category)}</span></a></li>`).join("");
            list.hidden = false;
        };
        input.addEventListener("input", render);
        input.addEventListener("focus", render);
        input.addEventListener("keydown", (e) => {
            const links = $$("a", list);
            if (list.hidden || !links.length) return;
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                active = (active + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
                links.forEach((l, i) => l.classList.toggle("active", i === active));
            } else if (e.key === "Enter" && active >= 0) { e.preventDefault(); location.href = links[active].href; }
        });
        document.addEventListener("click", (e) => { if (!form.contains(e.target)) list.hidden = true; });
    }

    function renderFooter() {
        const el = $("#site-footer"); if (!el) return;
        el.outerHTML = `
        <footer class="site-footer">
          <button class="back-to-top" type="button">Back to top</button>
          <div class="footer-links"><div class="cols">
            <div><h4>Get to Know Us</h4><a href="index.html#about">About SugarPlush</a><a href="shopping.html">Our Plushies</a><a href="shopping.html?sort=rating">Best Sellers</a><a href="shopping.html?sort=new">New Arrivals</a></div>
            <div><h4>Shop by Category</h4>${CATEGORIES.map((c) => `<a href="shopping.html?cat=${c.id}">${c.name}</a>`).join("")}</div>
            <div><h4>Delivery</h4><a href="delivery.html">Track a Package</a><a href="index.html#about">Same-Day Delivery in Toronto</a><a href="index.html#about">Shipping Rates &amp; Policies</a><a href="orders.html">Returns &amp; Replacements</a></div>
            <div><h4>Let Us Help You</h4><a href="account.html">Your Account</a><a href="orders.html">Your Orders</a><a href="cart.html">Your Cart</a><a href="account.html#help">Help &amp; Contact</a></div>
          </div></div>
          <div class="footer-bottom">
            <div class="foot-logo">🧸 SugarPlush 🎀</div>
            <div class="foot-meta"><span>🌐 English</span><span>$ CAD – Canadian Dollar</span><span>🇨🇦 Canada</span></div>
            <div>© 2025 SugarPlush. All Rights Reserved. 🎀 · Demo storefront – no real payments are processed.</div>
          </div>
        </footer>`;
        $(".back-to-top").onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function updateCartCount(bump) {
        const c = $(".cart-count"); if (!c) return;
        c.textContent = cartCount();
        if (bump) { c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); }
    }

    // Global "Add to cart" delegation
    document.addEventListener("click", (e) => {
        const b = e.target.closest("[data-add]");
        if (b) { e.preventDefault(); addToCart(b.dataset.add, b.dataset.qty || 1); }
    });
    window.addEventListener("storage", () => updateCartCount());

    // Replace any image that fails to load with a soft plushie placeholder.
    const FALLBACK = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text x="50" y="68" font-size="60" text-anchor="middle">🧸</text></svg>');
    document.addEventListener("error", (e) => {
        const img = e.target;
        if (img.tagName === "IMG" && !img.dataset.fallback) { img.dataset.fallback = "1"; img.classList.add("img-fallback"); img.src = FALLBACK; }
    }, true);

    function requireSignIn() {
        if (getUser()) return true;
        location.href = "signin.html?redirect=" + encodeURIComponent(location.pathname.split("/").pop() + location.search);
        return false;
    }

    document.addEventListener("DOMContentLoaded", () => { renderHeader(); renderFooter(); });

    window.SP = {
        CATEGORIES, PRODUCTS, WINDOWS, WAREHOUSE, FREE_SHIP_MIN, TAX_RATE, AVATAR, ICONS,
        $, $$, esc, money, priceHtml, starsHtml, getProduct, catName, param, pct, badgeHtml,
        fmtDate, fmtShort, fmtTime, relDay, dayDiff, addDays,
        getUser, signIn, signOut, updateUser, firstName, requireSignIn,
        getCart, setCart, cartLines, cartCount, cartSubtotal, addToCart, setQty, getSaved, saveForLater, moveToCart, removeSaved, pricing,
        trackView, recentViews,
        createOrder, getOrders, getOrder, timeline, statusText, activityLog,
        toast, info, productCard, miniCard, scroller, wireScrollers, deliveryPromise
    };
})();
