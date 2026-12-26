// Northgate Studios website settings. Safe to edit.
window.NG_CONFIG = {
  // Tebex public token (Creator panel -> Developers -> API Keys -> "Public Token").
  // This one is meant to be public. Never put the Private Key here.
  token: '15byo-8eb64a6d658e12fc368fe8e36f7cc35f4164baa0',
  // Discord invite. Use one that never expires: the member count in the nav is read from it.
  discord: 'https://discord.gg/GmxkGzYWeh',
  youtube: '',            // your YouTube channel link, e.g. 'https://www.youtube.com/@northgate'. Empty hides the icon.
  currency: 'GBP',

  // The thin strip at the very top. Visitors can close it; change the text and it shows again.
  announcement: 'OUT NOW · 13 FiveM scripts + the Complete Pack · Free updates for 12 months',

  // Scripts that are on sale (Tebex package ids). Anything not listed can't be added to the cart.
  released: [7833152, 7822914, 7910250, 7822519, 7822918, 7822917, 7910241, 7910248, 7822915, 7822475, 7817100, 7910245, 7822916, 7814841],

  // The order scripts appear in everywhere: hotbar, Scripts page ("Featured"), footer.
  order: [7833152, 7822914, 7910250, 7822519, 7822918, 7822917, 7910241, 7910248, 7822915, 7822475, 7817100, 7910245, 7822916, 7814841],

  // Store groups. Each script is in exactly one.
  groups: {
    jobs:     { label: 'Jobs',           text: 'Police, mechanics and fuel stations for your city.', ids: [7822914, 7822917, 7910245] },
    crime:    { label: 'Crime',          text: 'Robberies, boosting and the firms that run the ends.', ids: [7822915, 7910248, 7910250] },
    vehicles: { label: 'Vehicles',       text: 'Garages, dealerships and keys.', ids: [7817100, 7822475, 7822916] },
    server:   { label: 'Server & world', text: 'Staff tools, map building, housing and the free HUD.', ids: [7822519, 7910241, 7822918, 7814841] },
  },

  // The "Hand-picked" carousel on the home page (Tebex package ids, in order).
  featured: [7822914, 7910250, 7822519, 7822918, 7822917, 7910241, 7910248, 7822915],

  // The big "Latest release" card on the home page. 0 = the newest entry in data.js -> changelog.
  latestRelease: 0,

  // The Complete Pack: one Tebex package that grants the scripts listed in "ids".
  // Savings are worked out live from Tebex prices: the sum of these scripts minus the pack price.
  bundle: { id: 7833152, ids: [7822914, 7822918, 7822917, 7822915, 7822916, 7822475, 7817100, 7822519] },

  // A short, silent, looping .mp4 for the home page hero. Empty shows the picture stack instead.
  heroVideo: '',

  // Trailers on product pages: Tebex package id -> YouTube video id (the part after watch?v=).
  // The trailer loads only when someone clicks play. Example: trailers: { 7822914: 'dQw4w9WgXcQ' },
  trailers: {},

  // Pictures of each script's UI in assets/shots: [file name start, how many]
  // e.g. ['police', 9] means assets/shots/police-1.webp ... police-9.webp (transparent, 1600x900, plus -800 copies)
  shots: { 7822914: ['police', 9], 7814841: ['hud', 10], 7817100: ['garages', 8], 7822475: ['vehicleshop', 7], 7822915: ['robberies', 7], 7822916: ['keys', 3], 7822917: ['mechanic', 6], 7822918: ['housing', 8], 7910241: ['builder', 8] },

  // Reviews. ONLY real ones from people who agreed to share them. The section stays hidden while this is empty.
  // Example: { name: 'Sam', script: 'Northgate Police', text: 'Set up in ten minutes.', stars: 5, date: '2027-01-04' },
  reviews: [],

  // Legal pages (Terms of sale, Refund policy, Privacy policy) and the footer.
  legal: { owner: 'Jay', email: 'support@northgatestudios.co.uk', updated: '23 December 2026' },
};
