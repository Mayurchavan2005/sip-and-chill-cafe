# Sip and Chill Cafe — Website

![Sip and Chill Cafe website](screenshot.png)

Live site: https://sip-and-chill-cafe.netlify.app/

A website for Sip and Chill Cafe, a pure-veg cafe in Chakan, Pune. Customers can
browse the menu, build an order, and send it to the cafe on WhatsApp. The cafe
owner can manage the menu, prices, and orders from an admin panel.

## The problem

The cafe had no online presence. Customers could not see the menu or prices
before visiting, and the cafe took orders only by phone call. The owner wanted a
simple way for people to browse the full menu and place an order without the
cafe having to run a payment gateway.

## What it does

- Full menu with 93 items across 15 categories, plus 14 combos and meals, all
  with real prices and photos.
- Cart with quantity controls, variants (regular / large where they exist), and
  add-ons.
- Three order modes: Dine-in, Pickup, and Delivery.
- Checkout sends the order to the cafe on WhatsApp, with the customer's name,
  mobile number, order mode, and delivery address.
- Customer accounts: sign up and log in with a mobile number and password, or
  with Google. Logged-in customers can see their past orders. Guest checkout
  still works without an account.
- Admin panel: the owner can change menu items and prices, toggle availability,
  add or remove items, and move orders through new, confirmed, preparing, ready,
  delivered, and cancelled.
- Menu and orders are stored in a database, not in the page, so the owner can
  change them without touching the code.

## Tech stack

- HTML, CSS, and vanilla JavaScript. No framework.
- Supabase (Postgres + Auth) for the menu, orders, and customer accounts.
- Netlify for hosting.

## Running it locally

Serve the folder over HTTP. For example, from the project folder:

```
python -m http.server 8000
```

Then open http://localhost:8000 in a browser.

The menu loads from Supabase, so the site works fully only with the project's
Supabase credentials in `supabase-config.js`. Without them, the page falls back
to a built-in menu so it never renders empty.

## Project structure

```
index.html            Home page: hero, menu, combos, gallery, visit us, cart
styles.css            All styles
script.js             Menu rendering, cart, order modes, WhatsApp checkout
auth.html / auth.js   Customer sign in and sign up
admin.html            Admin panel (orders + menu management)
supabase-config.js    Public Supabase URL and anon key (no secrets in this file)
images/               Menu and gallery photos
screenshot.png        Screenshot of the live site (hero section)
```

## Challenges and learnings

- WhatsApp order links need the full international phone number. The first
  version used the 10-digit number and WhatsApp refused to open the chat.
  Adding the country code fixed it.
- Login has to be real. An earlier attempt accepted any password, which is
  useless for a real shop. The login now goes through Supabase Auth, so a wrong
  password fails and no session is created.
- The menu is read from the database, but the page still has to work if the
  database is unreachable. The fallback menu keeps the site usable.
- Row-level security on the database means a customer can only read their own
  rows, and only the admin account can read all orders.

## How it was built

I built this with an AI coding agent (Hermes), directing the design, the
features, and the fixes myself. I reviewed the result, tested it in the
browser, and fixed what was wrong — the WhatsApp number bug, the login
behaviour, and the menu data all came from my own testing. The Supabase
tables, the admin login, and the deployment were set up and verified by me.
