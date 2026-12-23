// Northgate Studios website settings. Safe to edit.
window.NG_CONFIG = {
  // Tebex public token (Creator panel -> Developers -> API Keys -> "Public Token").
  // This one is meant to be public. Never put the Private Key here.
  token: '15byo-8eb64a6d658e12fc368fe8e36f7cc35f4164baa0',
  discord: 'https://discord.gg/2m69UZSduy',
  currency: 'GBP',

  // Scripts that are on sale (Tebex package ids). Anything not listed shows "Coming soon",
  // with no price, no Add to cart, no version number and no "Updated" date.
  // Add an id here when that script is released, e.g. released: [7822914],
  released: [],
  // shown first on the Scripts page and in the footer
  firstIds: [7822914],

  // Legal pages (Terms of sale, Refund policy, Privacy policy) and the footer.
  // Set "updated" on the day the pages go live, written like '23 December 2026'.
  legal: { owner: 'Jay', email: 'support@northgatestudios.co.uk', updated: '23 December 2026' },

  // Which products show on the home page tiles (Tebex package ids). The first one is the big tile.
  featured: [7822914, 7822918, 7822519, 7817100, 7822917],
  // Pictures for the home page tiles (UI shots without text). Falls back to the Tebex image.
  tiles: {
    7822914: 'assets/tiles/police.jpg', 7822918: 'assets/tiles/housing.jpg', 7822519: 'assets/tiles/staff.jpg',
    7817100: 'assets/tiles/garages.jpg', 7822917: 'assets/tiles/mechanic.jpg', 7822915: 'assets/tiles/robberies.jpg',
    7822916: 'assets/tiles/keys.jpg', 7814841: 'assets/tiles/hud.jpg', 7822475: 'assets/tiles/vehicleshop.jpg',
  },
  // The big "spotlight" product on the home page
  spotlight: 7822914,
  // Text under each store group's title
  groupText: {
    jobs: 'Jobs for your server: Northgate Police and Fuel, with more on the way.',
    crime: 'Crime for your server: Boosting and Organisations, with more on the way.',
    vehicles: 'Vehicle scripts, coming soon.',
    server: 'Tools that run your server, starting with Northgate Builder.',
  },
  // The "NEW" badge in the hero
  newest: { id: 7822914, text: 'Northgate Police with a full MDT' },
  // Groups for the store filter
  groups: {
    jobs:     { label: 'Jobs',         ids: [7822914, 7822917] },
    crime:    { label: 'Crime',        ids: [7822915] },
    vehicles: { label: 'Vehicles',     ids: [7817100, 7822475, 7822916] },
    server:   { label: 'Server tools', ids: [7814841, 7822519, 7822918] },
  },
  // Short line under each product name on cards (falls back to the first sentence of the description)
  taglines: {
    7814841: 'Free HUD, coming soon',
    7817100: 'Garages, coming soon',
    7822475: 'Vehicle shop, coming soon',
    7822519: 'Staff panel, coming soon',
    7822914: 'MDT, 999 and dispatch, custody, roads policing, evidence',
    7822915: 'Robberies, coming soon',
    7822916: 'Vehicle keys, coming soon',
    7822917: 'Mechanic job, coming soon',
    7822918: 'Housing, coming soon',
  },

  // The Complete Pack: one Tebex package that grants every paid script.
  // Put its Tebex package id in "id". With id 0 the site still offers "add all to cart" (no discount).
  bundle: { id: 7833152, ids: [7822914, 7822918, 7822917, 7822915, 7822916, 7822475, 7817100, 7822519] },

  // Gameplay videos (short, silent, looping .mp4 or .webm). Leave empty to show the screenshots instead.
  // heroVideo plays behind the top of the home page; videos[id] replaces that script's spotlight picture.
  heroVideo: '',
  // still picture behind the top of the home page (used when there's no hero video), with its label
  heroImage: 'assets/hero-ui-preview.jpg',
  heroLabel: 'UI preview – may change before release',
  videos: {
    7822915: 'assets/video/robberies.mp4',
    7822918: 'assets/video/housing.mp4',
    7822917: 'assets/video/mechanic.mp4',
    7822916: 'assets/video/keys.mp4',
    7822475: 'assets/video/vehicleshop.mp4',
  },
  // In-game screenshots shown faded behind a script's tablet in its spotlight (optional).
  // Screenshots under assets/shots/<key>-1.jpg ... (how many each script has)
  shots: {7817100: ['garages', 2], 7822918: ['housing', 5], 7814841: ['hud', 4], 7822916: ['keys', 4], 7822917: ['mechanic', 4], 7822914: ['police', 6], 7822915: ['robberies', 4], 7822519: ['staffpanel', 5], 7822475: ['vehicleshop', 4]},
  // scripts whose pictures are UI previews, not in-game footage: a label is shown under their pictures
  uiPreview: { 7822914: 'UI preview – may change before release' },
  scenes: {
    // 7822914: 'assets/scenes/police.jpg',
  },

  // Order of scripts in the hero hotbar
  hotbar: [7822914, 7822918, 7822917, 7822915, 7822916, 7822475, 7817100, 7822519, 7814841],
};
