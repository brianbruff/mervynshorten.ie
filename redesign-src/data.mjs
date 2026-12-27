// Everything the site knows. Edit here, then run: node redesign-src/build.mjs
// Where the site is published. Change this one line when it moves to another domain
export const siteUrl = 'https://briankeating.net/mervynshorten.ie/';

export const shop = {
  phone: '061 397 588', tel: '+35361397588', email: 'info@mervynshorten.ie',
  address: 'Church Road, Croom, Co. Limerick, V35 NA43',
  street: 'Church Road', town: 'Croom', county: 'Co. Limerick', eircode: 'V35 NA43', lat: 52.51395287391431, lng: -8.730767922089141,
  hours: [[['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], '09:00', '18:00'], [['Saturday'], '09:00', '17:00']],
  directions: 'https://www.google.com/maps/dir/?api=1&destination=52.51395287391431,-8.730767922089141',
  map: 'https://maps.google.com/maps?q=52.51395287391431,-8.730767922089141&z=16&output=embed&iwloc=near&t=h',
  donedeal: 'https://www.donedeal.ie/all?userId=43930',
  facebook: 'https://www.facebook.com/mervyn.machinerysales/',
};

// paint = the colour the maker's machines (or badge) come in
export const brands = {
  abbey: { name: 'Abbey', paint: '#d9481c' }, airrex: { name: 'Airrex', paint: '#2b78b5' },
  bogballe: { name: 'Bogballe', paint: '#1d2f63' }, bomford: { name: 'Bomford Turner', paint: '#1c4f9c' },
  dosco: { name: 'Dosco', paint: '#e8b90a' }, echo: { name: 'Echo', paint: '#ee5a1c' },
  fleming: { name: 'Fleming', paint: '#1f62b5' }, hardi: { name: 'Hardi', paint: '#b3202a' },
  jefferson: { name: 'Jefferson', paint: '#3a3d40' }, mammotion: { name: 'Mammotion', paint: '#d8362a' },
  marangon: { name: 'Marangon', paint: '#c02a22' }, maruyama: { name: 'Maruyama', paint: '#cf2230' },
  mountfield: { name: 'Mountfield', paint: '#a3182a' }, simplicity: { name: 'Simplicity', paint: '#e2501c' },
  twinstar: { name: 'TwinStar', paint: '#cc2a1e' },
};

// brands: [brand, photo]. cut = product photo on white rather than taken in the yard
export const departments = [
  { id: 'farm-machinery', name: 'Farm Machinery', short: 'Farm', wide: 'wide-farm-machinery', wideAlt: 'A tractor pulling a disc harrow across a dry field', pos: '17%', bannerFx: 'flip',
    intro: 'Slurry, grass, tillage and feeding. This is a selection of what is in the yard, and new stock arrives weekly.',
    cats: [
      { name: 'Bag Lifters', for: 'Lift and place big bags of fertiliser, seed or feed.', words: 'crane hiab big bag tote loader', brands: [['twinstar', 'bag-lifters']] },
      { name: 'Diet Feeders', for: 'Mix and feed out a balanced ration to cattle.', words: 'mixer wagon tmr cattle feed silage tub', brands: [['abbey', 'diet-feeders']] },
      { name: 'Disc Harrows', for: 'Break up and level ground ahead of sowing.', words: 'tillage cultivator soil discs reseeding', brands: [['twinstar', 'disc-harrows']] },
      { name: 'Fertiliser Spreaders', for: 'Spread granular fertiliser evenly across the field.', words: 'manure shaker sower fertilizer', brands: [['bogballe', 'bogballe-fertiliser-spreaders'], ['twinstar', 'twinstar-fertiliser-spreaders'], ['abbey', 'abbey-fertiliser-spreaders']] },
      { name: 'Grassland Toppers', for: 'Top off weeds, rushes and rank grass.', words: 'rushes pasture topper mulcher', brands: [['abbey', 'abbey-grassland-toppers'], ['fleming', 'fleming-grassland-toppers'], ['bomford', 'bomford-grassland-toppers']] },
      { name: 'Hedge Cutters', for: 'Tractor-mounted arms for roadside and field hedges.', words: 'flail arm tractor hedgecutter', brands: [['bomford', 'hedge-cutters']] },
      { name: 'Log Splitters', for: 'Split rounds into firewood.', words: 'timber firewood wood', brands: [], photo: 'log-splitters' },
      { name: 'Mowers', for: 'Cut grass for silage, hay or grounds upkeep.', words: 'disc mower silage hay grass cutting finishing', brands: [['marangon', 'marangon-mowers'], ['fleming', 'fleming-mowers']], hero: 'mowers' },
      { name: 'Slurry Applicators', for: 'Place slurry low to the ground, behind the tank.', words: 'dribble bar trailing shoe less less', brands: [['abbey', 'slurry-applicators']] },
      { name: 'Slurry Pumps', for: 'Agitate the pit and load the tank.', words: 'agitator pit stirrer', brands: [['abbey', 'abbey-slurry-pumps'], ['fleming', 'fleming-slurry-pumps']] },
      { name: 'Slurry Tanks', for: 'Draw and spread slurry.', words: 'tanker vacuum tank muck', brands: [['abbey', 'abbey-slurry-tanks'], ['fleming', 'fleming-slurry-tanks']] },
      { name: 'Sprayers', for: 'Tractor-mounted sprayers for grass and crops.', words: 'boom sprayer weedkiller crop', brands: [['hardi', 'hardi-sprayers'], ['twinstar', 'twinstar-sprayers']] },
    ] },
  { id: 'gardening-equipment', name: 'Gardening Equipment', short: 'Garden', wide: 'wide-gardening-equipment', wideAlt: 'A red push lawnmower on a green lawn', pos: '10%', bannerFx: 'flip',
    intro: 'Mowers, saws and trimmers for the lawn, the hedge and everything behind the shed.',
    cats: [
      { name: 'Chainsaws', for: 'Fell, limb and log timber.', words: 'saw timber firewood tree wood', brands: [['echo', 'echo-chainsaws'], ['maruyama', 'maruyama-chainsaws']], cut: 1 },
      { name: 'Garden Sprayers', for: 'Knapsack spraying for paths, beds and borders.', words: 'knapsack backpack weedkiller', brands: [], photo: 'garden-sprayers', cut: 1 },
      { name: 'Hedge Trimmers', for: 'Keep garden hedges square.', words: 'hedgetrimmer clippers', brands: [['echo', 'echo-hedge-trimmers'], ['mountfield', 'mountfield-hedge-trimmers'], ['maruyama', 'maruyama-hedge-trimmers']], cut: 1 },
      { name: 'Large Hand Tools', for: 'Shovels, spades and other long-handled tools.', words: 'shovel spade fork rake digging', brands: [['dosco', 'large-hand-tools']], cut: 1 },
      { name: 'Leaf Blowers', for: 'Clear leaves and clippings from yards and lawns.', words: 'blower leaves', brands: [['echo', 'echo-leaf-blowers'], ['mountfield', 'mountfield-leaf-blowers'], ['maruyama', 'maruyama-leaf-blowers']], cut: 1 },
      { name: 'Power Pruners', for: 'Reach high branches from the ground.', words: 'pole saw pruner branches tree', brands: [['echo', 'echo-power-pruners'], ['maruyama', 'maruyama-power-pruners']], cut: 1 },
      { name: 'Push Lawnmowers', for: 'Walk-behind mowers for small and medium lawns.', words: 'lawnmower mower lawn grass cutter walk behind', brands: [['mountfield', 'push-lawnmowers']], cut: 1 },
      { name: 'Ride-On Lawnmowers', for: 'Sit-on mowers for bigger lawns.', words: 'lawnmower mower lawn grass tractor sit on rideon', brands: [['mountfield', 'mountfield-ride-on-lawnmowers'], ['simplicity', 'simplicity-ride-on-lawnmowers']], cut: 1 },
      { name: 'Robot Lawnmowers', for: 'Mowers that look after the lawn on their own.', words: 'lawnmower mower lawn grass automatic robotic', brands: [['mammotion', 'robot-lawnmowers']], cut: 1 },
      { name: 'Strimmers', for: 'Edges, banks and rough grass the mower cannot reach.', words: 'brushcutter grass trimmer whipper', brands: [['maruyama', 'maruyama-strimmers'], ['echo', 'echo-strimmers'], ['mountfield', 'mountfield-strimmers']], cut: 1 },
      { name: 'Wheelbarrows', for: 'For moving soil, blocks, logs and the rest.', words: 'barrow', brands: [], photo: 'wheelbarrows', cut: 1 },
    ] },
  { id: 'heaters', name: 'Heaters', short: 'Heat', wide: 'wide-heaters', wideAlt: 'Two infrared diesel heaters in a large empty warehouse', pos: '19%', bannerFx: 'shift',
    intro: 'Large-space heating for garages, workshops and sheds.',
    cats: [
      { name: 'Blow Heaters', for: 'Quick warm air for a garage or workshop.', words: 'fan heater warm shed electric', brands: [['jefferson', 'blow-heaters']], cut: 1 },
      { name: 'Infrared Diesel Heaters', for: 'Steady radiant heat for large, draughty spaces.', words: 'radiant workshop garage shed kerosene', brands: [['airrex', 'infrared-diesel-heaters']], cut: 1 },
    ] },
  { id: 'hardware', name: 'Hardware', short: 'Hardware', wide: 'wide-hardware', wideAlt: 'Hand tools hanging on the wall of the hardware store', pos: '35%',
    intro: 'A fully stocked store: power tools, hand tools, painting, decorating, DIY and heating supplies.',
    cats: [
      { name: 'Power Tools', for: 'Cordless and corded tools for site and home.', words: 'dewalt battery', cut: 1, brands: [], photo: 'cordless-drills', items: [['Cordless drills', 'cordless-drills'], ['Cordless jigsaws', 'cordless-jigsaws'], ['Multi-tools', 'multi-tools'], ['Multi-tool sets', 'multi-tool-sets'], ['Paint sprayers', 'paint-sprayer']] },
      { name: 'Hand Tools', for: 'Cutting, measuring, gripping and fixing.', words: 'diy pliers wrench knife', cut: 1, brands: [], photo: 'measuring-tapes', items: [['Hand saws', 'hand-saws'], ['Measuring tapes', 'measuring-tapes'], ['Spanners and grips', 'spanners'], ['Staple guns', 'staple-gun'], ['Swiss army knives', 'swiss'], ['Toolboxes', 'toolbox']] },
      { name: 'Nails, Screws and Bolts', for: 'Fixings by the box.', words: 'fixings fasteners', cut: 1, brands: [], photo: 'screws', items: [['Nails', 'nails'], ['Nuts and bolts', 'nuts'], ['Screws', 'screws']] },
      { name: 'Paint and Decorating', for: 'Paint, rollers, brushes and sprayers.', words: 'dulux emulsion masonry', cut: 1, brands: [], photo: 'paint', items: [['Paint', 'paint'], ['Rollers and brushes', 'painting'], ['Paint sprayers', 'paint-sprayer']] },
      { name: 'Ladders and Containers', for: 'Reach it, carry it, store it.', words: 'jerry can water steps storage', cut: 1, brands: [], photo: 'stepladder', items: [['Stepladders', 'stepladder'], ['Drums', 'drums'], ['Toolboxes', 'toolbox']] },
    ] },
];

export const jobs = [
  ['Mow the lawn', ['push-lawnmowers', 'ride-on-lawnmowers', 'robot-lawnmowers', 'strimmers']],
  ['Get slurry out', ['slurry-tanks', 'slurry-pumps', 'slurry-applicators']],
  ['Cut a hedge', ['hedge-cutters', 'hedge-trimmers', 'power-pruners']],
  ['Manage grassland', ['mowers', 'grassland-toppers', 'fertiliser-spreaders', 'sprayers']],
  ['Cut firewood', ['chainsaws', 'log-splitters', 'power-pruners', 'wheelbarrows']],
  ['Feed cattle', ['diet-feeders', 'bag-lifters']],
  ['Work the ground', ['disc-harrows', 'large-hand-tools', 'wheelbarrows']],
  ['Warm a shed', ['infrared-diesel-heaters', 'blow-heaters']],
  ['Tidy the garden', ['leaf-blowers', 'hedge-trimmers', 'garden-sprayers', 'wheelbarrows']],
  ['Fix up the house', ['power-tools', 'hand-tools', 'paint-and-decorating', 'nails-screws-and-bolts']],
];
