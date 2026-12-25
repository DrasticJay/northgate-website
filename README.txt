NORTHGATE STUDIOS WEBSITE
=========================
A static store site (no build step) on GitHub Pages: index.html, style.css, app.js, config.js, data.js, store.js.
Names, prices and the checkout come live from Tebex (Headless API). Customers fill their cart here,
sign in with Cfx.re at checkout, then pay on Tebex.

WHAT EACH FILE IS FOR
- config.js: the settings you change most. Each one is explained in the file:
    announcement   the thin strip at the top (visitors can close it; new text shows again)
    discord        your Discord invite. Use one that never expires: the live member count comes from it
    youtube        your channel link (empty hides the icon)
    released       which Tebex packages can be bought
    order          the order scripts appear in everywhere
    groups         Jobs / Crime / Vehicles / Server & world. Each script in exactly one
    featured       the Hand-picked carousel on the home page
    latestRelease  0 = the newest changelog entry; or a Tebex id to pick the Latest release card yourself
    bundle         the Complete Pack id and the scripts in it. Savings are worked out live from Tebex prices
    heroVideo      a short silent .mp4 for the home page hero (empty shows the picture stack)
    trailers       { tebexId: 'YouTube video id' }: plays first in that script's gallery, only after a click
    shots          UI pictures in assets/shots/<name>-1.jpg ... (make an 800px wide <name>-1-800.jpg copy too)
    reviews        ONLY real reviews from people who agreed. The section stays hidden while it's empty
- data.js: everything the site says about each script (version, highlights, features, numbered rows,
  stats, setup, commands, specs, exports, FAQ, links to other Northgate scripts, changelog, roadmap).
  Only write what the script really does. "perf" (resmon numbers) stays out until you've measured them:
  the Performance section only shows when a script has perf: { idle: '0.00', active: '0.02', server: '0.01' }.
- store.js: a copy of the Tebex catalogue so the page draws straight away and still works when a browser
  blocks Tebex. Live Tebex prices replace it as soon as they arrive. Refresh it when you change prices.
- assets/covers: <key>.jpg (1600x900) and <key>-sq.jpg (1000x1000), with smaller -800 and -sq-400 copies
  used on cards. The 4 sizes must exist for every script.

ADDING A NEW SCRIPT
1. Add it on Tebex. 2. Add a block for it in data.js -> products under its Tebex id.
3. Add the id to config.js -> released, order and one group. 4. Add its covers. 5. Add a changelog line.
If a Tebex package has no data.js block it isn't shown, and the browser console says so.
If two products ever share a name, the console warns about it.

PRICES AND VAT
- Prices shown are Tebex's total_price, what the customer pays. When Tebex includes VAT the product
  page and cart say "inc. VAT".

NOTES
- config.js holds your Tebex PUBLIC token. That one is meant to be public. Never put the Private Key in any file here.
- The Content Security Policy in index.html only allows Tebex, Discord (member count) and
  youtube-nocookie.com (trailers). Add a host there before using anything else.
- Checkout needs the site to be on a real web address (https). Opening index.html from your computer shows the
  store but checkout won't come back to it.
