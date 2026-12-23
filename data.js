// Northgate Studios: everything the website says about each script.
// Prices, names and images come live from Tebex; this file adds the detail. Keyed by Tebex package id.
window.NG_DATA = {
  ownerAce: 'add_ace identifier.discord:YOUR_DISCORD_ID northgate.owner allow',
  products: {

  // ------------------------------------------------------------------ HUD
  7814841: {
    soon: true,   // not built yet: short Coming soon text only, no feature claims
    covers: ['assets/covers/hud.jpg', 'assets/covers/hud-sq.jpg'],
    poster: 'assets/posters/hud.jpg',
    key: 'hud', resource: 'ng_hud', icon: 'gauge', cat: 'server',
    frameworks: ['QBCore', 'Qbox', 'ESX', 'Standalone'],
    headline: 'A free HUD.',
    intro: 'Coming soon: a free HUD with status icons and speedometers.',
  },


  // ------------------------------------------------------------------ Garages
  7817100: {
    soon: true,   // not built yet: short Coming soon text only, no feature claims
    covers: ['assets/covers/garages.jpg', 'assets/covers/garages-sq.jpg'],
    poster: 'assets/posters/garages.jpg',
    key: 'garages', resource: 'ng_garages', icon: 'garage', cat: 'vehicles',
    frameworks: ['QBCore', 'Qbox', 'ESX'],
    headline: 'Garages, impound and rentals.',
    intro: 'Coming soon: garages, impound lots and rentals.',
  },


  // ------------------------------------------------------------------ Vehicle Shop
  7822475: {
    soon: true,   // not built yet: short Coming soon text only, no feature claims
    covers: ['assets/covers/vehicleshop.jpg', 'assets/covers/vehicleshop-sq.jpg'],
    poster: 'assets/posters/vehicleshop.jpg',
    key: 'vehicleshop', resource: 'ng_vehicleshop', icon: 'car', cat: 'vehicles',
    frameworks: ['QBCore', 'Qbox', 'ESX'],
    headline: 'Dealerships and test drives.',
    intro: 'Coming soon: vehicle dealerships with test drives.',
  },


  // ------------------------------------------------------------------ Staff Panel
  7822519: {
    soon: true,   // not built yet: short Coming soon text only, no feature claims
    covers: ['assets/covers/staffpanel.jpg', 'assets/covers/staffpanel-sq.jpg'],
    poster: 'assets/posters/staffpanel.jpg',
    key: 'staffpanel', resource: 'ng_admin', icon: 'shield', cat: 'server',
    frameworks: ['Qbox', 'QBCore', 'ESX', 'ox_core', 'ND_Core', 'Standalone'],
    headline: 'A staff panel for your server.',
    intro: 'Coming soon: a staff panel for managing players and your server.',
  },


  // ------------------------------------------------------------------ Police
  7822914: {
    covers: ['assets/covers/police.jpg', 'assets/covers/police-sq.jpg'],
    poster: 'assets/posters/police.jpg',
    key: 'police', resource: 'ng_police', icon: 'badge', cat: 'jobs', version: '1.0.2', badge: 'New',
    frameworks: ['Qbox', 'QBCore', 'ESX', 'Standalone'],
    headline: 'A UK police force, from first shift to custody record.',
    intro: 'An MDT with PNC-style checks, 999 and dispatch, arrest and custody with a detention clock, roads policing, scenes and evidence, specialist kit, an academy and radio. In game the force is the fictional Kestrel Constabulary, renamed with one line of config.',
    stats: [['32', 'offences ready to use'], ['11', 'UK ranks, PCSO to Chief Constable'], ['10', 'departments'], ['14', 'modules you can switch off']],
    highlights: [
      ['MDT (F5)', 'PNC-style person and vehicle checks, markers, wanted and warrants, report templates, cases, fixed penalties and a live map. Works from the keyboard.'],
      ['999 and dispatch', '999 and 101 calls for police, ambulance and fire, a dispatch board with Immediate, Priority and Scheduled grades, and urgent assistance on F9.'],
      ['Arrest and custody', 'Cuffs front or rear, escort, search and the caution, then a custody record with a detention clock, reviews, a phone call and charge, bail or release.'],
      ['Roads policing', 'Traffic stops with breath tests and drug wipes, fixed penalties, Section 59 warnings and seizures, clamps, a speed gun, cameras, ANPR and stingers.'],
      ['Evidence', 'Casings, blood and fingerprints, numbered evidence bags, lab results after a delay and a full chain of custody.'],
      ['Specialist kit', 'Taser with use-of-force logging, firearms only for armed officers, shields, distraction devices, GPS trackers and a dog unit.'],
      ['Academy and command', 'Timed exams, range and driving tests, qualifications that unlock kit, and a command panel to hire, promote and run the force fund.'],
    ],
    features: [
      ['Force', ['10 departments: Response, Roads Policing, Armed Response, CID, Custody, Neighbourhood, Specials, Control Room, Dog Unit, Air Support', '11 ranks from Special Constable and PCSO to Chief Constable', 'Callsigns, duty with shift logs, and permissions by rank and department', 'Optional Discord role sync']],
      ['MDT', ['PNC-style checks for people and vehicles', 'Markers, wanted, warrants (a Sergeant issues them) and cases', 'Arrest, stop and search, use of force and incident reports', 'Fixed penalties and traffic offence reports, printed documents', 'Live map of units, calls and trackers']],
      ['999 and dispatch', ['/999 and /101 for police, ambulance and fire', 'Grade, attach, note, link and close calls from the keyboard', 'Drag a unit onto a call to assign it', 'Automatic alerts: shots fired, pursuits, ANPR hits, alarms', 'Other scripts add calls with one export, AddDispatch']],
      ['Arrest and custody', ['Front or rear cuffs, escort, vehicle, search and seize', 'Caution shown to both players', 'Custody record with a detention clock, reviews and one extension', 'Rights, one phone call, then release, bail, charge or remand', 'Charges go to your prison script or the built-in jail']],
      ['Roads policing', ['Traffic stop menu with number keys', 'Breath test and drug wipe', 'Section 59 warnings, seizures, impounds and clamps', 'Speed gun, fixed and average-speed cameras', 'Fixed and in-car ANPR, stingers']],
      ['Scene and evidence', ['Cones, barriers, signs, scene lights, evidence markers and police tape', 'Casings, blood and fingerprints', 'Evidence bags, lab results and chain of custody', 'Live CCTV, body worn video and dashcam view (live only, nothing recorded)', 'Air support camera with thermal, spotlight and lock-on, and a drone']],
      ['Specialist and academy', ['Taser, firearms for armed roles, shield, distraction devices, GPS tracker', 'Dog unit: follow, sit, search, detect, track', 'Timed exams marked on the server, range and driving tests', 'Qualifications unlock kit and can expire', 'Radio channels per department with pma-voice']],
    ],
    commands: [['/mdt', 'F5', 'Open the MDT'], ['Urgent assistance', 'F9', 'Panic: alert every officer on duty'], ['Radio', 'F7', 'Radio channels (pma-voice)'], ['Interact', 'G', 'Police menu on the nearest person or vehicle'], ['Speed gun', 'F6', 'Speed gun on or off'], ['Body worn video', 'F3', 'Body worn video overlay'], ['/duty', '', 'Go on or off duty'], ['/999, /101', '', 'Call the police (any player)'], ['/fines', '', 'See and pay your fines (any player)'], ['/armoury', '', 'Draw kit at an armoury'], ['/scene', '', 'Cones, barriers, signs and tape'], ['/evidence', '', 'Show evidence nearby'], ['/pursuit', '', 'Start a pursuit on the vehicle ahead'], ['/stinger', '', 'Deploy a stinger'], ['/cctv', '', 'CCTV cameras'], ['/aircam, /drone', '', 'Air support camera and police drone'], ['/shield, /flashbang', '', 'Armed officers'], ['/k9', '', 'Dog unit']],
    compat: { Framework: ['Qbox', 'QBCore', 'ESX', 'Standalone'], Inventory: ['ox_inventory', 'qb-inventory', 'ESX'], Target: ['ox_target', 'qb-target'], Voice: ['pma-voice'], Money: ['Your framework\'s bank account', 'its own force fund'] },
    requires: ['ox_lib', 'oxmysql', 'Qbox, QBCore or ESX (or none, standalone)'],
    ensure: 'ensure ox_lib\nensure oxmysql\nensure qbx_core     # or qb-core / es_extended\nensure ng_police',
    install: ['Put ng_police in your resources and ensure it after ox_lib, oxmysql and your framework.', 'Start once: the database tables are made for you.', 'Give yourself admin access: add_ace group.admin ngpolice.admin allow.', 'Open the MDT and hire your officers from Command. Set locations and the force name in config/config.lua.'],
    dev: { server: "exports.ng_police:AddDispatch({ kind = 'alarm', title = 'Bank alarm', coords = coords, plate = plate })\nexports.ng_police:GetOnDutyCount()\nexports.ng_police:IsOnDuty(src)\nexports.ng_police:IsInCustody(src)\nexports.ng_police:CanUsePhone(src)\nexports.ng_police:IsWanted(citizenId)" },
    security: ['Every action is checked on the server: officer, duty, rank, department and qualification', 'Distance checked for cuffing, searching and fines', 'Rate limits on every request, and one 999 call per 30 seconds', 'Exam answers never leave the server', 'Alerts can only come from the server, so players can\'t fake them', 'Fines are paid only by the person they were issued to'],
    faq: [['Is it a real UK force?', 'No. The force is fictional (Kestrel Constabulary by default). Rename it with one config line. No real force names, crests or logos are included.'], ['Can I change the offences and reports?', 'Yes. The offences, report templates and exam questions are in open config files.'], ['Which voice resource does the radio use?', 'pma-voice. For another one, edit the open radio bridge.']],
    links: [[9100002, 'Fuel drive-offs land on the dispatch board'], [9100003, 'Boosting thefts land on the dispatch board']],
  },


  // ------------------------------------------------------------------ Robberies
  7822915: {
    soon: true,   // not built yet: short Coming soon text only, no feature claims
    covers: ['assets/covers/robberies.jpg', 'assets/covers/robberies-sq.jpg'],
    poster: 'assets/posters/robberies.jpg',
    key: 'robberies', resource: 'ng_robberies', icon: 'mask', cat: 'crime',
    frameworks: ['QBCore', 'Qbox', 'ESX'],
    headline: 'Robberies across the map.',
    intro: 'Coming soon: store, ATM, jewellery and bank robberies.',
  },


  // ------------------------------------------------------------------ Keys
  7822916: {
    soon: true,   // not built yet: short Coming soon text only, no feature claims
    covers: ['assets/covers/keys.jpg', 'assets/covers/keys-sq.jpg'],
    poster: 'assets/posters/keys.jpg',
    key: 'keys', resource: 'ng_keys', icon: 'key', cat: 'vehicles',
    frameworks: ['QBCore', 'Qbox', 'ESX'],
    headline: 'Vehicle keys and locks.',
    intro: 'Coming soon: vehicle keys, locks, hotwiring and lockpicking.',
  },


  // ------------------------------------------------------------------ Mechanic
  7822917: {
    soon: true,   // not built yet: short Coming soon text only, no feature claims
    covers: ['assets/covers/mechanic.jpg', 'assets/covers/mechanic-sq.jpg'],
    poster: 'assets/posters/mechanic.jpg',
    key: 'mechanic', resource: 'ng_mechanic', icon: 'wrench', cat: 'jobs',
    frameworks: ['QBCore', 'Qbox', 'ESX'],
    headline: 'A mechanic job.',
    intro: 'Coming soon: a mechanic job with workshops, repairs and towing.',
  },


  // ------------------------------------------------------------------ Housing
  7822918: {
    soon: true,   // not built yet: short Coming soon text only, no feature claims
    covers: ['assets/covers/housing.jpg', 'assets/covers/housing-sq.jpg'],
    poster: 'assets/posters/housing.jpg',
    key: 'housing', resource: 'ng_housing', icon: 'home', cat: 'server',
    frameworks: ['QBCore', 'Qbox', 'ESX'],
    headline: 'Homes to buy or rent.',
    intro: 'Coming soon: homes players can buy or rent, with storage and furniture.',
  },


  // ------------------------------------------------------------------ end
  },
  // What changed in each release, newest first. [date, Tebex package id, version, [changes]]
  changelog: [
    ['2026-11-25', 7822918, '1.2.2', ['Store furniture to use again in any of your homes', 'Sell placed or stored furniture back for half its price', 'Selling a house moves its furniture into your storage instead of losing it', 'Doors keep working after leaving through the exit point', '/house finds the home you are standing in after a restart or reconnect']],
    ['2026-11-25', 7822519, '1.4.2', ['Noclip speed on the mouse wheel, down to walking pace for filming', 'Noclip starts and stops smoothly', 'Noclip moves at the same speed at any FPS']],
    ['2026-11-20', 7822918, '1.1.2', ['G always takes you out of a house, even after reconnecting inside one', 'If you log out inside a home you can still leave it when you come back']],
    ['2026-11-20', 7822918, '1.1.1', ['Third eye on doors, furniture and the real estate tablet', 'The tablet only plays its animation when it opens']],
    ['2026-11-20', 7822917, '1.1.1', ['Third eye on cars, parts and the workshop', 'The tablet only plays its animation when it opens', 'Cars that only exist on one player\'s screen are skipped']],
    ['2026-11-20', 7822916, '1.1.1', ['Third eye on cars', 'The cursor can never get stuck if a minigame fails to load']],
    ['2026-11-20', 7822918, '1.1.0', ['Real estate MDT for the estate agent job', 'Police can breach homes with a warrant', 'See-through preview when placing furniture', 'Viewings you can walk out of']],
    ['2026-11-20', 7822917, '1.1.0', ['Workshop MDT: jobs, invoices, calls and staff in one tablet']],
    ['2026-11-20', 7822916, '1.1.0', ['L locks and unlocks cars you own', 'New hotwire and lockpick minigames', 'Driving hints for new players']],
    ['2026-11-20', 7822915, '1.1.0', ['A different minigame for every robbery: safe cracking, thermite, drilling and hacking', 'Slower, fairer robberies that give police time to respond', 'New UI', 'The cursor can never get stuck if a minigame fails to load']],
    ['2026-11-20', 7822519, '1.4.1', ['New Northgate mark in the panel and on the staff website']],
    ['2026-11-19', 7822519, '1.4.0', ['Owner settings in game with /staffsettings', 'Script settings for every Northgate script in the Server tab']],
    ['2026-11-19', 7822519, '1.3.3', ['Screenshots work with screencapture as well as screenshot-basic', 'Satellite map background with map styles', 'Built-in island drawing for the live map']],
    ['2026-11-19', 7822519, '1.3.0', ['Discord role sync and a rank editor', 'Ban appeals', 'Live map and admin jail', 'Money and item alerts', 'Phone layout and 6 languages']],
  ],
  roadmap: [
    ['In progress', 'EMS / Ambulance job', 'Revive, heal and treat injuries, hospital check-in, stretchers and medic bills.'],
    ['Planned', 'Gangs and turf', 'Gangs created in game, territories, capturing turf, gang stash and money.'],
    ['Planned', 'Multicharacter and spawn', 'Character select with a 3D preview and spawn points.'],
    ['Planned', 'Businesses and restaurants', 'Owned shops placed in game, cooking and crafting, staff, stock and orders.'],
  ],

  // Scripts that are finished but not on Tebex yet. They show as "Coming soon" cards
  // (no price, no Add to cart). The ids are placeholders: when one goes on Tebex,
  // move its details into products under its real Tebex id and delete it here.
  upcoming: [
    { id: 9100001, name: 'Northgate Builder', d: {
      covers: ['assets/covers/builder.jpg', 'assets/covers/builder-sq.jpg'], key: 'builder', resource: 'ng_builder', icon: 'grid', cat: 'server',
      frameworks: ['QBCore', 'Qbox', 'ESX'], headline: 'Build interiors in game.',
      intro: 'Place props and build interiors in game with a full gizmo, snapping and thumbnails. No code needed.' } },
    { id: 9100002, name: 'Northgate Fuel', d: {
      covers: ['assets/covers/fuel.jpg', 'assets/covers/fuel-sq.jpg'], key: 'fuel', resource: 'ng_fuel', icon: 'gauge', cat: 'jobs',
      frameworks: ['QBCore', 'Qbox', 'ESX'], headline: 'Fuel stations players can own.',
      intro: 'Fuel stations players can own, with fuel runs to restock, jerry cans and police alerts for drive-offs.',
      links: [[7822914, 'Drive-offs land on the Northgate Police dispatch board']] } },
    { id: 9100003, name: 'Northgate Boosting', d: {
      covers: ['assets/covers/boosting.jpg', 'assets/covers/boosting-sq.jpg'], key: 'boosting', resource: 'ng_boosting', icon: 'car', cat: 'crime',
      frameworks: ['QBCore', 'Qbox', 'ESX'], headline: 'Vehicle boosting contracts.',
      intro: 'Vehicle boosting contracts on a tablet, with hacking minigames, tiers and police alerts.',
      links: [[7822914, 'Thefts land on the Northgate Police dispatch board'], [9100004, 'Works with Northgate Organisations']] } },
    { id: 9100004, name: 'Northgate Organisations', d: {
      covers: ['assets/covers/orgs.jpg', 'assets/covers/orgs-sq.jpg'], key: 'orgs', resource: 'ng_orgs', icon: 'crown', cat: 'crime',
      frameworks: ['QBCore', 'Qbox', 'ESX'], headline: 'Criminal organisations.',
      intro: 'Criminal organisations with ranks, territory, a shared stash and XP from jobs.',
      links: [[9100003, 'Works with Northgate Boosting']] } },
  ],
};
