ServerEvents.recipes(event => {

//weapons

const vanilla_metals=[
  'copper',
  'iron',
];

const metals=[
  'tin',
  'bronze',
  'steel',
  'silver',
  'electrum',
  'lead',
  'nickel',
  'invar',
];

  //vanilla metals

vanilla_metals.forEach(vanilla_metals => {
   event.shaped(
    Item.of(
      `spartanweaponry:${vanilla_metals}_saber`
    ),
    [
      ` A `,
      `BA `,
      `CDE`
    ], {
      D: `spartanweaponry:handle`,
      C: `minecraft:${vanilla_metals}_ingot`,
      A: `gtceu:${vanilla_metals}_plate`,
      B: `#forge:tools/files`,
      E: `#forge:tools/hammers`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${vanilla_metals}_katana`
    ),
    [
      `ABC`,
      `BC `,
      `DE `
    ], {
      D: `spartanweaponry:handle`,
      C: `minecraft:${vanilla_metals}_ingot`,
      B: `gtceu:${vanilla_metals}_plate`,
      A: `#forge:tools/files`,
      E: `#forge:tools/hammers`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${vanilla_metals}_dagger`
    ),
    [
      `ABC`,
      `DED`,
      `   `
    ], {
      E: `spartanweaponry:handle`,
      D: `gtceu:${vanilla_metals}_bolt`,
      B: `gtceu:${vanilla_metals}_plate`,
      A: `#forge:tools/hammers`,
      C: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${vanilla_metals}_parrying_dagger`
    ),
    [
      `ABC`,
      `DE `,
      `   `
    ], {
      E: `spartanweaponry:handle`,
      B: `gtceu:${vanilla_metals}_plate`,
      D: `gtceu:${vanilla_metals}_rod`,
      C: `#forge:tools/hammers`,
      A: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${vanilla_metals}_longsword`
    ),
    [
      ` A `,
      `BAC`,
      `DED`
    ], {
      E: `spartanweaponry:handle`,
      A: `gtceu:${vanilla_metals}_plate`,
      D: `gtceu:${vanilla_metals}_rod`,
      C: `#forge:tools/hammers`,
      B: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${vanilla_metals}_battle_hammer`
    ),
    [
      `AAA`,
      `AAA`,
      `BCD`
    ], {
      C: `spartanweaponry:handle`,
      A: `gtceu:${vanilla_metals}_plate`,
      D: `#forge:tools/hammers`,
      B: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${vanilla_metals}_warhammer`
    ),
    [
      `ABC`,
      `DE `,
      ` F `
    ], {
      F: `spartanweaponry:handle`,
      B: `gtceu:${vanilla_metals}_bolt`,
      D: `minecraft:${vanilla_metals}_ingot`,
      E: `gtceu:${vanilla_metals}_plate`,
      C: `#forge:tools/hammers`,
      A: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${vanilla_metals}_halberd`
    ),
    [
      `ABC`,
      `ADE`,
      `FG `
    ], {
      G: `spartanweaponry:pole`,
      E: `gtceu:${vanilla_metals}_bolt`,
      D: `minecraft:${vanilla_metals}_ingot`,
      A: `gtceu:${vanilla_metals}_plate`,
      B: `gtceu:${vanilla_metals}_rod`,
      F: `#forge:tools/hammers`,
      C: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${vanilla_metals}_greatsword`
    ),
    [
      ` A `,
      `BAC`,
      `DED`
    ], {
      E: `spartanweaponry:handle`,
      D: `gtceu:${vanilla_metals}_rod`,
      A: `gtceu:double_${vanilla_metals}_plate`,
      C: `#forge:tools/hammers`,
      B: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${vanilla_metals}_spear`
    ),
    [
      `ABC`,
      ` DB`,
      `  E`
    ], {
      D: `spartanweaponry:pole`,
      B: `gtceu:${vanilla_metals}_bolt`,
      C: `gtceu:${vanilla_metals}_plate`,
      E: `#forge:tools/hammers`,
      A: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${vanilla_metals}_pike`
    ),
    [
      `ABC`,
      `DEB`,
      `EF `
    ], {
      E: `spartanweaponry:pole`,
      A: `#forge:tools/screwdrivers`,
      C: `gtceu:${vanilla_metals}_rod`,
      F: `#forge:tools/hammers`,
      B: `gtceu:${vanilla_metals}_screw`,
      D: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${vanilla_metals}_lance`
    ),
    [
      `ABC`,
      `DEB`,
      `FDG`
    ], {
      E: `spartanweaponry:pole`,
      F: `spartanweaponry:handle`,
      C: `gtceu:${vanilla_metals}_rod`,
      D: `gtceu:${vanilla_metals}_plate`,
      G: `#forge:tools/hammers`,
      B: `gtceu:${vanilla_metals}_screw`,
      A: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${vanilla_metals}_longbow`
    ),
    [
      `ABC`,
      `BDE`,
      `CFG`
    ], {
      G: `#forge:tools/screwdrivers`,
      A: `gtceu:${vanilla_metals}_plate`,
      C: `gtceu:${vanilla_metals}_rod`,
      D: `spartanweaponry:wooden_longbow`,
      F: `#forge:tools/hammers`,
      B: `gtceu:${vanilla_metals}_screw`,
      E: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:wooden_heavy_crossbow`
    ),
    [
      `ABC`,
      `BDE`,
      `CFG`
    ], {
      A: `gtceu:${vanilla_metals}_ring`,
      G: `spartanweaponry:handle`,
      C: `gtceu:${vanilla_metals}_rod`,
      B: `gtceu:wood_plate`,
      D: `minecraft:bow`,
      F: `#forge:tools/hammers`,
      E: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${vanilla_metals}_heavy_crossbow`
    ),
    [
      `ABA`,
      `BCD`,
      `AE `
    ], {
      A: `gtceu:${vanilla_metals}_plate`,
      C: `spartanweaponry:wooden_heavy_crossbow`,
      E: `#forge:tools/hammers`,
      B: `gtceu:${vanilla_metals}_screw`,
      D: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${vanilla_metals}_throwing_knife`
    ),
    [
      `ABC`,
      ` DB`,
      `  E`
    ], {
      D: `spartanweaponry:handle`,
      E: `#forge:tools/screwdrivers`,
      C: `gtceu:${vanilla_metals}_rod`,
      B: `gtceu:${vanilla_metals}_screw`,
      A: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${vanilla_metals}_tomahawk`
    ),
    [
      `ABC`,
      `BD `,
      `E  `
    ], {
      D: `spartanweaponry:handle`,
      E: `#forge:tools/screwdrivers`,
      A: `gtceu:${vanilla_metals}_plate`,
      B: `gtceu:${vanilla_metals}_screw`,
      C: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${vanilla_metals}_boomerang`
    ),
    [
      `ABC`,
      `BD `,
      `E  `
    ], {
      E: `#forge:tools/screwdrivers`,
      A: `gtceu:${vanilla_metals}_plate`,
      B: `gtceu:${vanilla_metals}_screw`,
      C: `#forge:tools/files`,
      D: `spartanweaponry:wooden_boomerang`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${vanilla_metals}_battleaxe`
    ),
    [
      `ABA`,
      `ACA`,
      `DEF`
    ], {
      E: `spartanweaponry:handle`,
      C: `minecraft:${vanilla_metals}_ingot`,
      A: `gtceu:${vanilla_metals}_plate`,
      B: `gtceu:${vanilla_metals}_rod`,
      F: `#forge:tools/hammers`,
      D: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${vanilla_metals}_flanged_mace`
    ),
    [
      `ABB`,
      `CDB`,
      `ECF`
    ], {
      E: `spartanweaponry:handle`,
      F: `#forge:tools/screwdrivers`,
      B: `gtceu:${vanilla_metals}_plate`,
      D: `#forge:rods/wooden`,
      C: `gtceu:${vanilla_metals}_screw`,
      A: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${vanilla_metals}_glaive`
    ),
    [
      `ABA`,
      `CDE`,
      `F G`
    ], {
      D: `spartanweaponry:pole`,
      C: `gtceu:${vanilla_metals}_bolt`,
      E: `#forge:tools/screwdrivers`,
      B: `gtceu:${vanilla_metals}_rod`,
      G: `#forge:tools/hammers`,
      A: `gtceu:${vanilla_metals}_screw`,
      F: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${vanilla_metals}_rapier`
    ),
    [
      ` AB`,
      `CBD`,
      `EC `
    ], {
      E: `spartanweaponry:handle`,
      B: `gtceu:${vanilla_metals}_rod`,
      C: `gtceu:${vanilla_metals}_plate`,
      D: `#forge:tools/hammers`,
      A: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${vanilla_metals}_quarterstaff`
    ),
    [
      `ABC`,
      `BDB`,
      `CBE`
    ], {
      C: `gtceu:${vanilla_metals}_ring`,
      D: `spartanweaponry:pole`,
      A: `#forge:tools/screwdrivers`,
      B: `gtceu:${vanilla_metals}_bolt`,
      E: `#forge:tools/hammers`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${vanilla_metals}_scythe`
    ),
    [
      `AAB`,
      `CDE`,
      `F  `
    ], {
      D: `spartanweaponry:pole`,
      C: `gtceu:${vanilla_metals}_bolt`,
      B: `minecraft:${vanilla_metals}_ingot`,
      A: `gtceu:${vanilla_metals}_plate`,
      F: `#forge:tools/hammers`,
      E: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${vanilla_metals}_javelin`
    ),
    [
      ` AB`,
      `CDA`,
      `EF `
    ], {
      D: `spartanweaponry:pole`,
      F: `#forge:tools/screwdrivers`,
      B: `gtceu:${vanilla_metals}_rod`,
      E: `#forge:rods/wooden`,
      A: `gtceu:${vanilla_metals}_screw`,
      C: `#forge:tools/files`
    }
  )
});

  //modded metals

metals.forEach(metals => {
   event.shaped(
    Item.of(
      `spartanweaponry:${metals}_saber`
    ),
    [
      ` A `,
      `BA `,
      `CDE`
    ], {
      D: `spartanweaponry:handle`,
      C: `gtceu:${metals}_ingot`,
      A: `gtceu:${metals}_plate`,
      B: `#forge:tools/files`,
      E: `#forge:tools/hammers`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${metals}_katana`
    ),
    [
      `ABC`,
      `BC `,
      `DE `
    ], {
      D: `spartanweaponry:handle`,
      C: `gtceu:${metals}_ingot`,
      B: `gtceu:${metals}_plate`,
      A: `#forge:tools/files`,
      E: `#forge:tools/hammers`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${metals}_dagger`
    ),
    [
      `ABC`,
      `DED`,
      `   `
    ], {
      E: `spartanweaponry:handle`,
      D: `gtceu:${metals}_bolt`,
      B: `gtceu:${metals}_plate`,
      A: `#forge:tools/hammers`,
      C: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${metals}_parrying_dagger`
    ),
    [
      `ABC`,
      `DE `,
      `   `
    ], {
      E: `spartanweaponry:handle`,
      B: `gtceu:${metals}_plate`,
      D: `gtceu:${metals}_rod`,
      C: `#forge:tools/hammers`,
      A: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${metals}_longsword`
    ),
    [
      ` A `,
      `BAC`,
      `DED`
    ], {
      E: `spartanweaponry:handle`,
      A: `gtceu:${metals}_plate`,
      D: `gtceu:${metals}_rod`,
      C: `#forge:tools/hammers`,
      B: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${metals}_battle_hammer`
    ),
    [
      `AAA`,
      `AAA`,
      `BCD`
    ], {
      C: `spartanweaponry:handle`,
      A: `gtceu:${metals}_plate`,
      D: `#forge:tools/hammers`,
      B: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${metals}_warhammer`
    ),
    [
      `ABC`,
      `DE `,
      ` F `
    ], {
      F: `spartanweaponry:handle`,
      B: `gtceu:${metals}_bolt`,
      D: `gtceu:${metals}_ingot`,
      E: `gtceu:${metals}_plate`,
      C: `#forge:tools/hammers`,
      A: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${metals}_halberd`
    ),
    [
      `ABC`,
      `ADE`,
      `FG `
    ], {
      G: `spartanweaponry:pole`,
      E: `gtceu:${metals}_bolt`,
      D: `gtceu:${metals}_ingot`,
      A: `gtceu:${metals}_plate`,
      B: `gtceu:${metals}_rod`,
      F: `#forge:tools/hammers`,
      C: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${metals}_greatsword`
    ),
    [
      ` A `,
      `BAC`,
      `DED`
    ], {
      E: `spartanweaponry:handle`,
      D: `gtceu:${metals}_rod`,
      A: `gtceu:double_${metals}_plate`,
      C: `#forge:tools/hammers`,
      B: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${metals}_spear`
    ),
    [
      `ABC`,
      ` DB`,
      `  E`
    ], {
      D: `spartanweaponry:pole`,
      B: `gtceu:${metals}_bolt`,
      C: `gtceu:${metals}_plate`,
      E: `#forge:tools/hammers`,
      A: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${metals}_pike`
    ),
    [
      `ABC`,
      `DEB`,
      `EF `
    ], {
      E: `spartanweaponry:pole`,
      A: `#forge:tools/screwdrivers`,
      C: `gtceu:${metals}_rod`,
      F: `#forge:tools/hammers`,
      B: `gtceu:${metals}_screw`,
      D: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${metals}_lance`
    ),
    [
      `ABC`,
      `DEB`,
      `FDG`
    ], {
      E: `spartanweaponry:pole`,
      F: `spartanweaponry:handle`,
      C: `gtceu:${metals}_rod`,
      D: `gtceu:${metals}_plate`,
      G: `#forge:tools/hammers`,
      B: `gtceu:${metals}_screw`,
      A: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${metals}_longbow`
    ),
    [
      `ABC`,
      `BDE`,
      `CFG`
    ], {
      G: `#forge:tools/screwdrivers`,
      A: `gtceu:${metals}_plate`,
      C: `gtceu:${metals}_rod`,
      D: `spartanweaponry:wooden_longbow`,
      F: `#forge:tools/hammers`,
      B: `gtceu:${metals}_screw`,
      E: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:wooden_heavy_crossbow`
    ),
    [
      `ABC`,
      `BDE`,
      `CFG`
    ], {
      A: `gtceu:${metals}_ring`,
      G: `spartanweaponry:handle`,
      C: `gtceu:${metals}_rod`,
      B: `gtceu:wood_plate`,
      D: `minecraft:bow`,
      F: `#forge:tools/hammers`,
      E: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${metals}_heavy_crossbow`
    ),
    [
      `ABA`,
      `BCD`,
      `AE `
    ], {
      A: `gtceu:${metals}_plate`,
      C: `spartanweaponry:wooden_heavy_crossbow`,
      E: `#forge:tools/hammers`,
      B: `gtceu:${metals}_screw`,
      D: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${metals}_throwing_knife`
    ),
    [
      `ABC`,
      ` DB`,
      `  E`
    ], {
      D: `spartanweaponry:handle`,
      E: `#forge:tools/screwdrivers`,
      C: `gtceu:${metals}_rod`,
      B: `gtceu:${metals}_screw`,
      A: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${metals}_tomahawk`
    ),
    [
      `ABC`,
      `BD `,
      `E  `
    ], {
      D: `spartanweaponry:handle`,
      E: `#forge:tools/screwdrivers`,
      A: `gtceu:${metals}_plate`,
      B: `gtceu:${metals}_screw`,
      C: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${metals}_boomerang`
    ),
    [
      `ABC`,
      `BD `,
      `E  `
    ], {
      E: `#forge:tools/screwdrivers`,
      A: `gtceu:${metals}_plate`,
      B: `gtceu:${metals}_screw`,
      C: `#forge:tools/files`,
      D: `spartanweaponry:wooden_boomerang`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${metals}_battleaxe`
    ),
    [
      `ABA`,
      `ACA`,
      `DEF`
    ], {
      E: `spartanweaponry:handle`,
      C: `gtceu:${metals}_ingot`,
      A: `gtceu:${metals}_plate`,
      B: `gtceu:${metals}_rod`,
      F: `#forge:tools/hammers`,
      D: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${metals}_flanged_mace`
    ),
    [
      `ABB`,
      `CDB`,
      `ECF`
    ], {
      E: `spartanweaponry:handle`,
      F: `#forge:tools/screwdrivers`,
      B: `gtceu:${metals}_plate`,
      D: `#forge:rods/wooden`,
      C: `gtceu:${metals}_screw`,
      A: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${metals}_glaive`
    ),
    [
      `ABA`,
      `CDE`,
      `F G`
    ], {
      D: `spartanweaponry:pole`,
      C: `gtceu:${metals}_bolt`,
      E: `#forge:tools/screwdrivers`,
      B: `gtceu:${metals}_rod`,
      G: `#forge:tools/hammers`,
      A: `gtceu:${metals}_screw`,
      F: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${metals}_rapier`
    ),
    [
      ` AB`,
      `CBD`,
      `EC `
    ], {
      E: `spartanweaponry:handle`,
      B: `gtceu:${metals}_rod`,
      C: `gtceu:${metals}_plate`,
      D: `#forge:tools/hammers`,
      A: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${metals}_quarterstaff`
    ),
    [
      `ABC`,
      `BDB`,
      `CBE`
    ], {
      C: `gtceu:${metals}_ring`,
      D: `spartanweaponry:pole`,
      A: `#forge:tools/screwdrivers`,
      B: `gtceu:${metals}_bolt`,
      E: `#forge:tools/hammers`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${metals}_scythe`
    ),
    [
      `AAB`,
      `CDE`,
      `F  `
    ], {
      D: `spartanweaponry:pole`,
      C: `gtceu:${metals}_bolt`,
      B: `gtceu:${metals}_ingot`,
      A: `gtceu:${metals}_plate`,
      F: `#forge:tools/hammers`,
      E: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:${metals}_javelin`
    ),
    [
      ` AB`,
      `CDA`,
      `EF `
    ], {
      D: `spartanweaponry:pole`,
      F: `#forge:tools/screwdrivers`,
      B: `gtceu:${metals}_rod`,
      E: `#forge:rods/wooden`,
      A: `gtceu:${metals}_screw`,
      C: `#forge:tools/files`
    }
  )
});

//special cases
  
  //diamond
  {
  event.shaped(
      Item.of('spartanweaponry:diamond_saber'),
      [
         ' A ',
         'BA ',
         'CDE'
      ], {
         D: 'spartanweaponry:handle',
         C: 'minecraft:diamond',
         A: 'gtceu:diamond_plate',
         B: '#forge:tools/files',
         E: '#forge:tools/hammers'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:diamond_katana'),
      [
         'ABC',
         'BC ',
         'DE '
      ], {
         D: 'spartanweaponry:handle',
         C: 'minecraft:diamond',
         B: 'gtceu:diamond_plate',
         A: '#forge:tools/files',
         E: '#forge:tools/hammers'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:diamond_bolt', 4),
      [
         ' AB',
         ' C ',
         'D  '
      ], {
         C: 'gtceu:iron_bolt',
         A: '#forge:tools/hammers',
         D: 'minecraft:feather',
         B: 'gtceu:diamond_plate'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:diamond_dagger'),
      [
         'ABC',
         'DED',
         '   '
      ], {
         E: 'spartanweaponry:handle',
         D: 'gtceu:diamond_bolt',
         B: 'gtceu:diamond_plate',
         A: '#forge:tools/hammers',
         C: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:diamond_parrying_dagger'),
      [
         'ABC',
         'DE ',
         '   '
      ], {
         E: 'spartanweaponry:handle',
         B: 'gtceu:diamond_plate',
         D: 'gtceu:diamond_rod',
         C: '#forge:tools/hammers',
         A: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:diamond_longsword'),
      [
         ' A ',
         'BAC',
         'DED'
      ], {
         E: 'spartanweaponry:handle',
         A: 'gtceu:diamond_plate',
         D: 'gtceu:diamond_rod',
         C: '#forge:tools/hammers',
         B: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:diamond_battle_hammer'),
      [
         'AAA',
         'AAA',
         'BCD'
      ], {
         C: 'spartanweaponry:handle',
         A: 'gtceu:diamond_plate',
         D: '#forge:tools/hammers',
         B: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:diamond_warhammer'),
      [
         'ABC',
         'DE ',
         ' F '
      ], {
         F: 'spartanweaponry:handle',
         B: 'gtceu:diamond_bolt',
         D: 'minecraft:diamond',
         E: 'gtceu:diamond_plate',
         C: '#forge:tools/hammers',
         A: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:diamond_halberd'),
      [
         'ABC',
         'ADE',
         'FG '
      ], {
         G: 'spartanweaponry:pole',
         E: 'gtceu:diamond_bolt',
         D: 'minecraft:diamond',
         A: 'gtceu:diamond_plate',
         B: 'gtceu:diamond_rod',
         F: '#forge:tools/hammers',
         C: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:diamond_greatsword'),
      [
         ' A ',
         'BAC',
         'DED'
      ], {
         E: 'spartanweaponry:handle',
         D: 'gtceu:diamond_rod',
         A: 'coregregation:double_diamond_plate',
         C: '#forge:tools/hammers',
         B: '#forge:tools/files'
      }
   )

   event.shaped(
      Item.of('spartanweaponry:diamond_spear'),
      [
         'ABC',
         ' DB',
         '  E'
      ], {
         D: 'spartanweaponry:pole',
         B: 'gtceu:diamond_bolt',
         C: 'gtceu:diamond_plate',
         E: '#forge:tools/hammers',
         A: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:diamond_pike'),
      [
         'ABC',
         'DEB',
         'EF '
      ], {
         E: 'spartanweaponry:pole',
         A: '#forge:tools/screwdrivers',
         C: 'gtceu:diamond_rod',
         F: '#forge:tools/hammers',
         B: 'gtceu:diamond_screw',
         D: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:diamond_lance'),
      [
         'ABC',
         'DEB',
         'FDG'
      ], {
         E: 'spartanweaponry:pole',
         F: 'spartanweaponry:handle',
         C: 'gtceu:diamond_rod',
         D: 'gtceu:diamond_plate',
         G: '#forge:tools/hammers',
         B: 'gtceu:diamond_screw',
         A: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:diamond_longbow'),
      [
         'ABC',
         'BDE',
         'CFG'
      ], {
         G: '#forge:tools/screwdrivers',
         A: 'gtceu:diamond_plate',
         C: 'gtceu:diamond_rod',
         D: 'spartanweaponry:wooden_longbow',
         F: '#forge:tools/hammers',
         B: 'gtceu:diamond_screw',
         E: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:diamond_heavy_crossbow'),
      [
         'ABA',
         'BCD',
         'AE '
      ], {
         A: 'gtceu:diamond_plate',
         C: 'spartanweaponry:wooden_heavy_crossbow',
         E: '#forge:tools/hammers',
         B: 'gtceu:diamond_screw',
         D: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:diamond_throwing_knife'),
      [
         'ABC',
         ' DB',
         '  E'
      ], {
         D: 'spartanweaponry:handle',
         E: '#forge:tools/screwdrivers',
         C: 'gtceu:diamond_rod',
         B: 'gtceu:diamond_screw',
         A: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:diamond_tomahawk'),
      [
         'ABC',
         'BD ',
         'E  '
      ], {
         D: 'spartanweaponry:handle',
         E: '#forge:tools/screwdrivers',
         A: 'gtceu:diamond_plate',
         B: 'gtceu:diamond_screw',
         C: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:diamond_boomerang'),
      [
         'ABC',
         'BD ',
         'E  '
      ], {
         E: '#forge:tools/screwdrivers',
         A: 'gtceu:diamond_plate',
         B: 'gtceu:diamond_screw',
         C: '#forge:tools/files',
         D: 'spartanweaponry:wooden_boomerang'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:diamond_battleaxe'),
      [
         'ABA',
         'ACA',
         'DEF'
      ], {
         E: 'spartanweaponry:handle',
         C: 'minecraft:diamond',
         A: 'gtceu:diamond_plate',
         B: 'gtceu:diamond_rod',
         F: '#forge:tools/hammers',
         D: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:diamond_flanged_mace'),
      [
         'ABB',
         'CDB',
         'ECF'
      ], {
         E: 'spartanweaponry:handle',
         F: '#forge:tools/screwdrivers',
         B: 'gtceu:diamond_plate',
         D: '#forge:rods/wooden',
         C: 'gtceu:diamond_screw',
         A: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:diamond_glaive'),
      [
         'ABA',
         'CDE',
         'F G'
      ], {
         D: 'spartanweaponry:pole',
         C: 'gtceu:diamond_bolt',
         E: '#forge:tools/screwdrivers',
         B: 'gtceu:diamond_rod',
         G: '#forge:tools/hammers',
         A: 'gtceu:diamond_screw',
         F: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:diamond_rapier'),
      [
         ' AB',
         'CBD',
         'EC '
      ], {
         E: 'spartanweaponry:handle',
         B: 'gtceu:diamond_rod',
         C: 'gtceu:diamond_plate',
         D: '#forge:tools/hammers',
         A: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:diamond_quarterstaff'),
      [
         'ABC',
         'BDB',
         'CBE'
      ], {
         C: 'gtceu:diamond_plate',
         D: 'spartanweaponry:pole',
         A: '#forge:tools/screwdrivers',
         B: 'gtceu:diamond_bolt',
         E: '#forge:tools/hammers'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:diamond_scythe'),
      [
         'AAB',
         'CDE',
         'F  '
      ], {
         D: 'spartanweaponry:pole',
         C: 'gtceu:diamond_bolt',
         B: 'minecraft:diamond',
         A: 'gtceu:diamond_plate',
         F: '#forge:tools/hammers',
         E: '#forge:tools/files'
      }
   )

   event.shaped(
      Item.of('spartanweaponry:diamond_javelin'),
      [
         ' AB',
         'CDA',
         'EF '
      ], {
         D: 'spartanweaponry:pole',
         F: 'gtceu:diamond_screwdriver',
         B: 'gtceu:diamond_rod',
         E: '#forge:rods/wooden',
         A: 'gtceu:diamond_screw',
         C: '#forge:tools/files'
      }
   )
  } 

   //stone
   {
  event.shaped(
    Item.of('spartanweaponry:stone_saber'),
    [
      'CDB',
      'DB ',
      'EA '
    ], {
      D: 'minecraft:stone',
      E: 'spartanweaponry:handle',
      C: '#forge:tools/hammers',
      B: 'minecraft:cobblestone',
      A: '#forge:tools/files'
    }
  )
    event.shaped(
    Item.of('spartanweaponry:stone_javelin'),
    [
      ' AB',
      'CDA',
      'EF '
    ], {
      D: 'spartanweaponry:pole',
      A: 'gtceu:wood_screw',
      F: '#forge:tools/screwdrivers',
      E: '#forge:rods/wooden',
      B: 'minecraft:cobblestone',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('spartanweaponry:stone_dagger'),
    [
      ' AB',
      ' CD',
      '   '
    ], {
      C: 'spartanweaponry:handle',
      A: '#forge:tools/hammers',
      B: 'minecraft:cobblestone',
      D: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('spartanweaponry:stone_parrying_dagger'),
    [
      'ABC',
      'DE ',
      '   '
    ], {
      D: 'minecraft:stone',
      E: 'spartanweaponry:handle',
      C: '#forge:tools/hammers',
      B: 'minecraft:cobblestone',
      A: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('spartanweaponry:stone_katana'),
    [
      'ABC',
      'BC ',
      'DE '
    ], {
      C: 'minecraft:stone',
      D: 'spartanweaponry:handle',
      E: '#forge:tools/hammers',
      B: 'minecraft:cobblestone',
      A: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('spartanweaponry:stone_warhammer'),
    [
      'ABC',
      'DB ',
      ' E '
    ], {
      B: 'minecraft:stone',
      E: 'spartanweaponry:handle',
      C: '#forge:tools/hammers',
      D: 'minecraft:cobblestone',
      A: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('spartanweaponry:stone_halberd'),
    [
      'ABC',
      'ADB',
      'EF '
    ], {
      D: 'minecraft:stone',
      F: 'spartanweaponry:pole',
      B: 'gtceu:stone_rod',
      E: '#forge:tools/hammers',
      A: 'minecraft:cobblestone',
      C: '#forge:tools/files'
    }
  )
   }
   //wood
   {
  event.shaped(
    Item.of('spartanweaponry:wooden_dagger'),
    [
      ' AB',
      ' CD',
      '   '
    ], {
      C: 'spartanweaponry:handle',
      A: '#forge:tools/mallets',
      D: '#forge:tools/knives',
      B: '#minecraft:planks'
    }
  ).damageIngredient('#forge:tools/knives', '1')
  event.shaped(
    Item.of('spartanweaponry:wooden_parrying_dagger'),
    [
      'ABC',
      'DE ',
      '   '
    ], {
      E: 'spartanweaponry:handle',
      D: '#minecraft:logs',
      A: '#forge:tools/mallets',
      C: '#forge:tools/knives',
      B: '#minecraft:planks'
    }
  ).damageIngredient('#forge:tools/knives', '1')
  event.shaped(
    Item.of('spartanweaponry:wooden_longsword'),
    [
      ' A ',
      'BAC',
      'EDE'
    ], {
      D: 'spartanweaponry:handle',
      B: '#forge:tools/mallets',
      C: '#forge:tools/knives',
      A: '#minecraft:planks',
      E: '#forge:rods/wooden'
    }
  ).damageIngredient('#forge:tools/knives', '1')
  event.shaped(
    Item.of('spartanweaponry:wooden_saber'),
    [
      ' A ',
      'BA ',
      'ACD'
    ], {
      C: 'spartanweaponry:handle',
      B: '#forge:tools/mallets',
      D: '#forge:tools/knives',
      A: '#minecraft:planks'
    }
  ).damageIngredient('#forge:tools/knives', '1')
  event.shaped(
    Item.of('spartanweaponry:wooden_katana'),
    [
      'ABC',
      'BC ',
      'DE '
    ], {
      D: 'spartanweaponry:handle',
      A: '#forge:tools/knives',
      E: '#forge:tools/mallets',
      B: '#forge:rods/wooden',
      C: '#minecraft:planks'
    }
  ).damageIngredient('#forge:tools/knives', '1')
  event.shaped(
    Item.of('spartanweaponry:wooden_rapier'),
    [
      ' AB',
      'CBD',
      'EC '
    ], {
      E: 'spartanweaponry:handle',
      A: '#forge:tools/mallets',
      D: '#forge:tools/knives',
      C: '#forge:rods/wooden',
      B: '#minecraft:planks'
    }
  ).damageIngredient('#forge:tools/knives', '1')
  event.shaped(
    Item.of('spartanweaponry:wooden_greatsword'),
    [
      'ABC',
      'DBD',
      'EFE'
    ], {
      F: 'spartanweaponry:handle',
      B: '#minecraft:logs',
      A: '#forge:tools/mallets',
      C: '#forge:tools/knives',
      D: '#forge:rods/wooden',
      E: '#minecraft:planks'
    }
  ).damageIngredient('#forge:tools/knives', '1')
  event.shaped(
    Item.of('spartanweaponry:wooden_battle_hammer'),
    [
      'AAA',
      'AAA',
      'BCD'
    ], {
      C: 'spartanweaponry:handle',
      B: '#forge:tools/knives',
      D: '#forge:tools/mallets',
      A: '#minecraft:planks'
    }
  ).damageIngredient('#forge:tools/knives', '1')
  event.shaped(
    Item.of('spartanweaponry:wooden_warhammer'),
    [
      'ABC',
      'DD ',
      ' E '
    ], {
      E: 'spartanweaponry:handle',
      A: '#forge:tools/knives',
      C: '#forge:tools/mallets',
      B: '#forge:rods/wooden',
      D: '#minecraft:planks'
    }
  ).damageIngredient('#forge:tools/knives', '1')
  event.shaped(
    Item.of('spartanweaponry:wooden_spear'),
    [
      'A  ',
      'BC ',
      'DBE'
    ], {
      D: 'spartanweaponry:pole',
      A: '#forge:tools/knives',
      E: '#forge:tools/mallets',
      B: '#forge:rods/wooden',
      C: '#minecraft:planks'
    }
  ).damageIngredient('#forge:tools/knives', '1')
  event.shaped(
    Item.of('spartanweaponry:wooden_pike'),
    [
      ' AB',
      ' CD',
      'C  '
    ], {
      C: 'spartanweaponry:pole',
      A: '#forge:tools/knives',
      D: '#forge:tools/mallets',
      B: '#forge:rods/wooden'
    }
  ).damageIngredient('#forge:tools/knives', '1')
  event.shaped(
    Item.of('spartanweaponry:wooden_lance'),
    [
      ' AB',
      'CDE',
      'FC '
    ], {
      D: 'spartanweaponry:pole',
      F: 'spartanweaponry:handle',
      A: '#forge:tools/mallets',
      E: '#forge:tools/knives',
      B: '#forge:rods/wooden',
      C: '#minecraft:planks'
    }
  ).damageIngredient('#forge:tools/knives', '1')
  event.shaped(
    Item.of('spartanweaponry:wooden_throwing_knife'),
    [
      ' AB',
      ' CD',
      '   '
    ], {
      C: 'spartanweaponry:handle',
      A: '#forge:tools/knives',
      D: '#forge:tools/mallets',
      B: '#forge:rods/wooden'
    }
  ).damageIngredient('#forge:tools/knives', '1')
  event.shaped(
    Item.of('spartanweaponry:wooden_tomahawk'),
    [
      'AB ',
      'CD ',
      '   '
    ], {
      D: 'spartanweaponry:handle',
      B: '#forge:tools/mallets',
      C: '#forge:tools/knives',
      A: '#minecraft:planks'
    }
  ).damageIngredient('#forge:tools/knives', '1')
  event.shaped(
    Item.of('spartanweaponry:wooden_javelin'),
    [
      ' AB',
      ' CD',
      'E  '
    ], {
      C: 'spartanweaponry:pole',
      A: '#forge:tools/mallets',
      D: '#forge:tools/knives',
      E: '#forge:rods/wooden',
      B: '#minecraft:planks'
    }
  ).damageIngredient('#forge:tools/knives', '1')
  event.shaped(
    Item.of('spartanweaponry:wooden_boomerang'),
    [
      'ABB',
      'BCD',
      'B  '
    ], {
      A: '#minecraft:logs',
      C: '#forge:tools/knives',
      D: '#forge:tools/mallets',
      B: '#minecraft:planks'
    }
  ).damageIngredient('#forge:tools/knives', '1')
  event.shaped(
    Item.of('spartanweaponry:wooden_battleaxe'),
    [
      'ABA',
      'ACA',
      'DEF'
    ], {
      E: 'spartanweaponry:handle',
      C: '#minecraft:logs',
      D: '#forge:tools/knives',
      F: '#forge:tools/mallets',
      B: '#forge:rods/wooden',
      A: '#minecraft:planks'
    }
  ).damageIngredient('#forge:tools/knives', '1')
  event.shaped(
    Item.of('spartanweaponry:wooden_flanged_mace'),
    [
      ' AA',
      'BCA',
      'DE '
    ], {
      D: 'spartanweaponry:handle',
      E: 'spartanweaponry:wooden_battleaxe',
      B: '#forge:tools/knives',
      C: '#forge:rods/wooden',
      A: '#minecraft:planks'
    }
  ).damageIngredient('#forge:tools/knives', '1')
  event.shaped(
    Item.of('spartanweaponry:wooden_glaive'),
    [
      'ABC',
      'DE ',
      '   '
    ], {
      E: 'spartanweaponry:pole',
      A: '#forge:tools/knives',
      C: '#forge:tools/mallets',
      D: '#forge:rods/wooden',
      B: '#minecraft:planks'
    }
  ).damageIngredient('#forge:tools/knives', '1')
  event.shaped(
    Item.of('spartanweaponry:wooden_quarterstaff'),
    [
      '  A',
      'BC ',
      'AD '
    ], {
      C: 'spartanweaponry:pole',
      B: '#forge:tools/mallets',
      D: '#forge:tools/knives',
      A: '#minecraft:planks'
    }
  ).damageIngredient('#forge:tools/knives', '1')
  event.shaped(
    Item.of('spartanweaponry:wooden_scythe'),
    [
      'AAB',
      'CDE',
      '   '
    ], {
      D: 'spartanweaponry:pole',
      B: '#minecraft:logs',
      C: '#forge:tools/knives',
      E: '#forge:tools/mallets',
      A: '#minecraft:planks'
    }
  ).damageIngredient('#forge:tools/knives', '1')
   }


   //alumiNIUM
   {
   event.shaped(
    Item.of(
      `spartanweaponry:aluminum_saber`
    ),
    [
      ` A `,
      `BA `,
      `CDE`
    ], {
      D: `spartanweaponry:handle`,
      C: `gtceu:aluminium_ingot`,
      A: `gtceu:aluminium_plate`,
      B: `#forge:tools/files`,
      E: `#forge:tools/hammers`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:aluminum_katana`
    ),
    [
      `ABC`,
      `BC `,
      `DE `
    ], {
      D: `spartanweaponry:handle`,
      C: `gtceu:aluminium_ingot`,
      B: `gtceu:aluminium_plate`,
      A: `#forge:tools/files`,
      E: `#forge:tools/hammers`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:aluminum_dagger`
    ),
    [
      `ABC`,
      `DED`,
      `   `
    ], {
      E: `spartanweaponry:handle`,
      D: `gtceu:aluminium_bolt`,
      B: `gtceu:aluminium_plate`,
      A: `#forge:tools/hammers`,
      C: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:aluminum_parrying_dagger`
    ),
    [
      `ABC`,
      `DE `,
      `   `
    ], {
      E: `spartanweaponry:handle`,
      B: `gtceu:aluminium_plate`,
      D: `gtceu:aluminium_rod`,
      C: `#forge:tools/hammers`,
      A: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:aluminum_longsword`
    ),
    [
      ` A `,
      `BAC`,
      `DED`
    ], {
      E: `spartanweaponry:handle`,
      A: `gtceu:aluminium_plate`,
      D: `gtceu:aluminium_rod`,
      C: `#forge:tools/hammers`,
      B: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:aluminum_battle_hammer`
    ),
    [
      `AAA`,
      `AAA`,
      `BCD`
    ], {
      C: `spartanweaponry:handle`,
      A: `gtceu:aluminium_plate`,
      D: `#forge:tools/hammers`,
      B: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:aluminum_warhammer`
    ),
    [
      `ABC`,
      `DE `,
      ` F `
    ], {
      F: `spartanweaponry:handle`,
      B: `gtceu:aluminium_bolt`,
      D: `gtceu:aluminium_ingot`,
      E: `gtceu:aluminium_plate`,
      C: `#forge:tools/hammers`,
      A: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:aluminum_halberd`
    ),
    [
      `ABC`,
      `ADE`,
      `FG `
    ], {
      G: `spartanweaponry:pole`,
      E: `gtceu:aluminium_bolt`,
      D: `gtceu:aluminium_ingot`,
      A: `gtceu:aluminium_plate`,
      B: `gtceu:aluminium_rod`,
      F: `#forge:tools/hammers`,
      C: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:aluminum_greatsword`
    ),
    [
      ` A `,
      `BAC`,
      `DED`
    ], {
      E: `spartanweaponry:handle`,
      D: `gtceu:aluminium_rod`,
      A: `gtceu:double_aluminium_plate`,
      C: `#forge:tools/hammers`,
      B: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:aluminum_spear`
    ),
    [
      `ABC`,
      ` DB`,
      `  E`
    ], {
      D: `spartanweaponry:pole`,
      B: `gtceu:aluminium_bolt`,
      C: `gtceu:aluminium_plate`,
      E: `#forge:tools/hammers`,
      A: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:aluminum_pike`
    ),
    [
      `ABC`,
      `DEB`,
      `EF `
    ], {
      E: `spartanweaponry:pole`,
      A: `#forge:tools/screwdrivers`,
      C: `gtceu:aluminium_rod`,
      F: `#forge:tools/hammers`,
      B: `gtceu:aluminium_screw`,
      D: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:aluminum_lance`
    ),
    [
      `ABC`,
      `DEB`,
      `FDG`
    ], {
      E: `spartanweaponry:pole`,
      F: `spartanweaponry:handle`,
      C: `gtceu:aluminium_rod`,
      D: `gtceu:aluminium_plate`,
      G: `#forge:tools/hammers`,
      B: `gtceu:aluminium_screw`,
      A: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:aluminum_longbow`
    ),
    [
      `ABC`,
      `BDE`,
      `CFG`
    ], {
      G: `#forge:tools/screwdrivers`,
      A: `gtceu:aluminium_plate`,
      C: `gtceu:aluminium_rod`,
      D: `spartanweaponry:wooden_longbow`,
      F: `#forge:tools/hammers`,
      B: `gtceu:aluminium_screw`,
      E: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:aluminum_heavy_crossbow`
    ),
    [
      `ABA`,
      `BCD`,
      `AE `
    ], {
      A: `gtceu:aluminium_plate`,
      C: `spartanweaponry:wooden_heavy_crossbow`,
      E: `#forge:tools/hammers`,
      B: `gtceu:aluminium_screw`,
      D: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:aluminum_throwing_knife`
    ),
    [
      `ABC`,
      ` DB`,
      `  E`
    ], {
      D: `spartanweaponry:handle`,
      E: `#forge:tools/screwdrivers`,
      C: `gtceu:aluminium_rod`,
      B: `gtceu:aluminium_screw`,
      A: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:aluminum_tomahawk`
    ),
    [
      `ABC`,
      `BD `,
      `E  `
    ], {
      D: `spartanweaponry:handle`,
      E: `#forge:tools/screwdrivers`,
      A: `gtceu:aluminium_plate`,
      B: `gtceu:aluminium_screw`,
      C: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:aluminum_boomerang`
    ),
    [
      `ABC`,
      `BD `,
      `E  `
    ], {
      E: `#forge:tools/screwdrivers`,
      A: `gtceu:aluminium_plate`,
      B: `gtceu:aluminium_screw`,
      C: `#forge:tools/files`,
      D: `spartanweaponry:wooden_boomerang`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:aluminum_battleaxe`
    ),
    [
      `ABA`,
      `ACA`,
      `DEF`
    ], {
      E: `spartanweaponry:handle`,
      C: `gtceu:aluminium_ingot`,
      A: `gtceu:aluminium_plate`,
      B: `gtceu:aluminium_rod`,
      F: `#forge:tools/hammers`,
      D: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:aluminum_flanged_mace`
    ),
    [
      `ABB`,
      `CDB`,
      `ECF`
    ], {
      E: `spartanweaponry:handle`,
      F: `#forge:tools/screwdrivers`,
      B: `gtceu:aluminium_plate`,
      D: `#forge:rods/wooden`,
      C: `gtceu:aluminium_screw`,
      A: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:aluminum_glaive`
    ),
    [
      `ABA`,
      `CDE`,
      `F G`
    ], {
      D: `spartanweaponry:pole`,
      C: `gtceu:aluminium_bolt`,
      E: `#forge:tools/screwdrivers`,
      B: `gtceu:aluminium_rod`,
      G: `#forge:tools/hammers`,
      A: `gtceu:aluminium_screw`,
      F: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:aluminum_rapier`
    ),
    [
      ` AB`,
      `CBD`,
      `EC `
    ], {
      E: `spartanweaponry:handle`,
      B: `gtceu:aluminium_rod`,
      C: `gtceu:aluminium_plate`,
      D: `#forge:tools/hammers`,
      A: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:aluminum_quarterstaff`
    ),
    [
      `ABC`,
      `BDB`,
      `CBE`
    ], {
      C: `gtceu:aluminium_ring`,
      D: `spartanweaponry:pole`,
      A: `#forge:tools/screwdrivers`,
      B: `gtceu:aluminium_bolt`,
      E: `#forge:tools/hammers`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:aluminum_scythe`
    ),
    [
      `AAB`,
      `CDE`,
      `F  `
    ], {
      D: `spartanweaponry:pole`,
      C: `gtceu:aluminium_bolt`,
      B: `gtceu:aluminium_ingot`,
      A: `gtceu:aluminium_plate`,
      F: `#forge:tools/hammers`,
      E: `#forge:tools/files`
    }
  )
  event.shaped(
    Item.of(
      `spartanweaponry:aluminum_javelin`
    ),
    [
      ` AB`,
      `CDA`,
      `EF `
    ], {
      D: `spartanweaponry:pole`,
      F: `#forge:tools/screwdrivers`,
      B: `gtceu:aluminium_rod`,
      E: `#forge:rods/wooden`,
      A: `gtceu:aluminium_screw`,
      C: `#forge:tools/files`
    }
  )
   }

   //gold
   {
 event.shaped(
      Item.of('spartanweaponry:golden_saber'),
      [
         ' A ',
         'BA ',
         'CDE'
      ], {
         D: 'spartanweaponry:handle',
         C: 'minecraft:gold_ingot',
         A: 'gtceu:gold_plate',
         B: '#forge:tools/files',
         E: '#forge:tools/hammers'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:golden_katana'),
      [
         'ABC',
         'BC ',
         'DE '
      ], {
         D: 'spartanweaponry:handle',
         C: 'minecraft:gold_ingot',
         B: 'gtceu:gold_plate',
         A: '#forge:tools/files',
         E: '#forge:tools/hammers'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:golden_dagger'),
      [
         'ABC',
         'DED',
         '   '
      ], {
         E: 'spartanweaponry:handle',
         D: 'gtceu:gold_bolt',
         B: 'gtceu:gold_plate',
         A: '#forge:tools/hammers',
         C: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:golden_parrying_dagger'),
      [
         'ABC',
         'DE ',
         '   '
      ], {
         E: 'spartanweaponry:handle',
         B: 'gtceu:gold_plate',
         D: 'gtceu:gold_rod',
         C: '#forge:tools/hammers',
         A: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:golden_longsword'),
      [
         ' A ',
         'BAC',
         'DED'
      ], {
         E: 'spartanweaponry:handle',
         A: 'gtceu:gold_plate',
         D: 'gtceu:gold_rod',
         C: '#forge:tools/hammers',
         B: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:golden_battle_hammer'),
      [
         'AAA',
         'AAA',
         'BCD'
      ], {
         C: 'spartanweaponry:handle',
         A: 'gtceu:gold_plate',
         D: '#forge:tools/hammers',
         B: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:golden_warhammer'),
      [
         'ABC',
         'DE ',
         ' F '
      ], {
         F: 'spartanweaponry:handle',
         B: 'gtceu:gold_bolt',
         D: 'minecraft:gold_ingot',
         E: 'gtceu:gold_plate',
         C: '#forge:tools/hammers',
         A: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:golden_halberd'),
      [
         'ABC',
         'ADE',
         'FG '
      ], {
         G: 'spartanweaponry:pole',
         E: 'gtceu:gold_bolt',
         D: 'minecraft:gold_ingot',
         A: 'gtceu:gold_plate',
         B: 'gtceu:gold_rod',
         F: '#forge:tools/hammers',
         C: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:golden_greatsword'),
      [
         ' A ',
         'BAC',
         'DED'
      ], {
         E: 'spartanweaponry:handle',
         D: 'gtceu:gold_rod',
         A: 'gtceu:double_gold_plate',
         C: '#forge:tools/hammers',
         B: '#forge:tools/files'
      }
   )

   event.shaped(
      Item.of('spartanweaponry:golden_spear'),
      [
         'ABC',
         ' DB',
         '  E'
      ], {
         D: 'spartanweaponry:pole',
         B: 'gtceu:gold_bolt',
         C: 'gtceu:gold_plate',
         E: '#forge:tools/hammers',
         A: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:golden_pike'),
      [
         'ABC',
         'DEB',
         'EF '
      ], {
         E: 'spartanweaponry:pole',
         A: '#forge:tools/screwdrivers',
         C: 'gtceu:gold_rod',
         F: '#forge:tools/hammers',
         B: 'gtceu:gold_screw',
         D: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:golden_lance'),
      [
         'ABC',
         'DEB',
         'FDG'
      ], {
         E: 'spartanweaponry:pole',
         F: 'spartanweaponry:handle',
         C: 'gtceu:gold_rod',
         D: 'gtceu:gold_plate',
         G: '#forge:tools/hammers',
         B: 'gtceu:gold_screw',
         A: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:golden_longbow'),
      [
         'ABC',
         'BDE',
         'CFG'
      ], {
         G: '#forge:tools/screwdrivers',
         A: 'gtceu:gold_plate',
         C: 'gtceu:gold_rod',
         D: 'spartanweaponry:wooden_longbow',
         F: '#forge:tools/hammers',
         B: 'gtceu:gold_screw',
         E: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:golden_heavy_crossbow'),
      [
         'ABA',
         'BCD',
         'AE '
      ], {
         A: 'gtceu:gold_plate',
         C: 'spartanweaponry:wooden_heavy_crossbow',
         E: '#forge:tools/hammers',
         B: 'gtceu:gold_screw',
         D: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:golden_throwing_knife'),
      [
         'ABC',
         ' DB',
         '  E'
      ], {
         D: 'spartanweaponry:handle',
         E: '#forge:tools/screwdrivers',
         C: 'gtceu:gold_rod',
         B: 'gtceu:gold_screw',
         A: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:golden_tomahawk'),
      [
         'ABC',
         'BD ',
         'E  '
      ], {
         D: 'spartanweaponry:handle',
         E: '#forge:tools/screwdrivers',
         A: 'gtceu:gold_plate',
         B: 'gtceu:gold_screw',
         C: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:golden_boomerang'),
      [
         'ABC',
         'BD ',
         'E  '
      ], {
         E: '#forge:tools/screwdrivers',
         A: 'gtceu:gold_plate',
         B: 'gtceu:gold_screw',
         C: '#forge:tools/files',
         D: 'spartanweaponry:wooden_boomerang'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:golden_battleaxe'),
      [
         'ABA',
         'ACA',
         'DEF'
      ], {
         E: 'spartanweaponry:handle',
         C: 'minecraft:gold_ingot',
         A: 'gtceu:gold_plate',
         B: 'gtceu:gold_rod',
         F: '#forge:tools/hammers',
         D: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:golden_flanged_mace'),
      [
         'ABB',
         'CDB',
         'ECF'
      ], {
         E: 'spartanweaponry:handle',
         F: '#forge:tools/screwdrivers',
         B: 'gtceu:gold_plate',
         D: '#forge:rods/wooden',
         C: 'gtceu:gold_screw',
         A: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:golden_glaive'),
      [
         'ABA',
         'CDE',
         'F G'
      ], {
         D: 'spartanweaponry:pole',
         C: 'gtceu:gold_bolt',
         E: '#forge:tools/screwdrivers',
         B: 'gtceu:gold_rod',
         G: '#forge:tools/hammers',
         A: 'gtceu:gold_screw',
         F: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:golden_rapier'),
      [
         ' AB',
         'CBD',
         'EC '
      ], {
         E: 'spartanweaponry:handle',
         B: 'gtceu:gold_rod',
         C: 'gtceu:gold_plate',
         D: '#forge:tools/hammers',
         A: '#forge:tools/files'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:golden_quarterstaff'),
      [
         'ABC',
         'BDB',
         'CBE'
      ], {
         C: 'gtceu:gold_plate',
         D: 'spartanweaponry:pole',
         A: '#forge:tools/screwdrivers',
         B: 'gtceu:gold_bolt',
         E: '#forge:tools/hammers'
      }
   )
   event.shaped(
      Item.of('spartanweaponry:golden_scythe'),
      [
         'AAB',
         'CDE',
         'F  '
      ], {
         D: 'spartanweaponry:pole',
         C: 'gtceu:gold_bolt',
         B: 'minecraft:gold_ingot',
         A: 'gtceu:gold_plate',
         F: '#forge:tools/hammers',
         E: '#forge:tools/files'
      }
   )

   event.shaped(
      Item.of('spartanweaponry:golden_javelin'),
      [
         ' AB',
         'CDA',
         'EF '
      ], {
         D: 'spartanweaponry:pole',
         F: 'gtceu:gold_screwdriver',
         B: 'gtceu:gold_rod',
         E: '#forge:rods/wooden',
         A: 'gtceu:gold_screw',
         C: '#forge:tools/files'
      }
   )
   }
  //arrows

  event.shaped(
    Item.of('spartanweaponry:diamond_arrow', 4),
    [
      'AB ',
      ' C ',
      ' D '
    ], {
      B: 'gtceu:diamond_plate',
      C: '#forge:rods/wooden',
      D: 'minecraft:feather',
      A: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('spartanweaponry:wooden_arrow', 4),
    [
      'AB ',
      ' C ',
      ' D '
    ], {
      B: '#minecraft:planks',
      C: '#forge:rods/wooden',
      D: 'minecraft:feather',
      A: '#forge:tools/knives'
    }
  ).damageIngredient('#forge:tools/knives', '1')


//other

   event.shaped(
    Item.of('spartanweaponry:bolt', 4),
    [
        ' AB',
        ' C ',
        'D  '
    ],
    {
        C: 'gtceu:iron_bolt',
        B: 'gtceu:iron_plate',
        A: '#forge:tools/hammers',
        D: 'minecraft:feather'
    }
)
  event.shaped(
    Item.of('spartanweaponry:wooden_club'),
    [
      ' AB',
      'ABA',
      'CA '
    ], {
      B: '#minecraft:logs',
      A: 'gtceu:wood_plate',
      C: 'spartanweaponry:simple_handle'
    }
  )
  event.shaped(
    Item.of('spartanweaponry:studded_club'),
    [
      'ABB',
      'BCB',
      'BB '
    ], {
      B: 'gtceu:iron_bolt',
      C: 'spartanweaponry:wooden_club',
      A: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('spartanweaponry:cestus'),
    [
      'ABB',
      'BCB',
      'ABB'
    ], {
      B: 'minecraft:leather',
      A: 'minecraft:string',
      C: 'minecraft:white_wool'
    }
  )
  event.shaped(
    Item.of('spartanweaponry:studded_cestus'),
    [
      'ABB',
      'BCB',
      'BB '
    ], {
      B: 'gtceu:iron_bolt',
      A: '#forge:tools/knives',
      C: 'spartanweaponry:cestus'
    }
  )
  event.shaped(
    Item.of('spartanweaponry:small_arrow_quiver'),
    [
      'ABA',
      'ACA',
      'DDD'
    ], {
      A: 'minecraft:leather',
      D: 'gtceu:iron_plate',
      C: '#forge:tools/hammers',
      B: 'minecraft:string'
    }
  )
  event.shaped(
    Item.of('spartanweaponry:medium_arrow_quiver'),
    [
      'ABA',
      'CDC',
      'EEE'
    ], {
      C: 'minecraft:leather',
      B: 'spartanweaponry:quiver_compartment',
      E: 'gtceu:gold_plate',
      A: 'gtceu:copper_screw',
      D: 'spartanweaponry:small_arrow_quiver'
    }
  )
  event.shaped(
    Item.of('spartanweaponry:quiver_compartment'),
    [
      ' A ',
      'BCB',
      'BCB'
    ], {
      B: 'minecraft:leather',
      A: '#forge:tools/knives',
      C: 'minecraft:string'
    }
  ).damageIngredient('#forge:tools/knives', '1')
  event.shaped(
    Item.of('spartanweaponry:large_arrow_quiver'),
    [
      'ABA',
      'CDC',
      'EEE'
    ], {
      C: 'minecraft:leather',
      B: 'spartanweaponry:quiver_compartment',
      D: 'spartanweaponry:medium_arrow_quiver',
      A: 'gtceu:steel_screw',
      E: 'gtceu:diamond_plate'
    }
  )
  event.shaped(
    Item.of('spartanweaponry:small_bolt_quiver'),
    [
      'A A',
      'BCB',
      'DDD'
    ], {
      B: 'minecraft:leather',
      D: 'gtceu:iron_plate',
      C: '#forge:tools/hammers',
      A: 'minecraft:string'
    }
  )
  event.shaped(
    Item.of('spartanweaponry:medium_bolt_quiver'),
    [
      'A A',
      'BCB',
      'DDD'
    ], {
      B: 'minecraft:leather',
      D: 'gtceu:gold_plate',
      C: 'spartanweaponry:small_bolt_quiver',
      A: 'gtceu:copper_screw'
    }
  )
  event.shaped(
    Item.of('spartanweaponry:large_bolt_quiver'),
    [
      'A A',
      'BCB',
      'DDD'
    ], {
      C: 'spartanweaponry:medium_bolt_quiver',
      B: 'minecraft:leather',
      A: 'gtceu:steel_screw',
      D: 'gtceu:diamond_plate'
    }
  )


//shields 

  //vanilla metals

  vanilla_metals.forEach(vanilla_metals => {
  event.shaped(`spartanshields:${vanilla_metals}_basic_shield`,
    [
      `ABA`,
      `BCB`,
      `DBE`
    ], {
      A: `gtceu:${vanilla_metals}_plate`,
      B: `gtceu:double_${vanilla_metals}_plate`,
      C: `spartanshields:wooden_basic_shield`,
      D: `#forge:tools/hammers`,
      E: `#forge:tools/files`
    });
  event.shaped(`spartanshields:${vanilla_metals}_tower_shield`,
    [
      `PRP`,
      `LSL`,
      `FRH`
    ], {
      P: `gtceu:double_${vanilla_metals}_plate`,
      R: `gtceu:${vanilla_metals}_rod`,
      S: `spartanshields:wooden_tower_shield`,
      L: `gtceu:long_${vanilla_metals}_rod`,
      F: `#forge:tools/files`,
      H: `#forge:tools/hammers`
    });
});

  //modded metals
  
metals.forEach(metals => {
  event.shaped(`spartanshields:${metals}_basic_shield`,
    [
      `ABA`,
      `BCB`,
      `DBE`
    ], {
      A: `gtceu:${metals}_plate`,
      B: `gtceu:double_${metals}_plate`,
      C: `spartanshields:wooden_basic_shield`,
      D: `#forge:tools/hammers`,
      E: `#forge:tools/files`
    });
  event.shaped(`spartanshields:${metals}_tower_shield`,
    [
      `PRP`,
      `LSL`,
      `FRH`
    ], {
      P: `gtceu:double_${metals}_plate`,
      R: `gtceu:${metals}_rod`,
      S: `spartanshields:wooden_tower_shield`,
      L: `gtceu:long_${metals}_rod`,
      F: `#forge:tools/files`,
      H: `#forge:tools/hammers`
    });
});
  
  //special cases
    
    //diamond

  event.shaped('spartanshields:diamond_basic_shield',
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      A: 'gtceu:diamond_plate',
      B: 'coregregation:double_diamond_plate',
      C: 'spartanshields:wooden_basic_shield',
      D: '#forge:tools/hammers',
      E: '#forge:tools/files'
    });
  event.shaped('spartanshields:diamond_tower_shield',
    [
      'PRP',
      'LSL',
      'FRH'
    ], {
      P: 'coregregation:double_diamond_plate',
      R: 'gtceu:diamond_rod',
      S: 'spartanshields:wooden_tower_shield',
      L: 'gtceu:long_diamond_rod',
      F: '#forge:tools/files',
      H: '#forge:tools/hammers'
    });

    //stone

  event.shaped(
    Item.of('spartanshields:stone_basic_shield'),
    [
      'ABC',
      'BDB',
      'EBA'
    ], {
      B: 'minecraft:stone',
      D: 'spartanshields:wooden_basic_shield',
      E: '#forge:tools/hammers',
      A: 'minecraft:cobblestone',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('spartanshields:stone_tower_shield'),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      B: 'minecraft:stone',
      C: 'spartanshields:wooden_basic_shield',
      E: '#forge:tools/hammers',
      A: 'minecraft:cobblestone',
      D: '#forge:tools/files'
    }
  )
    
    //wood

  event.shaped(
    Item.of('spartanshields:wooden_basic_shield'),
    [
      'ABC',
      'BDB',
      'EBA'
    ], {
      D: 'minecraft:flint',
      A: '#minecraft:logs',
      C: '#forge:tools/mallets',
      E: '#forge:tools/knives',
      B: '#minecraft:planks'
    }
  ).damageIngredient('#forge:tools/knives', '1')
  event.shaped(
    Item.of('spartanshields:wooden_tower_shield'),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      C: 'minecraft:flint',
      A: '#minecraft:logs',
      D: '#forge:tools/knives',
      E: '#forge:tools/mallets',
      B: '#minecraft:planks'
    }
  )
});

