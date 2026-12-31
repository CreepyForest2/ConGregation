ServerEvents.recipes(event => {
  event.shaped(
    Item.of('chipped:botanist_workbench'),
    [
      'ABC',
      'DED',
      'FGF'
    ], {
      G: 'minecraft:decorated_pot',
      E: 'craftingstation:crafting_station',
      D: 'gtceu:wood_plate',
      F: 'gtceu:wood_bolt',
      A: '#forge:tools/mallets',
      B: 'create:light_blue_table_cloth',
      C: 'minecraft:flower_pot'
    }
  )
  event.shaped(
    Item.of('chipped:glassblower'),
    [
      'ABC',
      'DED',
      'FGF'
    ], {
      D: 'minecraft:bricks',
      C: 'tinkers_things:blowpipe',
      B: 'coregregation:chisel_with_mortar',
      F: 'gtceu:iron_bolt',
      E: 'craftingstation:crafting_station',
      A: 'ironfurnaces:copper_furnace',
      G: '#forge:tools/hammers'
    }
  ).replaceIngredient('coregregation:chisel_with_mortar',
    'rechiseled:chisel')
  event.shaped(
    Item.of('chipped:carpenters_table'),
    [
      'ABA',
      'CDE',
      'FGF'
    ], {
      B: 'coregregation:flint_saw',
      C: 'gtceu:iron_buzz_saw_blade',
      D: 'craftingstation:crafting_station',
      F: 'gtceu:small_iron_gear',
      A: 'gtceu:wood_bolt',
      E: 'gtceu:wood_plate',
      G: '#forge:tools/mallets'
    }
  )
  event.shaped(
    Item.of('chipped:loom_table'),
    [
      'ABA',
      'CDC',
      '   '
    ], {
      A: 'gtceu:wood_bolt',
      C: 'gtceu:wood_plate',
      B: '#forge:tools/mallets',
      D: 'minecraft:loom'
    }
  )
  event.shaped(
    Item.of('chipped:mason_table'),
    [
      'A B',
      'CDC',
      'EFE'
    ], {
      C: 'minecraft:stone_slab',
      E: 'gtceu:iron_bolt',
      D: 'craftingstation:crafting_station',
      A: 'minecraft:grindstone',
      B: 'rechiseled:chisel',
      F: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('chipped:alchemy_bench'),
    [
      'ABC',
      'DED',
      'FGF'
    ], {
      C: 'minecraft:writable_book',
      E: 'craftingstation:crafting_station',
      D: 'gtceu:wood_plate',
      F: 'gtceu:wood_bolt',
      G: '#forge:tools/mallets',
      B: 'create:red_table_cloth',
      A: 'minecraft:book'
    }
  )
  event.shaped(
    Item.of('chipped:tinkering_table'),
    [
      'ABC',
      'DED',
      'FGF'
    ], {
      B: 'minecraft:comparator',
      E: 'craftingstation:crafting_station',
      D: 'gtceu:iron_plate',
      C: 'minecraft:lantern',
      F: 'gtceu:red_alloy_bolt',
      G: '#forge:tools/hammers',
      A: 'minecraft:piston'
    }
  )
  //const
  const wood = [
    'oak',
    'spruce',
    'birch',
    'jungle',
    'acacia',
    'dark_oak',
    'mangrove',
    'cherry',
  ];
  const woodb = [
    'oak',
    'spruce',
    'birch',
    'jungle',
    'acacia',
    'dark_oak',
    'mangrove',
    'cherry',
    'bamboo',
  ];
  const bicglass = [
    'orange',
    'green',
    'purple'
  ]
  const woods = [
    'oak',
    'spruce',
    'birch',
    'jungle',
    'acacia',
    'dark_oak',
    'mangrove',
    'cherry',
    'crimson',
    'warped',
    'bamboo',
  ];
  const woodsb = [
    'oak',
    'spruce',
    'birch',
    'jungle',
    'acacia',
    'dark_oak',
    'mangrove',
    'cherry',
    'crimson',
    'warped',
  ];
  const colors = [
    'white',
    'orange',
    'magenta',
    'light_blue',
    'yellow',
    'lime',
    'pink',
    'gray',
    'light_gray',
    'cyan',
    'purple',
    'blue',
    'brown',
    'green',
    'red',
    'black',
  ];
  const stones = [
    'andesite',
    'diorite',
    'granite',
    'stone',
    'blackstone',
    'prismarine',
    'dark_prismarine',
    'sandstone',
    'red_sandstone',
    'quartz',
  ];
  const decostone = [
    'andesite',
    'diorite',
    'andesite',
    'blackstone',
    'prismarine',
    'dark_prismarine',
    'stone',
    'blackstone',
  ];
  const crimap = [
    'warped',
    'crimson',
  ];
  event.shaped(
    Item.of('create:metal_girder', 8),
    [
      ' A ',
      'BBB',
      '   '
    ], {
      B: 'gtceu:iron_plate',
      A: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('createframed:copper_window'),
    [
      ' A ',
      ' B ',
      ' C '
    ], {
      A: 'gtceu:copper_plate',
      B: 'minecraft:glass',
      C: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('createframed:zinc_window'),
    [
      ' A ',
      ' B ',
      ' C '
    ], {
      B: 'minecraft:glass',
      A: 'gtceu:zinc_plate',
      C: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('createframed:copper_window_pane', 2),
    [
      '   ',
      'BA ',
      '   '
    ], {
      B: '#forge:tools/saws',
      A: 'createframed:copper_window'
    }
  )
  event.shaped(
    Item.of('createframed:andesite_alloy_window'),
    [
      ' A ',
      ' B ',
      ' C '
    ], {
      B: 'minecraft:glass',
      C: '#forge:tools/hammers',
      A: 'coregregation:andesite_alloy_plate'
    }
  )
  event.shaped(
    Item.of('createframed:andesite_alloy_window_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      B: 'createframed:andesite_alloy_window',
      A: '#forge:tools/saws'
    }
  )
  event.shaped(
    Item.of('createframed:rose_quartz_window'),
    [
      ' A ',
      ' B ',
      ' C '
    ], {
      A: 'create:polished_rose_quartz',
      B: 'minecraft:glass',
      C: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('createframed:rose_quartz_window_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      A: '#forge:tools/saws',
      B: 'createframed:rose_quartz_window'
    }
  )
  event.shaped(
    Item.of('createframed:brass_window'),
    [
      ' A ',
      ' B ',
      ' C '
    ], {
      B: 'minecraft:glass',
      C: '#forge:tools/hammers',
      A: 'gtceu:brass_plate'
    }
  )
  event.shaped(
    Item.of('createframed:brass_window_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      A: '#forge:tools/saws',
      B: 'createframed:brass_window'
    }
  )
  event.shaped(
    Item.of('createframed:cardboard_window'),
    [
      ' A ',
      ' B ',
      '   '
    ], {
      B: 'minecraft:glass',
      A: 'create:cardboard'
    }
  )
  event.shaped(
    Item.of('createframed:cardboard_window_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      A: '#forge:tools/saws',
      B: 'createframed:cardboard_window'
    }
  )
  event.shaped(
    Item.of('create:framed_glass_door'),
    [
      'AAB',
      'AAC',
      'AAD'
    ], {
      B: '#forge:tools/screwdrivers',
      A: 'create:framed_glass',
      D: '#forge:tools/files',
      C: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('create:framed_glass_trapdoor'),
    [
      'ABC',
      'BDB',
      'CBA'
    ], {
      D: '#forge:tools/screwdrivers',
      A: 'gtceu:iron_bolt',
      B: 'create:framed_glass',
      C: 'gtceu:iron_rod'
    }
  )
  event.shaped(
    Item.of('create:framed_glass_trapdoor', 2),
    [
      'ABC',
      'BDB',
      'CBA'
    ], {
      D: '#forge:tools/screwdrivers',
      B: 'create:framed_glass',
      C: 'gtceu:iron_rod',
      A: 'gtceu:steel_bolt'
    }
  )
  event.shaped(
    Item.of('create:framed_glass_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      A: '#forge:tools/saws',
      B: 'create:framed_glass'
    }
  )
  event.shaped(
    Item.of('create:horizontal_framed_glass_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      B: 'create:horizontal_framed_glass',
      A: '#forge:tools/saws'
    }
  )
  event.shaped(
    Item.of('create:vertical_framed_glass_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      A: '#forge:tools/saws',
      B: 'create:vertical_framed_glass'
    }
  )
  event.shaped(
    Item.of('create:schematicannon'),
    [
      'ABA',
      'CBC',
      'CDC'
    ], {
      D: 'minecraft:stone',
      B: 'createbigcannons:wrought_iron_cannon_chamber',
      C: 'gtceu:treated_wood_plate',
      A: 'coregregation:andesite_alloy_rod'
    }
  )
  event.shaped(
    Item.of('create:schematic_table'),
    [
      'AAA',
      'BCB',
      'DCD'
    ], {
      C: 'minecraft:stone',
      D: 'minecraft:stone_slab',
      A: 'gtceu:treated_wood_plate',
      B: 'coregregation:andesite_alloy_bolt'
    }
  )
  event.shaped(
    Item.of('create:nixie_tube'),
    [
      '   ',
      'ABA',
      '   '
    ], {
      B: 'gtceu:red_alloy_single_wire',
      A: 'gtceu:vacuum_tube'
    }
  )
  event.shaped(
    Item.of('create:placard'),
    [
      'ABA',
      'CDC',
      'EBF'
    ], {
      B: 'gtceu:bronze_rod',
      A: 'gtceu:iron_bolt',
      C: 'gtceu:iron_plate',
      D: 'minecraft:item_frame',
      E: '#forge:tools/hammers',
      F: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createbigcannons:wrought_iron_drop_mortar_end'),
    [
      'ABA',
      'CDE',
      '   '
    ], {
      E: '#forge:tools/screwdrivers',
      B: 'createbigcannons:wrought_iron_cannon_end',
      C: '#forge:tools/hammers',
      A: 'gtceu:wrought_iron_screw',
      D: 'coregregation:andesite_alloy_rod'
    }
  )
  event.shaped(
    Item.of('create:brass_ladder', 4),
    [
      'ABA',
      'ACA',
      'ADA'
    ], {
      A: 'gtceu:brass_rod',
      C: 'gtceu:brass_bolt',
      D: '#forge:tools/hammers',
      B: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('create:andesite_ladder', 4),
    [
      'ABA',
      'ACA',
      'ADA'
    ], {
      D: '#forge:tools/hammers',
      B: '#forge:tools/files',
      C: 'coregregation:andesite_alloy_bolt',
      A: 'coregregation:andesite_alloy_rod'
    }
  )
  event.shaped(
    Item.of('create:copper_ladder', 4),
    [
      'ABA',
      'ACA',
      'ADA'
    ], {
      A: 'gtceu:copper_rod',
      C: 'gtceu:copper_bolt',
      D: '#forge:tools/hammers',
      B: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('create:brass_bars', 8),
    [
      ' A ',
      'BBB',
      'BBB'
    ], {
      B: 'gtceu:brass_rod',
      A: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('create:copper_bars', 8),
    [
      ' A ',
      'BBB',
      'BBB'
    ], {
      B: 'gtceu:copper_rod',
      A: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('create:andesite_scaffolding', 3),
    [
      'ABA',
      'ACA',
      'ADA'
    ], {
      D: '#forge:tools/hammers',
      B: 'coregregation:andesite_alloy_plate',
      C: 'coregregation:andesite_alloy_bolt',
      A: 'coregregation:andesite_alloy_rod'
    }
  )
  event.shaped(
    Item.of('create:brass_scaffolding', 3),
    [
      'ABA',
      'ACA',
      'ADA'
    ], {
      A: 'gtceu:brass_rod',
      C: 'gtceu:brass_bolt',
      D: '#forge:tools/hammers',
      B: 'gtceu:brass_plate'
    }
  )
  event.shaped(
    Item.of('create:copper_scaffolding', 3),
    [
      'ABA',
      'ACA',
      'ADA'
    ], {
      B: 'gtceu:copper_plate',
      A: 'gtceu:copper_rod',
      C: 'gtceu:copper_bolt',
      D: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('create:andesite_door'),
    [
      'DBC',
      'DAE',
      'DDF'
    ], {
      E: '#forge:tools/screwdrivers',
      F: 'gtceu:iron_ring',
      B: 'create:framed_glass_pane',
      A: 'create:andesite_casing',
      D: 'coregregation:andesite_alloy_plate',
      C: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('create:copper_door'),
    [
      'ABC',
      'AAD',
      'AAE'
    ], {
      A: 'gtceu:copper_plate',
      D: '#forge:tools/screwdrivers',
      E: 'gtceu:iron_bolt',
      B: 'create:framed_glass_pane',
      C: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('create:brass_door'),
    [
      'ABC',
      'ADE',
      'AAF'
    ], {
      C: '#forge:tools/screwdrivers',
      B: 'create:framed_glass_pane',
      D: 'create:brass_casing',
      F: '#forge:tools/hammers',
      A: 'gtceu:brass_plate',
      E: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('create:train_door'),
    [
      'ABC',
      'ADE',
      'AAF'
    ], {
      C: '#forge:tools/screwdrivers',
      B: 'create:framed_glass_pane',
      F: '#forge:tools/hammers',
      D: 'create:railway_casing',
      E: 'gtceu:iron_screw',
      A: 'gtceu:obsidian_plate'
    }
  )
  event.shaped(
    Item.of('createbigcannons:yaw_controller'),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      B: '#forge:tools/screwdrivers',
      D: 'create:andesite_casing',
      E: '#forge:tools/files',
      A: 'gtceu:steel_screw',
      C: 'coregregation:andesite_alloy_rod'
    }
  )
  event.shaped(
    Item.of('create:train_trapdoor'),
    [
      'ABC',
      'DED',
      'CDA'
    ], {
      E: '#forge:tools/screwdrivers',
      A: 'gtceu:iron_bolt',
      C: 'gtceu:iron_rod',
      D: 'gtceu:iron_plate',
      B: 'create:railway_casing'
    }
  )
  event.shaped(
    Item.of('create:train_trapdoor', 2),
    [
      'ABC',
      'DED',
      'CDA'
    ], {
      E: '#forge:tools/screwdrivers',
      C: 'gtceu:iron_rod',
      D: 'gtceu:iron_plate',
      A: 'gtceu:steel_bolt',
      B: 'create:railway_casing'
    }
  )
  event.shapeless(
    Item.of('create:raw_zinc_block'),
    [
      'gtceu:raw_sphalerite_block'
    ]
  )
  event.shapeless(
    Item.of('gtceu:zinc_block'),
    [
      'create:zinc_block'
    ]
  )
  event.shaped(
    Item.of('create:zinc_block'),
    [
      'A  ',
      '   ',
      '   '
    ], {
      A: 'gtceu:zinc_block'
    }
  )
  event.shaped(
    Item.of('crusty_chunks:zinc_block'),
    [
      ' A ',
      '   ',
      '   '
    ], {
      A: 'gtceu:zinc_block'
    }
  )
  event.shaped(
    Item.of('crusty_chunks:raw_zinc_block'),
    [
      ' A ',
      '   ',
      '   '
    ], {
      A: 'create:raw_zinc_block'
    }
  )
  event.shaped(
    Item.of('create:raw_zinc_block'),
    [
      'A  ',
      '   ',
      '   '
    ], {
      A: 'gtceu:raw_sphalerite_block'
    }
  )
  event.shapeless(
    Item.of('gtceu:raw_sphalerite_block'),
    [
      'crusty_chunks:raw_zinc_block'
    ]
  )
  event.shapeless(
    Item.of('coregregation:industrial_iron_block'),
    [
      'create:industrial_iron_block'
    ]
  )
  event.shapeless(
    Item.of('create:industrial_iron_block'),
    [
      'coregregation:industrial_iron_block'
    ]
  )
  event.shaped(
    Item.of('create:industrial_iron_window'),
    [
      ' A ',
      ' B ',
      ' C '
    ], {
      B: 'minecraft:glass',
      A: 'coregregation:industrial_iron_plate',
      C: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('create:industrial_iron_window_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      A: '#forge:tools/saws',
      B: 'create:industrial_iron_window'
    }
  )
  event.shaped(
    Item.of('coregregation:industrial_iron_nugget', 9),
    [
      'AB ',
      '   ',
      '   '
    ], {
      B: '#forge:tools/saws',
      A: 'coregregation:industrial_iron_ingot'
    }
  )
  event.shaped(
    Item.of('createdeco:industrial_iron_window'),
    [
      ' A ',
      'BCD',
      ' A '
    ], {
      A: 'coregregation:industrial_iron_rod',
      C: 'minecraft:glass',
      B: '#forge:tools/hammers',
      D: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:industrial_iron_window_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      A: '#forge:tools/saws',
      B: 'createdeco:industrial_iron_window'
    }
  )
  event.shaped(
    Item.of('createdeco:industrial_iron_bars', 8),
    [
      ' A ',
      'BBB',
      'BBB'
    ], {
      B: 'coregregation:industrial_iron_rod',
      A: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('createdeco:industrial_iron_mesh_fence', 8),
    [
      'AAA',
      'B C',
      'AAA'
    ], {
      A: 'coregregation:industrial_iron_rod',
      B: '#forge:tools/wire_cutters',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:industrial_iron_bars_overlay', 8),
    [
      'AAA',
      'B C',
      'AAA'
    ], {
      A: 'coregregation:industrial_iron_rod',
      B: '#forge:tools/hammers',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:industrial_iron_catwalk', 8),
    [
      'ABC',
      'BDB',
      'EBE'
    ], {
      C: '#forge:tools/screwdrivers',
      E: 'coregregation:industrial_iron_screw',
      B: 'coregregation:industrial_iron_plate',
      A: '#forge:tools/hammers',
      D: 'createdeco:industrial_iron_facade'
    }
  )
  event.shaped(
    Item.of('createdeco:industrial_iron_catwalk_railing', 8),
    [
      'AAA',
      'BCB',
      'B B'
    ], {
      B: 'coregregation:industrial_iron_rod',
      A: 'coregregation:industrial_iron_plate',
      C: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('createdeco:industrial_iron_support_wedge', 3),
    [
      'AA ',
      'AB ',
      '   '
    ], {
      A: 'coregregation:industrial_iron_plate',
      B: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('createdeco:industrial_iron_facade', 6),
    [
      'AAA',
      'ABA',
      'AAA'
    ], {
      A: 'coregregation:industrial_iron_rod',
      B: '#forge:tools/wire_cutters'
    }
  )
  event.shaped(
    Item.of('createdeco:industrial_iron_ladder', 4),
    [
      'ABA',
      'ACA',
      'ADA'
    ], {
      A: 'coregregation:industrial_iron_rod',
      D: '#forge:tools/hammers',
      B: '#forge:tools/files',
      C: 'coregregation:industrial_iron_bolt'
    }
  )
  event.shaped(
    Item.of('createdeco:industrial_iron_hull', 3),
    [
      'ABC',
      'BDB',
      'EBE'
    ], {
      C: '#forge:tools/screwdrivers',
      B: 'coregregation:industrial_iron_plate',
      A: '#forge:tools/hammers',
      D: 'coregregation:industrial_iron_block',
      E: 'coregregation:industrial_iron_bolt'
    }
  )
  event.shaped(
    Item.of('createdeco:industrial_iron_catwalk_stairs', 4),
    [
      '   ',
      'AB ',
      'CA '
    ], {
      C: 'coregregation:industrial_iron_rod',
      B: '#forge:tools/hammers',
      A: 'createdeco:industrial_iron_catwalk'
    }
  )
  event.shaped(
    Item.of('createdeco:industrial_iron_support', 4),
    [
      ' A ',
      'ABA',
      ' A '
    ], {
      A: 'coregregation:industrial_iron_rod',
      B: '#forge:tools/wrenches'
    }
  )
  event.shaped(
    Item.of('createdeco:yellow_industrial_iron_lamp'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'coregregation:industrial_iron_rod',
      E: 'coregregation:industrial_iron_plate',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files',
      D: 'minecraft:lantern'
    }
  )
  event.shaped(
    Item.of('createdeco:industrial_iron_sheet_metal', 4),
    [
      'AA ',
      'AA ',
      'BC '
    ], {
      A: 'coregregation:industrial_iron_plate',
      B: '#forge:tools/hammers',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:industrial_iron_trapdoor'),
    [
      'ABC',
      'BDB',
      'CBA'
    ], {
      D: '#forge:tools/screwdrivers',
      A: 'gtceu:iron_bolt',
      C: 'gtceu:iron_rod',
      B: 'coregregation:industrial_iron_plate'
    }
  )
  event.shaped(
    Item.of('createdeco:industrial_iron_trapdoor', 2),
    [
      'ABC',
      'BDB',
      'CBA'
    ], {
      D: '#forge:tools/screwdrivers',
      C: 'gtceu:iron_rod',
      B: 'coregregation:industrial_iron_plate',
      A: 'gtceu:steel_bolt'
    }
  )
  event.shaped(
    Item.of('createdeco:red_industrial_iron_lamp'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'coregregation:industrial_iron_rod',
      D: 'minecraft:redstone_torch',
      E: 'coregregation:industrial_iron_plate',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:blue_industrial_iron_lamp'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'coregregation:industrial_iron_rod',
      E: 'coregregation:industrial_iron_plate',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files',
      D: 'minecraft:soul_torch'
    }
  )
  event.shaped(
    Item.of('createdeco:green_industrial_iron_lamp'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'coregregation:industrial_iron_rod',
      E: 'coregregation:industrial_iron_plate',
      A: '#forge:tools/hammers',
      D: 'architects_palette:nether_brass_torch',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('create:oak_window'),
    [
      ' A ',
      ' B ',
      ' C '
    ], {
      C: '#forge:tools/saws',
      B: 'minecraft:glass',
      A: 'minecraft:oak_planks'
    }
  )
  event.shaped(
    Item.of('create:spruce_window'),
    [
      ' A ',
      ' B ',
      ' C '
    ], {
      C: '#forge:tools/saws',
      B: 'minecraft:glass',
      A: 'minecraft:spruce_planks'
    }
  )
  event.shaped(
    Item.of('create:birch_window'),
    [
      ' A ',
      ' B ',
      ' C '
    ], {
      C: '#forge:tools/saws',
      B: 'minecraft:glass',
      A: 'minecraft:birch_planks'
    }
  )
  event.shaped(
    Item.of('create:jungle_window'),
    [
      ' A ',
      ' B ',
      ' C '
    ], {
      C: '#forge:tools/saws',
      B: 'minecraft:glass',
      A: 'minecraft:jungle_planks'
    }
  )
  event.shaped(
    Item.of('create:acacia_window'),
    [
      ' A ',
      ' B ',
      ' C '
    ], {
      C: '#forge:tools/saws',
      B: 'minecraft:glass',
      A: 'minecraft:acacia_planks'
    }
  )
  event.shaped(
    Item.of('create:dark_oak_window'),
    [
      ' A ',
      ' B ',
      ' C '
    ], {
      C: '#forge:tools/saws',
      B: 'minecraft:glass',
      A: 'minecraft:dark_oak_planks'
    }
  )
  event.shaped(
    Item.of('create:mangrove_window'),
    [
      ' A ',
      ' B ',
      ' C '
    ], {
      C: '#forge:tools/saws',
      B: 'minecraft:glass',
      A: 'minecraft:mangrove_planks'
    }
  )
  event.shaped(
    Item.of('create:crimson_window'),
    [
      ' A ',
      ' B ',
      ' C '
    ], {
      C: '#forge:tools/saws',
      B: 'minecraft:glass',
      A: 'minecraft:crimson_planks'
    }
  )
  event.shaped(
    Item.of('create:warped_window'),
    [
      ' A ',
      ' B ',
      ' C '
    ], {
      C: '#forge:tools/saws',
      B: 'minecraft:glass',
      A: 'minecraft:warped_planks'
    }
  )
  event.shaped(
    Item.of('create:cherry_window'),
    [
      ' A ',
      ' B ',
      ' C '
    ], {
      C: '#forge:tools/saws',
      B: 'minecraft:glass',
      A: 'minecraft:cherry_planks'
    }
  )
  event.shaped(
    Item.of('create:bamboo_window'),
    [
      ' A ',
      ' B ',
      ' C '
    ], {
      C: '#forge:tools/saws',
      B: 'minecraft:glass',
      A: 'minecraft:bamboo_planks'
    }
  )
  event.shaped(
    Item.of('create:oak_window_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      B: 'create:oak_window',
      A: '#forge:tools/saws'
    }
  )
  event.shaped(
    Item.of('create:spruce_window_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      B: 'create:spruce_window',
      A: '#forge:tools/saws'
    }
  )
  event.shaped(
    Item.of('create:birch_window_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      B: 'create:birch_window',
      A: '#forge:tools/saws'
    }
  )
  event.shaped(
    Item.of('create:acacia_window_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      B: 'create:acacia_window',
      A: '#forge:tools/saws'
    }
  )
  event.shaped(
    Item.of('create:jungle_window_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      B: 'create:jungle_window',
      A: '#forge:tools/saws'
    }
  )
  event.shaped(
    Item.of('create:dark_oak_window_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      B: 'create:dark_oak_window',
      A: '#forge:tools/saws'
    }
  )
  event.shaped(
    Item.of('create:mangrove_window_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      B: 'create:mangrove_window',
      A: '#forge:tools/saws'
    }
  )
  event.shaped(
    Item.of('create:crimson_window_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      B: 'create:crimson_window',
      A: '#forge:tools/saws'
    }
  )
  event.shaped(
    Item.of('create:warped_window_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      B: 'create:warped_window',
      A: '#forge:tools/saws'
    }
  )
  event.shaped(
    Item.of('create:cherry_window_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      B: 'create:cherry_window',
      A: '#forge:tools/saws'
    }
  )
  event.shaped(
    Item.of('create:bamboo_window_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      B: 'create:bamboo_window',
      A: '#forge:tools/saws'
    }
  )
  event.shaped(
    Item.of('create:ornate_iron_window'),
    [
      'BAD',
      'ACA',
      ' A '
    ], {
      A: 'gtceu:iron_bolt',
      C: 'minecraft:glass',
      B: '#forge:tools/hammers',
      D: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('create:ornate_iron_window_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      A: '#forge:tools/saws',
      B: 'create:ornate_iron_window'
    }
  )
  event.shaped(
    Item.of('createframed:zinc_window_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      A: '#forge:tools/saws',
      B: 'createframed:zinc_window'
    }
  )
  event.shaped(
    Item.of('createdeco:andesite_window'),
    [
      ' A ',
      'BCD',
      ' A '
    ], {
      C: 'minecraft:glass',
      B: '#forge:tools/hammers',
      D: '#forge:tools/files',
      A: 'coregregation:andesite_alloy_rod'
    }
  )
  event.shaped(
    Item.of('createdeco:andesite_window_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      A: '#forge:tools/saws',
      B: 'createdeco:andesite_window'
    }
  )
  event.shaped(
    Item.of('createdeco:copper_window'),
    [
      ' A ',
      'BCD',
      ' A '
    ], {
      C: 'minecraft:glass',
      A: 'gtceu:copper_rod',
      B: '#forge:tools/hammers',
      D: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:copper_window_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      B: 'createdeco:copper_window',
      A: '#forge:tools/saws'
    }
  )
  event.shaped(
    Item.of('createdeco:iron_window'),
    [
      ' A ',
      'BCD',
      ' A '
    ], {
      C: 'minecraft:glass',
      A: 'gtceu:iron_rod',
      B: '#forge:tools/hammers',
      D: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:iron_window_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      B: 'createdeco:iron_window',
      A: '#forge:tools/saws'
    }
  )
  event.shaped(
    Item.of('createdeco:brass_window'),
    [
      ' A ',
      'BCD',
      ' A '
    ], {
      A: 'gtceu:brass_rod',
      C: 'minecraft:glass',
      B: '#forge:tools/hammers',
      D: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:brass_window_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      A: '#forge:tools/saws',
      B: 'createdeco:brass_window'
    }
  )
  event.shaped(
    Item.of('createdeco:zinc_window'),
    [
      ' A ',
      'BCD',
      ' A '
    ], {
      C: 'minecraft:glass',
      B: '#forge:tools/hammers',
      D: '#forge:tools/files',
      A: 'gtceu:zinc_rod'
    }
  )
  event.shaped(
    Item.of('createdeco:zinc_window_pane', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      A: '#forge:tools/saws',
      B: 'createdeco:zinc_window'
    }
  )
  event.shaped(
    Item.of('createdeco:copper_bars', 8),
    [
      'BBB',
      'BBB',
      ' A '
    ], {
      B: 'gtceu:copper_rod',
      A: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('createdeco:copper_mesh_fence', 8),
    [
      'AAA',
      'B C',
      'AAA'
    ], {
      A: 'gtceu:copper_rod',
      B: '#forge:tools/wire_cutters',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:copper_bars_overlay', 8),
    [
      'AAA',
      'B C',
      'AAA'
    ], {
      A: 'gtceu:copper_rod',
      B: '#forge:tools/hammers',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:copper_catwalk', 8),
    [
      'ABC',
      'BDB',
      'EBE'
    ], {
      C: '#forge:tools/screwdrivers',
      E: 'gtceu:copper_screw',
      B: 'gtceu:copper_plate',
      A: '#forge:tools/hammers',
      D: 'createdeco:copper_facade'
    }
  )
  event.shaped(
    Item.of('createdeco:copper_catwalk_railing', 8),
    [
      'AAA',
      'BCB',
      'B B'
    ], {
      B: 'gtceu:copper_rod',
      A: 'gtceu:copper_plate',
      C: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('createdeco:copper_support_wedge', 3),
    [
      'AA ',
      'AB ',
      '   '
    ], {
      A: 'gtceu:copper_plate',
      B: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('createdeco:copper_facade', 6),
    [
      'AAA',
      'ABA',
      'AAA'
    ], {
      A: 'gtceu:copper_rod',
      B: '#forge:tools/wire_cutters'
    }
  )
  event.shaped(
    Item.of('createdeco:copper_hull', 3),
    [
      'ABC',
      'BDB',
      'EBE'
    ], {
      C: '#forge:tools/screwdrivers',
      B: 'gtceu:copper_plate',
      A: '#forge:tools/hammers',
      D: 'gtceu:copper_block',
      E: 'gtceu:copper_bolt'
    }
  )
  event.shaped(
    Item.of('createdeco:copper_catwalk_stairs', 4),
    [
      '   ',
      'AB ',
      'CA '
    ], {
      C: 'gtceu:copper_rod',
      B: '#forge:tools/hammers',
      A: 'createdeco:copper_catwalk'
    }
  )
  event.shaped(
    Item.of('createdeco:copper_support', 4),
    [
      ' A ',
      'ABA',
      ' A '
    ], {
      A: 'gtceu:copper_rod',
      B: '#forge:tools/wrenches'
    }
  )
  event.shaped(
    Item.of('createdeco:yellow_copper_lamp'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'gtceu:copper_rod',
      E: 'gtceu:copper_plate',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files',
      D: 'minecraft:lantern'
    }
  )
  event.shaped(
    Item.of('createdeco:copper_sheet_metal', 4),
    [
      'AA ',
      'AA ',
      'BC '
    ], {
      A: 'gtceu:copper_plate',
      B: '#forge:tools/hammers',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:copper_trapdoor'),
    [
      'ABC',
      'BDB',
      'CBA'
    ], {
      D: '#forge:tools/screwdrivers',
      A: 'gtceu:iron_bolt',
      C: 'gtceu:iron_rod',
      B: 'gtceu:copper_plate'
    }
  )
  event.shaped(
    Item.of('createdeco:copper_trapdoor', 2),
    [
      'ABC',
      'BDB',
      'CBA'
    ], {
      D: '#forge:tools/screwdrivers',
      C: 'gtceu:iron_rod',
      B: 'gtceu:copper_plate',
      A: 'gtceu:steel_bolt'
    }
  )
  event.shaped(
    Item.of('createdeco:red_copper_lamp'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'gtceu:copper_rod',
      D: 'minecraft:redstone_torch',
      E: 'gtceu:copper_plate',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:blue_copper_lamp'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'gtceu:copper_rod',
      E: 'gtceu:copper_plate',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files',
      D: 'minecraft:soul_torch'
    }
  )
  event.shaped(
    Item.of('createdeco:green_copper_lamp'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'gtceu:copper_rod',
      E: 'gtceu:copper_plate',
      A: '#forge:tools/hammers',
      D: 'architects_palette:nether_brass_torch',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:iron_mesh_fence', 8),
    [
      'AAA',
      'B C',
      'AAA'
    ], {
      A: 'gtceu:iron_rod',
      B: '#forge:tools/wire_cutters',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:iron_bars_overlay', 8),
    [
      'AAA',
      'B C',
      'AAA'
    ], {
      A: 'gtceu:iron_rod',
      B: '#forge:tools/hammers',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:iron_catwalk', 8),
    [
      'ABC',
      'BDB',
      'EBE'
    ], {
      C: '#forge:tools/screwdrivers',
      E: 'gtceu:iron_screw',
      B: 'gtceu:iron_plate',
      A: '#forge:tools/hammers',
      D: 'createdeco:iron_facade'
    }
  )
  event.shaped(
    Item.of('createdeco:iron_catwalk_railing', 8),
    [
      'AAA',
      'BCB',
      'B B'
    ], {
      B: 'gtceu:iron_rod',
      A: 'gtceu:iron_plate',
      C: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('createdeco:iron_support_wedge', 3),
    [
      'AA ',
      'AB ',
      '   '
    ], {
      A: 'gtceu:iron_plate',
      B: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('createdeco:iron_facade', 6),
    [
      'AAA',
      'ABA',
      'AAA'
    ], {
      A: 'gtceu:iron_rod',
      B: '#forge:tools/wire_cutters'
    }
  )
  event.shaped(
    Item.of('createdeco:iron_ladder', 4),
    [
      'ABA',
      'ACA',
      'ADA'
    ], {
      A: 'gtceu:iron_rod',
      D: '#forge:tools/hammers',
      B: '#forge:tools/files',
      C: 'gtceu:iron_bolt'
    }
  )
  event.shaped(
    Item.of('createdeco:iron_hull', 3),
    [
      'ABC',
      'BDB',
      'EBE'
    ], {
      C: '#forge:tools/screwdrivers',
      B: 'gtceu:iron_plate',
      A: '#forge:tools/hammers',
      D: 'gtceu:iron_block',
      E: 'gtceu:iron_bolt'
    }
  )
  event.shaped(
    Item.of('createdeco:iron_catwalk_stairs', 4),
    [
      '   ',
      'AB ',
      'CA '
    ], {
      C: 'gtceu:iron_rod',
      B: '#forge:tools/hammers',
      A: 'createdeco:iron_catwalk'
    }
  )
  event.shaped(
    Item.of('createdeco:iron_support', 4),
    [
      ' A ',
      'ABA',
      ' A '
    ], {
      A: 'gtceu:iron_rod',
      B: '#forge:tools/wrenches'
    }
  )
  event.shaped(
    Item.of('createdeco:yellow_iron_lamp'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'gtceu:iron_rod',
      E: 'gtceu:iron_plate',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files',
      D: 'minecraft:lantern'
    }
  )
  event.shaped(
    Item.of('createdeco:iron_sheet_metal', 4),
    [
      'AA ',
      'AA ',
      'BC '
    ], {
      A: 'gtceu:iron_plate',
      B: '#forge:tools/hammers',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:red_iron_lamp'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'gtceu:iron_rod',
      D: 'minecraft:redstone_torch',
      E: 'gtceu:iron_plate',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:blue_iron_lamp'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'gtceu:iron_rod',
      E: 'gtceu:iron_plate',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files',
      D: 'minecraft:soul_torch'
    }
  )
  event.shaped(
    Item.of('createdeco:green_iron_lamp'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'gtceu:iron_rod',
      E: 'gtceu:iron_plate',
      A: '#forge:tools/hammers',
      D: 'architects_palette:nether_brass_torch',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:zinc_bars', 8),
    [
      'BBB',
      'BBB',
      ' A '
    ], {
      B: 'gtceu:zinc_rod',
      A: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('createdeco:zinc_mesh_fence', 8),
    [
      'AAA',
      'B C',
      'AAA'
    ], {
      A: 'gtceu:zinc_rod',
      B: '#forge:tools/wire_cutters',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:zinc_bars_overlay', 8),
    [
      'AAA',
      'B C',
      'AAA'
    ], {
      A: 'gtceu:zinc_rod',
      B: '#forge:tools/hammers',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:zinc_catwalk', 8),
    [
      'ABC',
      'BDB',
      'EBE'
    ], {
      C: '#forge:tools/screwdrivers',
      E: 'gtceu:zinc_screw',
      B: 'gtceu:zinc_plate',
      A: '#forge:tools/hammers',
      D: 'createdeco:zinc_facade'
    }
  )
  event.shaped(
    Item.of('createdeco:zinc_catwalk_railing', 8),
    [
      'AAA',
      'BCB',
      'B B'
    ], {
      B: 'gtceu:zinc_rod',
      A: 'gtceu:zinc_plate',
      C: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('createdeco:zinc_support_wedge', 3),
    [
      'AA ',
      'AB ',
      '   '
    ], {
      A: 'gtceu:zinc_plate',
      B: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('createdeco:zinc_facade', 6),
    [
      'AAA',
      'ABA',
      'AAA'
    ], {
      A: 'gtceu:zinc_rod',
      B: '#forge:tools/wire_cutters'
    }
  )
  event.shaped(
    Item.of('createdeco:zinc_ladder', 4),
    [
      'ABA',
      'ACA',
      'ADA'
    ], {
      A: 'gtceu:zinc_rod',
      D: '#forge:tools/hammers',
      B: '#forge:tools/files',
      C: 'gtceu:zinc_bolt'
    }
  )
  event.shaped(
    Item.of('createdeco:zinc_hull', 3),
    [
      'ABC',
      'BDB',
      'EBE'
    ], {
      C: '#forge:tools/screwdrivers',
      B: 'gtceu:zinc_plate',
      A: '#forge:tools/hammers',
      D: 'gtceu:zinc_block',
      E: 'gtceu:zinc_bolt'
    }
  )
  event.shaped(
    Item.of('createdeco:zinc_catwalk_stairs', 4),
    [
      '   ',
      'AB ',
      'CA '
    ], {
      C: 'gtceu:zinc_rod',
      B: '#forge:tools/hammers',
      A: 'createdeco:zinc_catwalk'
    }
  )
  event.shaped(
    Item.of('createdeco:zinc_support', 4),
    [
      ' A ',
      'ABA',
      ' A '
    ], {
      A: 'gtceu:zinc_rod',
      B: '#forge:tools/wrenches'
    }
  )
  event.shaped(
    Item.of('createdeco:yellow_zinc_lamp'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'gtceu:zinc_rod',
      E: 'gtceu:zinc_plate',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files',
      D: 'minecraft:lantern'
    }
  )
  event.shaped(
    Item.of('createdeco:zinc_sheet_metal', 4),
    [
      'AA ',
      'AA ',
      'BC '
    ], {
      A: 'gtceu:zinc_plate',
      B: '#forge:tools/hammers',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:zinc_trapdoor', 2),
    [
      'ABC',
      'BDB',
      'CBA'
    ], {
      D: '#forge:tools/screwdrivers',
      C: 'gtceu:zinc_rod',
      B: 'gtceu:zinc_plate',
      A: 'gtceu:steel_bolt'
    }
  )
  event.shaped(
    Item.of('createdeco:red_zinc_lamp'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'gtceu:zinc_rod',
      D: 'minecraft:redstone_torch',
      E: 'gtceu:zinc_plate',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:blue_zinc_lamp'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'gtceu:zinc_rod',
      E: 'gtceu:zinc_plate',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files',
      D: 'minecraft:soul_torch'
    }
  )
  event.shaped(
    Item.of('createdeco:green_zinc_lamp'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'gtceu:zinc_rod',
      E: 'gtceu:zinc_plate',
      A: '#forge:tools/hammers',
      D: 'architects_palette:nether_brass_torch',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:brass_bars', 8),
    [
      'BBB',
      'BBB',
      ' A '
    ], {
      B: 'gtceu:brass_rod',
      A: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('createdeco:brass_mesh_fence', 8),
    [
      'AAA',
      'B C',
      'AAA'
    ], {
      A: 'gtceu:brass_rod',
      B: '#forge:tools/wire_cutters',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:brass_bars_overlay', 8),
    [
      'AAA',
      'B C',
      'AAA'
    ], {
      A: 'gtceu:brass_rod',
      B: '#forge:tools/hammers',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:brass_catwalk', 8),
    [
      'ABC',
      'BDB',
      'EBE'
    ], {
      C: '#forge:tools/screwdrivers',
      E: 'gtceu:brass_screw',
      B: 'gtceu:brass_plate',
      A: '#forge:tools/hammers',
      D: 'createdeco:brass_facade'
    }
  )
  event.shaped(
    Item.of('createdeco:brass_catwalk_railing', 8),
    [
      'AAA',
      'BCB',
      'B B'
    ], {
      B: 'gtceu:brass_rod',
      A: 'gtceu:brass_plate',
      C: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('createdeco:brass_support_wedge', 3),
    [
      'AA ',
      'AB ',
      '   '
    ], {
      A: 'gtceu:brass_plate',
      B: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('createdeco:brass_facade', 6),
    [
      'AAA',
      'ABA',
      'AAA'
    ], {
      A: 'gtceu:brass_rod',
      B: '#forge:tools/wire_cutters'
    }
  )
  event.shaped(
    Item.of('createdeco:brass_hull', 3),
    [
      'ABC',
      'BDB',
      'EBE'
    ], {
      C: '#forge:tools/screwdrivers',
      B: 'gtceu:brass_plate',
      A: '#forge:tools/hammers',
      D: 'gtceu:brass_block',
      E: 'gtceu:brass_bolt'
    }
  )
  event.shaped(
    Item.of('createdeco:brass_catwalk_stairs', 4),
    [
      '   ',
      'AB ',
      'CA '
    ], {
      C: 'gtceu:brass_rod',
      B: '#forge:tools/hammers',
      A: 'createdeco:brass_catwalk'
    }
  )
  event.shaped(
    Item.of('createdeco:brass_support', 4),
    [
      ' A ',
      'ABA',
      ' A '
    ], {
      A: 'gtceu:brass_rod',
      B: '#forge:tools/wrenches'
    }
  )
  event.shaped(
    Item.of('createdeco:yellow_brass_lamp'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'gtceu:brass_rod',
      E: 'gtceu:brass_plate',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files',
      D: 'minecraft:lantern'
    }
  )
  event.shaped(
    Item.of('createdeco:brass_sheet_metal', 4),
    [
      'AA ',
      'AA ',
      'BC '
    ], {
      A: 'gtceu:brass_plate',
      B: '#forge:tools/hammers',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:brass_trapdoor'),
    [
      'ABC',
      'BDB',
      'CBA'
    ], {
      D: '#forge:tools/screwdrivers',
      A: 'gtceu:brass_bolt',
      C: 'gtceu:brass_rod',
      B: 'gtceu:brass_plate'
    }
  )
  event.shaped(
    Item.of('createdeco:brass_trapdoor', 2),
    [
      'ABC',
      'BDB',
      'CBA'
    ], {
      D: '#forge:tools/screwdrivers',
      C: 'gtceu:brass_rod',
      B: 'gtceu:brass_plate',
      A: 'gtceu:steel_bolt'
    }
  )
  event.shapeless(
    Item.of('gtceu:brass_block'),
    [
      'create:brass_block'
    ]
  )
  event.shapeless(
    Item.of('create:brass_block'),
    [
      'gtceu:brass_block'
    ]
  )
  event.shaped(
    Item.of('createdeco:red_brass_lamp'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'gtceu:brass_rod',
      D: 'minecraft:redstone_torch',
      E: 'gtceu:brass_plate',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:blue_brass_lamp'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'gtceu:brass_rod',
      E: 'gtceu:brass_plate',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files',
      D: 'minecraft:soul_torch'
    }
  )
  event.shaped(
    Item.of('createdeco:green_brass_lamp'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'gtceu:brass_rod',
      E: 'gtceu:brass_plate',
      A: '#forge:tools/hammers',
      D: 'architects_palette:nether_brass_torch',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:andesite_bars', 8),
    [
      'BBB',
      'BBB',
      ' A '
    ], {
      B: 'coregregation:andesite_alloy_rod',
      A: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('createdeco:andesite_mesh_fence', 8),
    [
      'AAA',
      'B C',
      'AAA'
    ], {
      A: 'coregregation:andesite_alloy_rod',
      B: '#forge:tools/wire_cutters',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:andesite_bars_overlay', 8),
    [
      'AAA',
      'B C',
      'AAA'
    ], {
      A: 'coregregation:andesite_alloy_rod',
      B: '#forge:tools/hammers',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:andesite_catwalk', 8),
    [
      'ABC',
      'BDB',
      'EBE'
    ], {
      C: '#forge:tools/screwdrivers',
      E: 'coregregation:andesite_alloy_screw',
      B: 'coregregation:andesite_alloy_plate',
      A: '#forge:tools/hammers',
      D: 'createdeco:andesite_facade'
    }
  )
  event.shaped(
    Item.of('createdeco:andesite_catwalk_railing', 8),
    [
      'AAA',
      'BCB',
      'B B'
    ], {
      B: 'coregregation:andesite_alloy_rod',
      A: 'coregregation:andesite_alloy_plate',
      C: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('createdeco:andesite_support_wedge', 3),
    [
      'AA ',
      'AB ',
      '   '
    ], {
      A: 'coregregation:andesite_alloy_plate',
      B: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('createdeco:andesite_facade', 6),
    [
      'AAA',
      'ABA',
      'AAA'
    ], {
      A: 'coregregation:andesite_alloy_rod',
      B: '#forge:tools/wire_cutters'
    }
  )
  event.shaped(
    Item.of('createdeco:andesite_hull', 3),
    [
      'ABC',
      'BDB',
      'EBE'
    ], {
      C: '#forge:tools/screwdrivers',
      B: 'coregregation:andesite_alloy_plate',
      A: '#forge:tools/hammers',
      D: 'coregregation:andesite_alloy_block',
      E: 'coregregation:andesite_alloy_bolt'
    }
  )
  event.shaped(
    Item.of('createdeco:andesite_catwalk_stairs', 4),
    [
      '   ',
      'AB ',
      'CA '
    ], {
      C: 'coregregation:andesite_alloy_rod',
      B: '#forge:tools/hammers',
      A: 'createdeco:andesite_catwalk'
    }
  )
  event.shaped(
    Item.of('createdeco:andesite_support', 4),
    [
      ' A ',
      'ABA',
      ' A '
    ], {
      A: 'coregregation:andesite_alloy_rod',
      B: '#forge:tools/wrenches'
    }
  )
  event.shaped(
    Item.of('createdeco:yellow_andesite_lamp'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'coregregation:andesite_alloy_rod',
      E: 'coregregation:andesite_alloy_plate',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files',
      D: 'minecraft:lantern'
    }
  )
  event.shaped(
    Item.of('createdeco:andesite_sheet_metal', 4),
    [
      'AA ',
      'AA ',
      'BC '
    ], {
      A: 'coregregation:andesite_alloy_plate',
      B: '#forge:tools/hammers',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:andesite_trapdoor'),
    [
      'ABC',
      'BDB',
      'CBA'
    ], {
      D: '#forge:tools/screwdrivers',
      A: 'coregregation:andesite_alloy_bolt',
      C: 'coregregation:andesite_alloy_rod',
      B: 'coregregation:andesite_alloy_plate'
    }
  )
  event.shaped(
    Item.of('createdeco:andesite_trapdoor', 2),
    [
      'ABC',
      'BDB',
      'CBA'
    ], {
      D: '#forge:tools/screwdrivers',
      C: 'coregregation:andesite_alloy_rod',
      B: 'coregregation:andesite_alloy_plate',
      A: 'gtceu:steel_bolt'
    }
  )
  event.shapeless(
    Item.of('coregregation:andesite_alloy_block'),
    [
      'create:andesite_alloy_block'
    ]
  )
  event.shapeless(
    Item.of('create:andesite_alloy_block'),
    [
      'coregregation:andesite_alloy_block'
    ]
  )
  event.shaped(
    Item.of('createdeco:red_andesite_lamp'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'coregregation:andesite_alloy_rod',
      D: 'minecraft:redstone_torch',
      E: 'coregregation:andesite_alloy_plate',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:blue_andesite_lamp'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'coregregation:andesite_alloy_rod',
      E: 'coregregation:andesite_alloy_plate',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files',
      D: 'minecraft:soul_torch'
    }
  )
  event.shaped(
    Item.of('createdeco:green_andesite_lamp'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'coregregation:andesite_alloy_rod',
      E: 'coregregation:andesite_alloy_plate',
      A: '#forge:tools/hammers',
      D: 'architects_palette:nether_brass_torch',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('createdeco:andesite_door'),
    [
      'ABC',
      'ADE',
      'AAF'
    ], {
      D: 'gtceu:iron_ring',
      B: 'createdeco:andesite_bars',
      F: '#forge:tools/hammers',
      C: '#forge:tools/files',
      A: 'coregregation:andesite_alloy_plate',
      E: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('createdeco:brass_door'),
    [
      'ABC',
      'ADE',
      'AAF'
    ], {
      C: '#forge:tools/screwdrivers',
      D: 'gtceu:iron_ring',
      F: '#forge:tools/hammers',
      A: 'gtceu:brass_plate',
      E: 'gtceu:iron_screw',
      B: 'createdeco:brass_bars'
    }
  )
  event.shaped(
    Item.of('createdeco:locked_brass_door'),
    [
      'ABC',
      'ADE',
      'AAF'
    ], {
      C: '#forge:tools/screwdrivers',
      D: 'gtceu:steel_ring',
      F: '#forge:tools/hammers',
      E: 'gtceu:steel_screw',
      A: 'gtceu:brass_plate',
      B: 'createdeco:brass_bars'
    }
  )
  event.shaped(
    Item.of('createdeco:locked_andesite_door'),
    [
      'ABC',
      'ADE',
      'AAF'
    ], {
      C: '#forge:tools/screwdrivers',
      B: 'createdeco:andesite_bars',
      D: 'gtceu:steel_ring',
      F: '#forge:tools/hammers',
      E: 'gtceu:steel_screw',
      A: 'coregregation:andesite_alloy_plate'
    }
  )
  event.shaped(
    Item.of('createdeco:copper_door'),
    [
      'ABC',
      'ADE',
      'AAF'
    ], {
      A: 'gtceu:copper_plate',
      C: '#forge:tools/screwdrivers',
      D: 'gtceu:iron_ring',
      F: '#forge:tools/hammers',
      B: 'createdeco:copper_bars',
      E: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('createdeco:locked_copper_door'),
    [
      'ABC',
      'ADE',
      'AAF'
    ], {
      A: 'gtceu:copper_plate',
      C: '#forge:tools/screwdrivers',
      D: 'gtceu:steel_ring',
      F: '#forge:tools/hammers',
      B: 'createdeco:copper_bars',
      E: 'gtceu:steel_screw'
    }
  )
  event.shaped(
    Item.of('createdeco:zinc_door'),
    [
      'ABC',
      'ADE',
      'AAF'
    ], {
      C: '#forge:tools/screwdrivers',
      D: 'gtceu:iron_ring',
      B: 'createdeco:zinc_bars',
      A: 'gtceu:zinc_plate',
      F: '#forge:tools/hammers',
      E: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('createdeco:locked_zinc_door'),
    [
      'ABC',
      'ADE',
      'AAF'
    ], {
      C: '#forge:tools/screwdrivers',
      D: 'gtceu:steel_ring',
      B: 'createdeco:zinc_bars',
      A: 'gtceu:zinc_plate',
      F: '#forge:tools/hammers',
      E: 'gtceu:steel_screw'
    }
  )
  event.shaped(
    Item.of('minecraft:iron_trapdoor'),
    [
      'ABC',
      'BDB',
      'CBA'
    ], {
      D: '#forge:tools/screwdrivers',
      A: 'gtceu:iron_bolt',
      B: 'gtceu:iron_plate',
      C: 'gtceu:iron_rod'
    }
  )
  event.shaped(
    Item.of('minecraft:iron_trapdoor', 2),
    [
      'ABC',
      'BDB',
      'CBA'
    ], {
      D: '#forge:tools/screwdrivers',
      B: 'gtceu:iron_plate',
      C: 'gtceu:iron_rod',
      A: 'gtceu:steel_bolt'
    }
  )
  event.shaped(
    Item.of('createdeco:industrial_iron_door'),
    [
      'ABC',
      'ADE',
      'AAF'
    ], {
      C: '#forge:tools/screwdrivers',
      D: 'gtceu:iron_ring',
      A: 'coregregation:industrial_iron_plate',
      F: '#forge:tools/hammers',
      B: 'createdeco:industrial_iron_bars',
      E: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('createdeco:locked_industrial_iron_door'),
    [
      'ABC',
      'ADE',
      'AAF'
    ], {
      C: '#forge:tools/screwdrivers',
      D: 'gtceu:steel_ring',
      A: 'coregregation:industrial_iron_plate',
      F: '#forge:tools/hammers',
      B: 'createdeco:industrial_iron_bars',
      E: 'gtceu:steel_screw'
    }
  )
  event.shaped(
    Item.of('createaddition:electrum_block'),
    [
      'A  ',
      '   ',
      '   '
    ], {
      A: 'gtceu:electrum_block'
    }
  )
  event.shapeless(
    Item.of('gtceu:electrum_block'),
    [
      'createaddition:electrum_block'
    ]
  )
  event.shaped(
    Item.of('thirst:sand_filter'),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      C: 'gtceu:copper_normal_fluid_pipe',
      E: 'minecraft:sand',
      D: 'create:fluid_tank',
      B: 'create:nozzle',
      A: 'gtceu:copper_screw'
    }
  )
  event.shaped(
    Item.of('thirstcanteen:leather_canteen'),
    [
      'ARA',
      'BCB',
      'BBB'
    ], {
      B: 'minecraft:leather',
      A: 'minecraft:string',
      C: 'minecraft:glass_bottle',
      R: 'gtceu:wrought_iron_ring'
    }
  )
  event.shaped(
    Item.of('thirstcanteen:military_bottle'),
    [
      'ABA',
      'CDC',
      'ABA'
    ], {
      B: 'gtceu:double_steel_plate',
      A: 'gtceu:steel_bolt',
      D: 'minecraft:glass_bottle',
      C: 'gtceu:steel_plate'
    }
  )
  event.shaped(
    Item.of('crusty_chunks:brass_block'),
    [
      '   ',
      ' A ',
      '   '
    ], {
      A: 'gtceu:brass_block'
    }
  )
  event.shaped(
    Item.of('gtceu:brass_block'),
    [
      '   ',
      '  A',
      '   '
    ], {
      A: 'crusty_chunks:brass_block'
    }
  )
  event.shaped(
    Item.of('create:peculiar_bell'),
    [
      'ABA',
      'CDC',
      'CEC'
    ], {
      A: 'gtceu:brass_rod',
      C: 'gtceu:treated_wood_plate',
      B: 'gtceu:brass_block',
      E: '#forge:tools/hammers',
      D: 'gtceu:double_brass_plate'
    }
  )
  event.shapeless(
    Item.of('architects_palette:charcoal_block'),
    [
      'gtceu:charcoal_block'
    ]
  )
  event.shapeless(
    Item.of('gtceu:charcoal_block'),
    [
      'architects_palette:charcoal_block'
    ]
  )
  event.shaped(
    Item.of('architects_palette:hadaline_lamp'),
    [
      'AAA',
      'ABA',
      'ACA'
    ], {
      B: 'architects_palette:hadaline',
      A: 'minecraft:glass_pane',
      C: 'gtceu:small_blaze_dust'
    }
  )
  event.shaped(
    Item.of('architects_palette:abyssaline_lamp'),
    [
      'AAA',
      'ABA',
      'ACA'
    ], {
      B: 'architects_palette:abyssaline',
      A: 'minecraft:glass_pane',
      C: 'gtceu:small_blaze_dust'
    }
  )
  event.shaped(
    Item.of('architects_palette:salmon_log', 8),
    [
      'AAA',
      'ABA',
      'AAA'
    ], {
      A: 'minecraft:salmon',
      B: 'minecraft:bone'
    }
  )
  event.shaped(
    Item.of('architects_palette:cod_log', 8),
    [
      'AAA',
      'ABA',
      'AAA'
    ], {
      A: 'minecraft:cod',
      B: 'minecraft:bone'
    }
  )
  event.shaped(
    Item.of('architects_palette:plating_block', 32),
    [
      'ABA',
      'BCB',
      'ABA'
    ], {
      A: 'gtceu:iron_bolt',
      B: 'gtceu:iron_plate',
      C: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('architects_palette:pipe', 8),
    [
      'A A',
      'ABA',
      'A A'
    ], {
      A: 'gtceu:iron_plate',
      B: '#forge:tools/hammers'
    }
  )
  event.shapeless(
    Item.of('architects_palette:flint_block'),
    [
      'gtceu:flint_block'
    ]
  )
  event.shapeless(
    Item.of('gtceu:flint_block'),
    [
      'architects_palette:flint_block'
    ]
  )
  event.shaped(
    Item.of('architects_palette:sunmetal_bars', 8),
    [
      ' A ',
      'BBB',
      'BBB'
    ], {
      A: '#forge:tools/hammers',
      B: 'architects_palette:sunmetal_brick'
    }
  )
  event.shaped(
    Item.of('architects_palette:wither_lamp'),
    [
      'AAA',
      'ABA',
      'ACA'
    ], {
      B: 'minecraft:glowstone_dust',
      C: 'tconstruct:necrotic_bone',
      A: 'minecraft:glass_pane'
    }
  )
  event.shaped(
    Item.of('architects_palette:entwine_bars', 8),
    [
      ' A ',
      'BBB',
      'BBB'
    ], {
      B: 'architects_palette:entwine_rod',
      A: '#forge:tools/hammers'
    }
  )
  event.shapeless(
    Item.of('architects_palette:ender_pearl_block'),
    [
      'gtceu:ender_pearl_block'
    ]
  )
  event.shapeless(
    Item.of('gtceu:ender_pearl_block'),
    [
      'architects_palette:ender_pearl_block'
    ]
  )
  event.shaped(
    Item.of('architects_palette:dripstone_lamp'),
    [
      'AAA',
      'ABA',
      'ACA'
    ], {
      B: 'minecraft:amethyst_shard',
      A: 'minecraft:glass_pane',
      C: 'minecraft:dripstone_block'
    }
  )
  event.shaped(
    Item.of('architects_palette:calcite_lamp'),
    [
      'AAA',
      'ABA',
      'ACA'
    ], {
      A: 'minecraft:glass_pane',
      B: 'minecraft:glow_ink_sac',
      C: 'minecraft:calcite'
    }
  )
  event.shaped(
    Item.of('architects_palette:tuff_lamp'),
    [
      'AAA',
      'ABA',
      'ACA'
    ], {
      B: 'minecraft:glow_lichen',
      A: 'minecraft:glass_pane',
      C: 'minecraft:tuff'
    }
  )
  event.shaped(
    Item.of('architects_palette:nether_brass_chain', 2),
    [
      ' A ',
      'BAC',
      ' A '
    ], {
      A: 'architects_palette:nether_brass_ingot',
      C: '#forge:tools/files',
      B: '#forge:tools/wrenches'
    }
  )
  event.shaped(
    Item.of('architects_palette:nether_brass_lantern'),
    [
      'ABC',
      'BDB',
      ' B '
    ], {
      B: 'architects_palette:nether_brass_ingot',
      A: '#forge:tools/hammers',
      D: 'architects_palette:nether_brass_torch',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('architects_palette:ancient_plating_fence', 6),
    [
      'ABA',
      'ABA',
      'ABA'
    ], {
      B: 'architects_palette:nether_brass_nugget',
      A: 'architects_palette:ancient_plating'
    }
  )
  event.shapeless(
    Item.of('architects_palette:hazard_sign'),
    [
      'createdeco:decal_warning'
    ]
  )
  event.shapeless(
    Item.of('createdeco:decal_warning'),
    [
      'architects_palette:hazard_sign'
    ]
  )
  event.shaped(
    Item.of('architects_palette:tread_plate', 4),
    [
      'ABC',
      'BDB',
      ' B '
    ], {
      B: 'minecraft:iron_nugget',
      D: 'architects_palette:plating_block',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files'
    }
  )
  event.shapeless(
    Item.of('architects_palette:hazard_block'),
    [
      'gtceu:yellow_stripes_block_b'
    ]
  )
  event.shapeless(
    Item.of('gtceu:yellow_stripes_block_b'),
    [
      'architects_palette:hazard_block'
    ]
  )
  event.shapeless(
    Item.of('architects_palette:sheet_metal_block'),
    [
      'createdeco:iron_sheet_metal'
    ]
  )
  event.shapeless(
    Item.of('createdeco:iron_sheet_metal'),
    [
      'architects_palette:sheet_metal_block'
    ]
  )
  event.shaped(
    Item.of('architects_palette:bread_slab', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      A: '#forge:tools/knives',
      B: 'architects_palette:bread_block'
    }
  )
  event.shaped(
    Item.of('architects_palette:crustless_bread_block'),
    [
      ' A ',
      ' B ',
      '   '
    ], {
      A: '#forge:tools/knives',
      B: 'architects_palette:bread_block'
    }
  )
  event.shaped(
    Item.of('architects_palette:oracle_lamp'),
    [
      'AAA',
      'ABA',
      'ACA'
    ], {
      C: 'architects_palette:oracle_block',
      B: 'minecraft:end_rod',
      A: 'minecraft:glass_pane'
    }
  )
  event.shaped(
    Item.of('architects_palette:framed_oracle_block', 4),
    [
      'ABC',
      'BDB',
      ' B '
    ], {
      D: 'architects_palette:oracle_block',
      B: 'architects_palette:cerebral_plate',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('architects_palette:redstone_cage_lantern'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      B: 'gtceu:iron_rod',
      E: 'gtceu:iron_plate',
      D: 'minecraft:redstone',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('architects_palette:glowstone_cage_lantern'),
    [
      'ABC',
      'BDB',
      ' E '
    ], {
      D: 'minecraft:glowstone_dust',
      B: 'gtceu:iron_rod',
      E: 'gtceu:iron_plate',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('architects_palette:algal_cage_lantern'),
    [
      'ABC',
      'BDB',
      ' B '
    ], {
      D: 'minecraft:glowstone_dust',
      B: 'architects_palette:algal_brick',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('architects_palette:entwine_rod', 4),
    [
      'A  ',
      ' B ',
      '   '
    ], {
      B: 'minecraft:ender_pearl',
      A: '#forge:tools/files'
    }
  )
  event.shapeless(
    Item.of('architects_palette:cerebral_plate', 4),
    [
      'gtceu:iron_plate',
      'gtceu:iron_plate',
      'gtceu:iron_plate',
      'gtceu:iron_plate',
      'minecraft:tuff'
    ]
  )
  event.shaped(
    Item.of('craftingstation:crafting_station_slab', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      A: '#forge:tools/saws',
      B: 'craftingstation:crafting_station'
    }
  )
  event.shaped(
    Item.of('craftingstation:crafting_station_slab'),
    [
      'ABA',
      'CDC',
      '   '
    ], {
      B: '#forge:tools/screwdrivers',
      D: 'minecraft:crafting_table',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('minecraft:bone_meal', 5),
    [
      '   ',
      ' A ',
      ' B '
    ], {
      B: 'gtceu:bronze_mortar',
      A: 'born_in_chaos_v1:fused_bone'
    }
  )
  event.shaped(
    Item.of('minecraft:bone_meal', 8),
    [
      '   ',
      ' A ',
      ' B '
    ], {
      A: 'born_in_chaos_v1:gnawed_bones',
      B: 'gtceu:bronze_mortar'
    }
  )
  event.shaped(
    Item.of('minecraft:bone_meal', 10),
    [
      '   ',
      ' A ',
      ' B '
    ], {
      B: 'gtceu:bronze_mortar',
      A: 'born_in_chaos_v1:nightmare_stalker_skull'
    }
  )
  event.shaped(
    Item.of('minecraft:bone_meal', 4),
    [
      '   ',
      ' A ',
      ' B '
    ], {
      B: 'gtceu:bronze_mortar',
      A: 'born_in_chaos_v1:shattered_skull'
    }
  )
  event.shaped(
    Item.of('mcwwindows:window_base', 4),
    [
      'ABA',
      'BCB',
      'ABA'
    ], {
      B: 'gtceu:long_wood_rod',
      A: 'gtceu:wood_bolt',
      C: 'minecraft:glass_pane'
    }
  )
  event.shaped(
    Item.of('mcwwindows:window_half_bar_base', 4),
    [
      'ABA',
      'CDC',
      'ABA'
    ], {
      B: 'gtceu:long_wood_rod',
      A: 'gtceu:wood_bolt',
      C: 'minecraft:glass_pane',
      D: '#forge:rods/wooden'
    }
  )
  event.shaped(
    Item.of('mcwwindows:window_centre_bar_base', 4),
    [
      'ABA',
      'CDC',
      'ABA'
    ], {
      C: 'gtceu:long_wood_rod',
      B: 'gtceu:wood_bolt',
      A: 'minecraft:glass_pane',
      D: '#forge:rods/wooden'
    }
  )
  event.shaped(
    Item.of('mcwwindows:hammer'),
    [
      'ABC',
      ' DE',
      'D  '
    ], {
      E: 'minecraft:iron_ingot',
      B: 'gtceu:iron_plate',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files',
      D: '#forge:rods/wooden'
    }
  )
  event.shaped(
    Item.of('mcwwindows:key'),
    [
      'ABC',
      'BCD',
      'E  '
    ], {
      E: 'gtceu:copper_plate',
      C: 'gtceu:copper_rod',
      B: 'gtceu:copper_bolt',
      A: '#forge:tools/hammers',
      D: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('mcwwindows:oak_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:oak_log',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base'
    }
  )
  event.shaped(
    Item.of('mcwwindows:oak_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:oak_log',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:oak_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:oak_log',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_oak_log_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base',
      B: 'minecraft:stripped_oak_log'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_oak_log_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate',
      B: 'minecraft:stripped_oak_log'
    }
  )
  event.shaped(
    Item.of('mcwwindows:oak_plank_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base',
      B: 'minecraft:oak_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:oak_plank_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate',
      B: 'minecraft:oak_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:oak_plank_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base',
      B: 'minecraft:oak_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:oak_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      B: 'minecraft:oak_log',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_oak_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      B: 'minecraft:stripped_oak_log',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('mcwwindows:oak_plank_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      A: 'gtceu:iron_screw',
      B: 'minecraft:oak_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_oak_log_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base',
      B: 'minecraft:stripped_oak_log'
    }
  )
  event.shaped(
    Item.of('mcwwindows:spruce_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:spruce_log',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base'
    }
  )
  event.shaped(
    Item.of('mcwwindows:spruce_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:spruce_log',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:spruce_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:spruce_log',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_spruce_log_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base',
      B: 'minecraft:stripped_spruce_log'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_spruce_log_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate',
      B: 'minecraft:stripped_spruce_log'
    }
  )
  event.shaped(
    Item.of('mcwwindows:spruce_plank_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base',
      B: 'minecraft:spruce_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:spruce_plank_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate',
      B: 'minecraft:spruce_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:spruce_plank_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base',
      B: 'minecraft:spruce_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:spruce_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      B: 'minecraft:spruce_log',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_spruce_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      B: 'minecraft:stripped_spruce_log',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('mcwwindows:spruce_plank_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      A: 'gtceu:iron_screw',
      B: 'minecraft:spruce_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_spruce_log_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base',
      B: 'minecraft:stripped_spruce_log'
    }
  )
  event.shaped(
    Item.of('mcwwindows:birch_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:birch_log',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base'
    }
  )
  event.shaped(
    Item.of('mcwwindows:birch_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:birch_log',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:birch_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:birch_log',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_birch_log_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base',
      B: 'minecraft:stripped_birch_log'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_birch_log_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate',
      B: 'minecraft:stripped_birch_log'
    }
  )
  event.shaped(
    Item.of('mcwwindows:birch_plank_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base',
      B: 'minecraft:birch_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:birch_plank_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate',
      B: 'minecraft:birch_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:birch_plank_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base',
      B: 'minecraft:birch_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:birch_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      B: 'minecraft:birch_log',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_birch_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      B: 'minecraft:stripped_birch_log',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('mcwwindows:birch_plank_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      A: 'gtceu:iron_screw',
      B: 'minecraft:birch_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_birch_log_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base',
      B: 'minecraft:stripped_birch_log'
    }
  )
  event.shaped(
    Item.of('mcwwindows:jungle_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:jungle_log',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base'
    }
  )
  event.shaped(
    Item.of('mcwwindows:jungle_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:jungle_log',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:jungle_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:jungle_log',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_jungle_log_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base',
      B: 'minecraft:stripped_jungle_log'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_jungle_log_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate',
      B: 'minecraft:stripped_jungle_log'
    }
  )
  event.shaped(
    Item.of('mcwwindows:jungle_plank_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base',
      B: 'minecraft:jungle_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:jungle_plank_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate',
      B: 'minecraft:jungle_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:jungle_plank_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base',
      B: 'minecraft:jungle_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:jungle_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      B: 'minecraft:jungle_log',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_jungle_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      B: 'minecraft:stripped_jungle_log',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('mcwwindows:jungle_plank_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      A: 'gtceu:iron_screw',
      B: 'minecraft:jungle_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_jungle_log_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base',
      B: 'minecraft:stripped_jungle_log'
    }
  )
  event.shaped(
    Item.of('mcwwindows:acacia_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:acacia_log',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base'
    }
  )
  event.shaped(
    Item.of('mcwwindows:acacia_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:acacia_log',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:acacia_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:acacia_log',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_acacia_log_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base',
      B: 'minecraft:stripped_acacia_log'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_acacia_log_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate',
      B: 'minecraft:stripped_acacia_log'
    }
  )
  event.shaped(
    Item.of('mcwwindows:acacia_plank_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base',
      B: 'minecraft:acacia_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:acacia_plank_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate',
      B: 'minecraft:acacia_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:acacia_plank_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base',
      B: 'minecraft:acacia_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:acacia_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      B: 'minecraft:acacia_log',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_acacia_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      B: 'minecraft:stripped_acacia_log',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('mcwwindows:acacia_plank_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      A: 'gtceu:iron_screw',
      B: 'minecraft:acacia_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_acacia_log_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base',
      B: 'minecraft:stripped_acacia_log'
    }
  )
  event.shaped(
    Item.of('mcwwindows:dark_oak_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:dark_oak_log',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base'
    }
  )
  event.shaped(
    Item.of('mcwwindows:dark_oak_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:dark_oak_log',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:dark_oak_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:dark_oak_log',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_dark_oak_log_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base',
      B: 'minecraft:stripped_dark_oak_log'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_dark_oak_log_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate',
      B: 'minecraft:stripped_dark_oak_log'
    }
  )
  event.shaped(
    Item.of('mcwwindows:dark_oak_plank_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base',
      B: 'minecraft:dark_oak_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:dark_oak_plank_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate',
      B: 'minecraft:dark_oak_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:dark_oak_plank_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base',
      B: 'minecraft:dark_oak_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:dark_oak_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      B: 'minecraft:dark_oak_log',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_dark_oak_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      B: 'minecraft:stripped_dark_oak_log',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('mcwwindows:dark_oak_plank_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      A: 'gtceu:iron_screw',
      B: 'minecraft:dark_oak_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_dark_oak_log_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base',
      B: 'minecraft:stripped_dark_oak_log'
    }
  )
  event.shaped(
    Item.of('mcwwindows:mangrove_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:mangrove_log',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base'
    }
  )
  event.shaped(
    Item.of('mcwwindows:mangrove_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:mangrove_log',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:mangrove_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:mangrove_log',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_mangrove_log_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base',
      B: 'minecraft:stripped_mangrove_log'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_mangrove_log_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate',
      B: 'minecraft:stripped_mangrove_log'
    }
  )
  event.shaped(
    Item.of('mcwwindows:mangrove_plank_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base',
      B: 'minecraft:mangrove_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:mangrove_plank_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate',
      B: 'minecraft:mangrove_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:mangrove_plank_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base',
      B: 'minecraft:mangrove_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:mangrove_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      B: 'minecraft:mangrove_log',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_mangrove_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      B: 'minecraft:stripped_mangrove_log',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('mcwwindows:mangrove_plank_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      A: 'gtceu:iron_screw',
      B: 'minecraft:mangrove_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_mangrove_log_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base',
      B: 'minecraft:stripped_mangrove_log'
    }
  )
  event.shaped(
    Item.of('mcwwindows:cherry_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:cherry_log',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base'
    }
  )
  event.shaped(
    Item.of('mcwwindows:cherry_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:cherry_log',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:cherry_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:cherry_log',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_cherry_log_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base',
      B: 'minecraft:stripped_cherry_log'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_cherry_log_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate',
      B: 'minecraft:stripped_cherry_log'
    }
  )
  event.shaped(
    Item.of('mcwwindows:cherry_plank_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base',
      B: 'minecraft:cherry_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:cherry_plank_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate',
      B: 'minecraft:cherry_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:cherry_plank_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base',
      B: 'minecraft:cherry_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:cherry_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      B: 'minecraft:cherry_log',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_cherry_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      B: 'minecraft:stripped_cherry_log',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('mcwwindows:cherry_plank_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      A: 'gtceu:iron_screw',
      B: 'minecraft:cherry_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_cherry_log_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base',
      B: 'minecraft:stripped_cherry_log'
    }
  )
  event.shaped(
    Item.of('mcwwindows:warped_stem_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:warped_stem',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base'
    }
  )
  event.shaped(
    Item.of('mcwwindows:warped_stem_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:warped_stem',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:warped_stem_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:warped_stem',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_warped_stem_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base',
      B: 'minecraft:stripped_warped_stem'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_warped_stem_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate',
      B: 'minecraft:stripped_warped_stem'
    }
  )
  event.shaped(
    Item.of('mcwwindows:warped_planks_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base',
      B: 'minecraft:warped_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:warped_planks_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate',
      B: 'minecraft:warped_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:warped_planks_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base',
      B: 'minecraft:warped_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:warped_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      B: 'minecraft:warped_stem',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_warped_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      B: 'minecraft:stripped_warped_stem',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('mcwwindows:warped_plank_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      A: 'gtceu:iron_screw',
      B: 'minecraft:warped_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_warped_stem_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base',
      B: 'minecraft:stripped_warped_stem'
    }
  )
  event.shaped(
    Item.of('mcwwindows:crimson_stem_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:crimson_stem',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base'
    }
  )
  event.shaped(
    Item.of('mcwwindows:crimson_stem_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:crimson_stem',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:crimson_stem_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:crimson_stem',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_crimson_stem_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base',
      B: 'minecraft:stripped_crimson_stem'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_crimson_stem_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate',
      B: 'minecraft:stripped_crimson_stem'
    }
  )
  event.shaped(
    Item.of('mcwwindows:crimson_planks_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_base',
      B: 'minecraft:crimson_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:crimson_planks_window2'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      D: 'mcwwindows:window_half_bar_base',
      C: 'gtceu:wood_plate',
      B: 'minecraft:crimson_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:crimson_planks_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base',
      B: 'minecraft:crimson_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:crimson_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      B: 'minecraft:crimson_stem',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_crimson_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      B: 'minecraft:stripped_crimson_stem',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('mcwwindows:crimson_plank_pane_window'),
    [
      'ABC',
      'DED',
      'FDG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      D: 'gtceu:wood_plate',
      E: 'mcwwindows:window_base',
      A: 'gtceu:iron_screw',
      B: 'minecraft:crimson_planks'
    }
  )
  event.shaped(
    Item.of('mcwwindows:stripped_crimson_stem_four_window'),
    [
      'ABA',
      'CDC',
      'ECF'
    ], {
      F: '#forge:tools/screwdrivers',
      E: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      C: 'gtceu:wood_plate',
      D: 'mcwwindows:window_centre_bar_base',
      B: 'minecraft:stripped_crimson_stem'
    }
  )
  event.shaped(
    Item.of('mcwwindows:oak_plank_parapet', 2),
    [
      'ABA',
      'CDE',
      '   '
    ], {
      E: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:oak_planks',
      D: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:spruce_log_parapet', 2),
    [
      'ABA',
      'CDE',
      '   '
    ], {
      E: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:spruce_log',
      D: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:birch_log_parapet', 2),
    [
      'ABA',
      'CDE',
      '   '
    ], {
      E: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:birch_log',
      D: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:jungle_log_parapet', 2),
    [
      'ABA',
      'CDE',
      '   '
    ], {
      E: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:jungle_log',
      D: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:acacia_log_parapet', 2),
    [
      'ABA',
      'CDE',
      '   '
    ], {
      E: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:acacia_log',
      D: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:dark_oak_log_parapet', 2),
    [
      'ABA',
      'CDE',
      '   '
    ], {
      E: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:dark_oak_log',
      D: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:mangrove_log_parapet', 2),
    [
      'ABA',
      'CDE',
      '   '
    ], {
      E: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:mangrove_log',
      D: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:cherry_log_parapet', 2),
    [
      'ABA',
      'CDE',
      '   '
    ], {
      E: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:cherry_log',
      D: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:warped_stem_parapet', 2),
    [
      'ABA',
      'CDE',
      '   '
    ], {
      E: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:warped_stem',
      D: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:crimson_stem_parapet', 2),
    [
      'ABA',
      'CDE',
      '   '
    ], {
      E: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:crimson_stem',
      D: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:spruce_plank_parapet', 2),
    [
      'ABA',
      'CDE',
      '   '
    ], {
      E: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:spruce_planks',
      D: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:birch_plank_parapet', 2),
    [
      'ABA',
      'CDE',
      '   '
    ], {
      E: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:birch_planks',
      D: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:jungle_plank_parapet', 2),
    [
      'ABA',
      'CDE',
      '   '
    ], {
      E: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:jungle_planks',
      D: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:acacia_plank_parapet', 2),
    [
      'ABA',
      'CDE',
      '   '
    ], {
      E: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:acacia_planks',
      D: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:dark_oak_plank_parapet', 2),
    [
      'ABA',
      'CDE',
      '   '
    ], {
      E: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:dark_oak_planks',
      D: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:mangrove_plank_parapet', 2),
    [
      'ABA',
      'CDE',
      '   '
    ], {
      E: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:mangrove_planks',
      D: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:cherry_plank_parapet', 2),
    [
      'ABA',
      'CDE',
      '   '
    ], {
      E: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:cherry_planks',
      D: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:warped_plank_parapet', 2),
    [
      'ABA',
      'CDE',
      '   '
    ], {
      E: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:warped_plank',
      D: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of('mcwwindows:crimson_plank_parapet', 2),
    [
      'ABA',
      'CDE',
      '   '
    ], {
      E: '#forge:tools/screwdrivers',
      C: '#forge:tools/saws',
      A: 'gtceu:wood_screw',
      B: 'minecraft:crimson_plank',
      D: 'gtceu:wood_plate'
    }
  )
  wood.forEach(wood => {
    event.shaped(
      Item.of(`mcwwindows:${wood}_blinds`, 2),
      [
        'AAA',
        'BCB',
        'BCB'
      ], {
        A: `minecraft:${wood}_slab`,
        B: 'minecraft:string',
        C: 'gtceu:long_wood_rod'
      }
    )
  })
  woodb.forEach(woodb => {
    event.shaped(
      Item.of(`vinery:${woodb}_wine_rack_small`),
      [
        'ABA',
        'CDE',
        'ABA'
      ], {
        E: '#forge:tools/saws',
        B: 'gtceu:wood_bolt',
        C: '#forge:tools/mallets',
        A: 'gtceu:wood_plate',
        D: `minecraft:${woodb}_planks`
      }
    )
    event.shaped(
      Item.of(`vinery:${woodb}_wine_rack_big`),
      [
        'ABA',
        'BCB',
        'DBE'
      ], {
        D: '#forge:tools/saws',
        E: '#forge:tools/mallets',
        A: 'gtceu:wood_bolt',
        B: 'gtceu:wood_plate',
        C: `minecraft:${woodb}_planks`
      }
    )
    event.shaped(
      Item.of(`vinery:${woodb}_wine_rack_mid`),
      [
        'ABC',
        'DEB',
        'FBG'
      ], {
        F: 'gtceu:iron_ring',
        G: '#forge:tools/saws',
        C: '#forge:tools/mallets',
        B: 'gtceu:wood_plate',
        D: 'minecraft:glass_pane',
        A: 'gtceu:iron_screw',
        E: `minecraft:${woodb}_planks`
      }
    )
  })
  event.shaped(
    Item.of('vinery:dark_cherry_wine_rack_small'),
    [
      'ABA',
      'CDE',
      'ABA'
    ], {
      E: '#forge:tools/saws',
      B: 'gtceu:wood_bolt',
      C: '#forge:tools/mallets',
      A: 'gtceu:wood_plate',
      D: 'minecraftdark_cherry_planks'
    }
  )
  event.shaped(
    Item.of('vinery:dark_cherry_wine_rack_big'),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      D: '#forge:tools/saws',
      E: '#forge:tools/mallets',
      A: 'gtceu:wood_bolt',
      B: 'gtceu:wood_plate',
      C: 'minecraftdark_cherry_planks'
    }
  )
  event.shaped(
    Item.of('vinery:dark_cherry_wine_rack_mid'),
    [
      'ABC',
      'DEB',
      'FBG'
    ], {
      F: 'gtceu:iron_ring',
      G: '#forge:tools/saws',
      C: '#forge:tools/mallets',
      B: 'gtceu:wood_plate',
      D: 'vinery:glass_pane',
      A: 'gtceu:iron_screw',
      E: 'minecraftdark_cherry_planks'
    }
  )
  event.shaped(
    Item.of('farm_and_charm:cat_food', 2),
    [
      ' A ',
      'BCB',
      ' A '
    ], {
      A: 'farmersdelight:beef_patty',
      B: 'farmersdelight:cooked_salmon_slice',
      C: 'gtceu:flint_mortar'
    }
  )
  //ik this isnt really a deco thing but i was too lazy to copy the code into another file
  wood.forEach(wood => {
    event.shaped(
      Item.of(`minecraft:${wood}_boat`),
      [
        'A A',
        'BCB',
        'DDD'
      ], {
        C: '#forge:tools/saws',
        A: 'gtceu:long_wood_rod',
        D: `minecraft:${wood}_slab`,
        B: `minecraft:${wood}_planks`
      }
    )
  })
  colors.forEach(colors => {
    event.shaped(
      Item.of(`mcwwindows:${colors}_mosaic_glass`),
      [
        'C  ',
        ' G ',
        '   '
      ], {
        G: `minecraft:${colors}_stained_glass`,
        C: 'rechiseled:chisel'
      }
    ).keepIngredient('rechiseled:chisel')
  })
  colors.forEach(colors => {
    event.shaped(
      Item.of(`minecraft:${colors}_stained_glass`),
      [
        'C  ',
        ' G ',
        '   '
      ], {
        G: `mcwwindows:${colors}_mosaic_glass`,
        C: 'rechiseled:chisel'
      }
    ).keepIngredient('rechiseled:chisel')
  })
  colors.forEach(colors => {
    event.shaped(
      Item.of(`2x mcwwindows:${colors}_mosaic_glass_pane`),
      [
        '   ',
        'SG ',
        '   '
      ], {
        G: `mcwwindows:${colors}_mosaic_glass`,
        S: '#forge:tools/saws'
      }
    )
  })
  woods.forEach(woods => {
    event.shaped(
      Item.of(`mcwwindows:${woods}_shutter`, 2),
      [
        '   ',
        'AB ',
        '   '
      ], {
        A: '#forge:tools/saws',
        B: `minecraft:${woods}_trapdoor`
      }
    )
  })
  event.shaped(
    Item.of('mcwwindows:iron_shutter', 2),
    [
      'AAB',
      'AC ',
      'AAD'
    ], {
      A: 'gtceu:iron_plate',
      B: '#forge:tools/hammers',
      C: 'gtceu:steel_bolt',
      D: '#forge:tools/files'
    }
  )
  woodsb.forEach(woodsb => {
    event.shaped(
      Item.of(`mcwwindows:${woodsb}_louvered_shutter`),
      [
        'ABA',
        'CDC',
        '   '
      ], {
        D: `mcwwindows:${woodsb}_shutter`,
        B: '#forge:tools/mallets',
        A: 'gtceu:wood_bolt',
        C: 'gtceu:wood_plate'
      }
    )
  })
  event.shaped(
    Item.of('mcwwindows:diorite_louvered_shutter', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      A: 'rechiseled:chisel',
      B: 'minecraft:diorite_slab'
    }
  ).keepIngredient('rechiseled:chisel')
  event.shaped(
    Item.of('mcwwindows:andesite_louvered_shutter', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      A: 'rechiseled:chisel',
      B: 'minecraft:andesite_slab'
    }
  ).keepIngredient('rechiseled:chisel')
  event.shaped(
    Item.of('mcwwindows:granite_louvered_shutter', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      B: 'minecraft:granite_slab',
      A: 'rechiseled:chisel'
    }
  ).keepIngredient('rechiseled:chisel')
  stones.forEach(stones => {
    event.shaped(
      Item.of(`mcwwindows:${stones}_pane_window`),
      [
        'ABC',
        'BDB',
        'EBF'
      ], {
        E: 'gtceu:iron_ring',
        C: 'coregregation:chisel_with_mortar',
        B: `minecraft:${stones}_slab`,
        F: '#forge:tools/files',
        D: 'mcwwindows:window_base',
        A: 'gtceu:iron_screw'
      }
    ).replaceIngredient('coregregation:chisel_with_mortar',
      'rechiseled:chisel')
  })
  stones.forEach(stones => {
    event.shaped(
      Item.of(`mcwwindows:${stones}_window`, 2),
      [
        'ABC',
        'BDB',
        ' B '
      ], {
        A: 'coregregation:chisel_with_mortar',
        B: `minecraft:${stones}_slab`,
        C: '#forge:tools/files',
        D: 'mcwwindows:window_base'
      }
    ).replaceIngredient('coregregation:chisel_with_mortar',
      'rechiseled:chisel')
    event.shaped(
      Item.of(`mcwwindows:${stones}_window2`, 2),
      [
        'ABC',
        'BDB',
        ' B '
      ], {
        A: `coregregation:chisel_with_mortar`,
        D: 'mcwwindows:window_half_bar_base',
        B: `minecraft:${stones}_slab`,
        C: '#forge:tools/files'
      }
    ).replaceIngredient('coregregation:chisel_with_mortar',
      'rechiseled:chisel')
    event.shaped(
      Item.of(`mcwwindows:${stones}_four_window`, 2),
      [
        'ABC',
        'BDB',
        ' B '
      ], {
        A: 'coregregation:chisel_with_mortar',
        B: `minecraft:${stones}_slab`,
        C: '#forge:tools/files',
        D: 'mcwwindows:window_centre_bar_base'
      }
    ).replaceIngredient('coregregation:chisel_with_mortar',
      'rechiseled:chisel')
  })
  event.shaped(
    Item.of('mcwwindows:metal_window', 4),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      E: '#forge:tools/screwdrivers',
      B: 'gtceu:iron_plate',
      D: '#forge:tools/hammers',
      C: 'mcwwindows:window_base',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('mcwwindows:metal_pane_window', 4),
    [
      'ABC',
      'BDB',
      'EBF'
    ], {
      E: 'gtceu:iron_ring',
      F: '#forge:tools/screwdrivers',
      B: 'gtceu:iron_plate',
      C: '#forge:tools/hammers',
      D: 'mcwwindows:window_base',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('mcwwindows:metal_curtain_rod', 4),
    [
      'AEB',
      'CDC',
      ' E '
    ], {
      C: 'gtceu:iron_plate',
      A: '#forge:tools/hammers',
      D: 'gtceu:long_iron_rod',
      B: '#forge:tools/files',
      E: 'gtceu:iron_screw',
    }
  )
  wood.forEach(wood => {
    event.shaped(
      Item.of(`mcwfurnitures:${wood}_wardrobe`),
      [
        `ABC`,
        `DEC`,
        `FBC`
      ], {
        F: `gtceu:iron_ring`,
        E: `#forge:tools/saws`,
        B: `minecraft:${wood}_log`,
        C: `gtceu:wood_plate`,
        D: `mcwfurnitures:cabinet_door`,
        A: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${wood}_modern_wardrobe`),
      [
        `ABC`,
        `DEB`,
        `FBC`
      ], {
        F: `gtceu:iron_ring`,
        E: `#forge:tools/saws`,
        C: `minecraft:${wood}_log`,
        B: `gtceu:wood_plate`,
        D: `mcwfurnitures:cabinet_door`,
        A: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(`2x mcwfurnitures:${wood}_double_wardrobe`),
      [
        `ABA`,
        `CDC`,
        `EBE`
      ], {
        E: `gtceu:iron_ring`,
        D: `#forge:tools/saws`,
        B: `minecraft:${wood}_log`,
        C: `mcwfurnitures:cabinet_door`,
        A: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${wood}_bookshelf`),
      [
        `ABA`,
        `CDC`,
        `EFG`
      ], {
        E: `#forge:tools/screwdrivers`,
        F: `gtceu:iron_ring`,
        G: `#forge:tools/saws`,
        A: `gtceu:wood_screw`,
        C: `minecraft:${wood}_log`,
        D: `minecraft:bookshelf`,
        B: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${wood}_bookshelf_cupboard`),
      [
        `ABC`,
        `DEF`,
        `GBH`
      ], {
        A: `#forge:tools/screwdrivers`,
        H: `gtceu:iron_ring`,
        G: `#forge:tools/saws`,
        B: `minecraft:${wood}_log`,
        D: `gtceu:wood_plate`,
        F: `mcwfurnitures:cabinet_door`,
        E: `minecraft:bookshelf`,
        C: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${wood}_drawer`),
      [
        `ABA`,
        `CDC`,
        `EEE`
      ], {
        A: `gtceu:iron_ring`,
        B: `mcwfurnitures:cabinet_drawer`,
        D: `#forge:tools/saws`,
        C: `minecraft:${wood}_log`,
        E: `gtceu:wood_plate`
      }
    )
    event.shaped(
      Item.of(`2x mcwfurnitures:${wood}_double_drawer`),
      [
        `ABA`,
        `CDC`,
        `ABA`
      ], {
        A: `gtceu:iron_ring`,
        B: `mcwfurnitures:cabinet_drawer`,
        D: `#forge:tools/saws`,
        C: `minecraft:${wood}_log`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${wood}_bookshelf_drawer`),
      [
        `ABA`,
        `CDC`,
        `EFE`
      ], {
        A: `gtceu:iron_ring`,
        B: `mcwfurnitures:cabinet_drawer`,
        D: `#forge:tools/saws`,
        C: `minecraft:${wood}_log`,
        E: `gtceu:wood_plate`,
        F: `minecraft:bookshelf`
      }
    )
    event.shaped(
      Item.of(
        `mcwfurnitures:${wood}_lower_bookshelf_drawer`),
      [
        `ABA`,
        `CDC`,
        `EFE`
      ], {
        E: `gtceu:iron_ring`,
        F: `mcwfurnitures:cabinet_drawer`,
        D: `#forge:tools/saws`,
        C: `minecraft:${wood}_log`,
        A: `gtceu:wood_plate`,
        B: `minecraft:bookshelf`
      }
    )
    event.shaped(
      Item.of(`2x mcwfurnitures:${wood}_large_drawer`),
      [
        `ABA`,
        `CDC`,
        `ABA`
      ], {
        A: `gtceu:iron_ring`,
        B: `minecraft:${wood}_log`,
        C: `gtceu:wood_plate`,
        D: `mcwfurnitures:cabinet_door`
      }
    )
    event.shaped(
      Item.of(
        `2x mcwfurnitures:${wood}_lower_triple_drawer`),
      [
        `ABA`,
        `CDC`,
        `DCD`
      ], {
        C: `mcwfurnitures:cabinet_drawer`,
        D: `gtceu:iron_ring`,
        B: `#forge:tools/saws`,
        A: `minecraft:${wood}_log`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${wood}_triple_drawer`),
      [
        `ABA`,
        `BAB`,
        `CDC`
      ], {
        A: `gtceu:iron_ring`,
        B: `mcwfurnitures:cabinet_drawer`,
        D: `#forge:tools/saws`,
        C: `minecraft:${wood}_log`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${wood}_desk`, 2),
      [
        `ABA`,
        `CDC`,
        `E E`
      ], {
        D: `#forge:tools/saws`,
        B: `minecraft:${wood}_log`,
        E: `minecraft:${wood}_fence`,
        A: `gtceu:wood_bolt`,
        C: `gtceu:wood_plate`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${wood}_covered_desk`, 2),
      [
        `ABA`,
        `CDC`,
        `B B`
      ], {
        D: `#forge:tools/saws`,
        B: `minecraft:${wood}_log`,
        A: `gtceu:wood_bolt`,
        C: `gtceu:wood_plate`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${wood}_modern_desk`),
      [
        `ABA`,
        `BCB`,
        `ABA`
      ], {
        C: `mcwfurnitures:${wood}_desk`,
        A: `gtceu:wood_screw`,
        B: `#forge:rods/wooden`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${wood}_table`, 2),
      [
        `ABA`,
        `CDC`,
        `   `
      ], {
        D: `#forge:tools/saws`,
        B: `minecraft:${wood}_log`,
        C: `minecraft:${wood}_fence`,
        A: `gtceu:wood_plate`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${wood}_end_table`),
      [
        `ABA`,
        `CDE`,
        `ABA`
      ], {
        E: `#forge:tools/saws`,
        C: `#forge:tools/mallets`,
        A: `gtceu:wood_bolt`,
        B: `gtceu:wood_plate`,
        D: `mcwfurnitures:${wood}_table`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${wood}_coffee_table`, 2),
      [
        `ABA`,
        `CDC`,
        `E F`
      ], {
        F: `#forge:tools/saws`,
        B: `minecraft:${wood}_log`,
        D: `minecraft:${wood}_fence`,
        E: `#forge:tools/mallets`,
        A: `gtceu:wood_plate`,
        C: `gtceu:wood_bolt`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${wood}_glass_table`),
      [
        `ABA`,
        `CDE`,
        `AFA`
      ], {
        E: `#forge:tools/saws`,
        C: `#forge:tools/mallets`,
        A: `gtceu:wood_bolt`,
        F: `gtceu:wood_plate`,
        B: `minecraft:glass_pane`,
        D: `mcwfurnitures:${wood}_table`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${wood}_chair`),
      [
        `ABC`,
        `DBE`,
        `FFC`
      ], {
        A: `#forge:tools/saws`,
        B: `minecraft:${wood}_log`,
        E: `#forge:tools/mallets`,
        F: `minecraft:${wood}_fence`,
        C: `gtceu:wood_bolt`,
        D: `minecraft:${wood}_slab`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${wood}_modern_chair`),
      [
        `ABC`,
        `CCD`,
        `EBE`
      ], {
        A: `#forge:tools/mallets`,
        D: `minecraft:${wood}_log`,
        E: `minecraft:${wood}_fence`,
        B: `gtceu:wood_bolt`,
        C: `minecraft:${wood}_slab`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${wood}_striped_chair`),
      [
        `ABC`,
        `DED`,
        ` B `
      ], {
        C: `#forge:tools/screwdrivers`,
        A: `#forge:tools/saws`,
        B: `gtceu:wood_screw`,
        E: `mcwfurnitures:${wood}_chair`,
        D: `#forge:rods/wooden`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${wood}_stool_chair`),
      [
        `A B`,
        `CDC`,
        `EFE`
      ], {
        B: `#forge:tools/saws`,
        A: `#forge:tools/mallets`,
        E: `minecraft:${wood}_fence`,
        F: `minecraft:${wood}_log`,
        C: `gtceu:wood_bolt`,
        D: `minecraft:${wood}_slab`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${wood}_counter`),
      [
        `ABA`,
        `CDE`,
        `   `
      ], {
        E: `#forge:tools/saws`,
        C: `#forge:tools/mallets`,
        D: `minecraft:${wood}_log`,
        A: `gtceu:wood_bolt`,
        B: `minecraft:${wood}_slab`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${wood}_drawer_counter`),
      [
        `ABC`,
        `DEF`,
        `GBC`
      ], {
        G: `gtceu:iron_ring`,
        F: `#forge:tools/mallets`,
        E: `mcwfurnitures:${wood}_counter`,
        B: `gtceu:wood_plate`,
        C: `gtceu:wood_bolt`,
        D: `mcwfurnitures:cabinet_door`,
        A: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${wood}_drawer_counter`),
      [
        `ABA`,
        `CDC`,
        `EFE`
      ], {
        A: `gtceu:iron_ring`,
        B: `mcwfurnitures:cabinet_drawer`,
        F: `#forge:tools/mallets`,
        D: `mcwfurnitures:${wood}_counter`,
        C: `gtceu:wood_plate`,
        E: `gtceu:wood_bolt`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${wood}_drawer_counter`),
      [
        `ABA`,
        `CDC`,
        `EFE`
      ], {
        A: `gtceu:iron_ring`,
        B: `mcwfurnitures:cabinet_drawer`,
        F: `#forge:tools/saws`,
        E: `gtceu:wood_screw`,
        D: `mcwfurnitures:${wood}_counter`,
        C: `gtceu:wood_plate`
      }
    )
    event.shaped(
      Item.of(
      `mcwfurnitures:${wood}_double_drawer_counter`),
      [
        `ABA`,
        `CDC`,
        `ABA`
      ], {
        A: `gtceu:iron_ring`,
        B: `mcwfurnitures:cabinet_drawer`,
        D: `mcwfurnitures:${wood}_counter`,
        C: `gtceu:wood_plate`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${wood}_cupboard_counter`),
      [
        `ABC`,
        `DEF`,
        `GBC`
      ], {
        G: `gtceu:iron_ring`,
        F: `#forge:tools/saws`,
        C: `gtceu:wood_screw`,
        E: `mcwfurnitures:${wood}_counter`,
        B: `gtceu:wood_plate`,
        D: `mcwfurnitures:cabinet_door`,
        A: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(`2x mcwfurnitures:${wood}_kitchen_cabinet`),
      [
        `ABB`,
        `CDE`,
        `FBB`
      ], {
        F: `gtceu:iron_ring`,
        E: `#forge:tools/saws`,
        D: `minecraft:${wood}_log`,
        B: `gtceu:wood_plate`,
        C: `mcwfurnitures:cabinet_door`,
        A: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(
        `mcwfurnitures:${wood}_double_kitchen_cabinet`),
      [
        `ABA`,
        `CDC`,
        `EFE`
      ], {
        B: `#forge:tools/screwdrivers`,
        E: `gtceu:iron_ring`,
        F: `#forge:tools/saws`,
        D: `minecraft:${wood}_log`,
        C: `mcwfurnitures:cabinet_door`,
        A: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(
      `mcwfurnitures:${wood}_glass_kitchen_cabinet`),
      [
        `ABA`,
        `CDC`,
        `   `
      ], {
        B: `#forge:tools/mallets`,
        A: `gtceu:wood_bolt`,
        C: `minecraft:glass_pane`,
        D: `mcwfurnitures:${wood}_double_kitchen_cabinet`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${wood}_kitchen_sink`),
      [
        `ABC`,
        `DED`,
        `FFF`
      ], {
        A: `gtceu:iron_ring`,
        D: `minecraft:${wood}_log`,
        B: `gtceu:iron_plate`,
        F: `gtceu:wood_plate`,
        E: `minecraft:cauldron`,
        C: `gtceu:iron_screw`
      }
    )
  })
  wood.forEach(wood => {
    event.shaped(
      Item.of(`mcwfurnitures:stripped_${wood}_wardrobe`),
      [
        `ABC`,
        `DEC`,
        `FBC`
      ], {
        F: `gtceu:iron_ring`,
        E: `#forge:tools/saws`,
        B: `minecraft:stripped_${wood}_log`,
        C: `gtceu:wood_plate`,
        D: `mcwfurnitures:cabinet_door`,
        A: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(
        `mcwfurnitures:stripped_${wood}_modern_wardrobe`),
      [
        `ABC`,
        `DEB`,
        `FBC`
      ], {
        F: `gtceu:iron_ring`,
        E: `#forge:tools/saws`,
        C: `minecraft:stripped_${wood}_log`,
        B: `gtceu:wood_plate`,
        D: `mcwfurnitures:cabinet_door`,
        A: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(
        `2x mcwfurnitures:stripped_${wood}_double_wardrobe`
        ),
      [
        `ABA`,
        `CDC`,
        `EBE`
      ], {
        E: `gtceu:iron_ring`,
        D: `#forge:tools/saws`,
        B: `minecraft:stripped_${wood}_log`,
        C: `mcwfurnitures:cabinet_door`,
        A: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:stripped_${wood}_bookshelf`),
      [
        `ABA`,
        `CDC`,
        `EFG`
      ], {
        E: `#forge:tools/screwdrivers`,
        F: `gtceu:iron_ring`,
        G: `#forge:tools/saws`,
        A: `gtceu:wood_screw`,
        C: `minecraft:stripped_${wood}_log`,
        D: `minecraft:bookshelf`,
        B: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(
        `mcwfurnitures:stripped_${wood}_bookshelf_cupboard`
        ),
      [
        `ABC`,
        `DEF`,
        `GBH`
      ], {
        A: `#forge:tools/screwdrivers`,
        H: `gtceu:iron_ring`,
        G: `#forge:tools/saws`,
        B: `minecraft:stripped_${wood}_log`,
        D: `gtceu:wood_plate`,
        F: `mcwfurnitures:cabinet_door`,
        E: `minecraft:bookshelf`,
        C: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:stripped_${wood}_drawer`),
      [
        `ABA`,
        `CDC`,
        `EEE`
      ], {
        A: `gtceu:iron_ring`,
        B: `mcwfurnitures:cabinet_drawer`,
        D: `#forge:tools/saws`,
        C: `minecraft:stripped_${wood}_log`,
        E: `gtceu:wood_plate`
      }
    )
    event.shaped(
      Item.of(
        `2x mcwfurnitures:stripped_${wood}_double_drawer`),
      [
        `ABA`,
        `CDC`,
        `ABA`
      ], {
        A: `gtceu:iron_ring`,
        B: `mcwfurnitures:cabinet_drawer`,
        D: `#forge:tools/saws`,
        C: `minecraft:stripped_${wood}_log`
      }
    )
    event.shaped(
      Item.of(
        `mcwfurnitures:stripped_${wood}_bookshelf_drawer`),
      [
        `ABA`,
        `CDC`,
        `EFE`
      ], {
        A: `gtceu:iron_ring`,
        B: `mcwfurnitures:cabinet_drawer`,
        D: `#forge:tools/saws`,
        C: `minecraft:stripped_${wood}_log`,
        E: `gtceu:wood_plate`,
        F: `minecraft:bookshelf`
      }
    )
    event.shaped(
      Item.of(
        `mcwfurnitures:stripped_${wood}_lower_bookshelf_drawer`
        ),
      [
        `ABA`,
        `CDC`,
        `EFE`
      ], {
        E: `gtceu:iron_ring`,
        F: `mcwfurnitures:cabinet_drawer`,
        D: `#forge:tools/saws`,
        C: `minecraft:stripped_${wood}_log`,
        A: `gtceu:wood_plate`,
        B: `minecraft:bookshelf`
      }
    )
    event.shaped(
      Item.of(
        `2x mcwfurnitures:stripped_${wood}_large_drawer`),
      [
        `ABA`,
        `CDC`,
        `ABA`
      ], {
        A: `gtceu:iron_ring`,
        B: `minecraft:stripped_${wood}_log`,
        C: `gtceu:wood_plate`,
        D: `mcwfurnitures:cabinet_door`
      }
    )
    event.shaped(
      Item.of(
        `2x mcwfurnitures:stripped_${wood}_lower_triple_drawer`
        ),
      [
        `ABA`,
        `CDC`,
        `DCD`
      ], {
        C: `mcwfurnitures:cabinet_drawer`,
        D: `gtceu:iron_ring`,
        B: `#forge:tools/saws`,
        A: `minecraft:stripped_${wood}_log`
      }
    )
    event.shaped(
      Item.of(
        `mcwfurnitures:stripped_${wood}_triple_drawer`),
      [
        `ABA`,
        `BAB`,
        `CDC`
      ], {
        A: `gtceu:iron_ring`,
        B: `mcwfurnitures:cabinet_drawer`,
        D: `#forge:tools/saws`,
        C: `minecraft:stripped_${wood}_log`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:stripped_${wood}_desk`, 2),
      [
        `ABA`,
        `CDC`,
        `E E`
      ], {
        D: `#forge:tools/saws`,
        B: `minecraft:stripped_${wood}_log`,
        E: `minecraft:${wood}_fence`,
        A: `gtceu:wood_bolt`,
        C: `gtceu:wood_plate`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:stripped_${wood}_covered_desk`,
        2),
      [
        `ABA`,
        `CDC`,
        `B B`
      ], {
        D: `#forge:tools/saws`,
        B: `minecraft:stripped_${wood}_log`,
        A: `gtceu:wood_bolt`,
        C: `gtceu:wood_plate`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:stripped_${wood}_modern_desk`),
      [
        `ABA`,
        `BCB`,
        `ABA`
      ], {
        C: `mcwfurnitures:stripped_${wood}_desk`,
        A: `gtceu:wood_screw`,
        B: `#forge:rods/wooden`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:stripped_${wood}_table`, 2),
      [
        `ABA`,
        `CDC`,
        `   `
      ], {
        D: `#forge:tools/saws`,
        B: `minecraft:stripped_${wood}_log`,
        C: `minecraft:${wood}_fence`,
        A: `gtceu:wood_plate`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:stripped_${wood}_end_table`),
      [
        `ABA`,
        `CDE`,
        `ABA`
      ], {
        E: `#forge:tools/saws`,
        C: `#forge:tools/mallets`,
        A: `gtceu:wood_bolt`,
        B: `gtceu:wood_plate`,
        D: `mcwfurnitures:stripped_${wood}_table`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:stripped_${wood}_coffee_table`,
        2),
      [
        `ABA`,
        `CDC`,
        `E F`
      ], {
        F: `#forge:tools/saws`,
        B: `minecraft:stripped_${wood}_log`,
        D: `minecraft:${wood}_fence`,
        E: `#forge:tools/mallets`,
        A: `gtceu:wood_plate`,
        C: `gtceu:wood_bolt`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:stripped_${wood}_glass_table`),
      [
        `ABA`,
        `CDE`,
        `AFA`
      ], {
        E: `#forge:tools/saws`,
        C: `#forge:tools/mallets`,
        A: `gtceu:wood_bolt`,
        F: `gtceu:wood_plate`,
        B: `minecraft:glass_pane`,
        D: `mcwfurnitures:stripped_${wood}_table`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:stripped_${wood}_chair`),
      [
        `ABC`,
        `DBE`,
        `FFC`
      ], {
        A: `#forge:tools/saws`,
        B: `minecraft:stripped_${wood}_log`,
        E: `#forge:tools/mallets`,
        F: `minecraft:${wood}_fence`,
        C: `gtceu:wood_bolt`,
        D: `minecraft:${wood}_slab`
      }
    )
    event.shaped(
      Item.of(
      `mcwfurnitures:stripped_${wood}_modern_chair`),
      [
        `ABC`,
        `CCD`,
        `EBE`
      ], {
        A: `#forge:tools/mallets`,
        D: `minecraft:stripped_${wood}_log`,
        E: `minecraft:${wood}_fence`,
        B: `gtceu:wood_bolt`,
        C: `minecraft:${wood}_slab`
      }
    )
    event.shaped(
      Item.of(
        `mcwfurnitures:stripped_${wood}_striped_chair`),
      [
        `ABC`,
        `DED`,
        ` B `
      ], {
        C: `#forge:tools/screwdrivers`,
        A: `#forge:tools/saws`,
        B: `gtceu:wood_screw`,
        E: `mcwfurnitures:stripped_${wood}_chair`,
        D: `#forge:rods/wooden`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:stripped_${wood}_stool_chair`),
      [
        `A B`,
        `CDC`,
        `EFE`
      ], {
        B: `#forge:tools/saws`,
        A: `#forge:tools/mallets`,
        E: `minecraft:${wood}_fence`,
        F: `minecraft:stripped_${wood}_log`,
        C: `gtceu:wood_bolt`,
        D: `minecraft:${wood}_slab`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:stripped_${wood}_counter`),
      [
        `ABA`,
        `CDE`,
        `   `
      ], {
        E: `#forge:tools/saws`,
        C: `#forge:tools/mallets`,
        D: `minecraft:stripped_${wood}_log`,
        A: `gtceu:wood_bolt`,
        B: `minecraft:${wood}_slab`
      }
    )
    event.shaped(
      Item.of(
        `mcwfurnitures:stripped_${wood}_drawer_counter`),
      [
        `ABC`,
        `DEF`,
        `GBC`
      ], {
        G: `gtceu:iron_ring`,
        F: `#forge:tools/mallets`,
        E: `mcwfurnitures:stripped_${wood}_counter`,
        B: `gtceu:wood_plate`,
        C: `gtceu:wood_bolt`,
        D: `mcwfurnitures:cabinet_door`,
        A: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(
        `mcwfurnitures:stripped_${wood}_drawer_counter`),
      [
        `ABA`,
        `CDC`,
        `EFE`
      ], {
        A: `gtceu:iron_ring`,
        B: `mcwfurnitures:cabinet_drawer`,
        F: `#forge:tools/mallets`,
        D: `mcwfurnitures:stripped_${wood}_counter`,
        C: `gtceu:wood_plate`,
        E: `gtceu:wood_bolt`
      }
    )
    event.shaped(
      Item.of(
        `mcwfurnitures:stripped_${wood}_drawer_counter`),
      [
        `ABA`,
        `CDC`,
        `EFE`
      ], {
        A: `gtceu:iron_ring`,
        B: `mcwfurnitures:cabinet_drawer`,
        F: `#forge:tools/saws`,
        E: `gtceu:wood_screw`,
        D: `mcwfurnitures:stripped_${wood}_counter`,
        C: `gtceu:wood_plate`
      }
    )
    event.shaped(
      Item.of(
        `mcwfurnitures:stripped_${wood}_double_drawer_counter`
        ),
      [
        `ABA`,
        `CDC`,
        `ABA`
      ], {
        A: `gtceu:iron_ring`,
        B: `mcwfurnitures:cabinet_drawer`,
        D: `mcwfurnitures:stripped_${wood}_counter`,
        C: `gtceu:wood_plate`
      }
    )
    event.shaped(
      Item.of(
        `mcwfurnitures:stripped_${wood}_cupboard_counter`),
      [
        `ABC`,
        `DEF`,
        `GBC`
      ], {
        G: `gtceu:iron_ring`,
        F: `#forge:tools/saws`,
        C: `gtceu:wood_screw`,
        E: `mcwfurnitures:stripped_${wood}_counter`,
        B: `gtceu:wood_plate`,
        D: `mcwfurnitures:cabinet_door`,
        A: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(
        `2x mcwfurnitures:stripped_${wood}_kitchen_cabinet`
        ),
      [
        `ABB`,
        `CDE`,
        `FBB`
      ], {
        F: `gtceu:iron_ring`,
        E: `#forge:tools/saws`,
        D: `minecraft:stripped_${wood}_log`,
        B: `gtceu:wood_plate`,
        C: `mcwfurnitures:cabinet_door`,
        A: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(
        `mcwfurnitures:stripped_${wood}_double_kitchen_cabinet`
        ),
      [
        `ABA`,
        `CDC`,
        `EFE`
      ], {
        B: `#forge:tools/screwdrivers`,
        E: `gtceu:iron_ring`,
        F: `#forge:tools/saws`,
        D: `minecraft:stripped_${wood}_log`,
        C: `mcwfurnitures:cabinet_door`,
        A: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(
        `mcwfurnitures:stripped_${wood}_glass_kitchen_cabinet`
        ),
      [
        `ABA`,
        `CDC`,
        `   `
      ], {
        B: `#forge:tools/mallets`,
        A: `gtceu:wood_bolt`,
        C: `minecraft:glass_pane`,
        D: `mcwfurnitures:stripped_${wood}_double_kitchen_cabinet`
      }
    )
    event.shaped(
      Item.of(
      `mcwfurnitures:stripped_${wood}_kitchen_sink`),
      [
        `ABC`,
        `DED`,
        `FFF`
      ], {
        A: `gtceu:iron_ring`,
        D: `minecraft:stripped_${wood}_log`,
        B: `gtceu:iron_plate`,
        F: `gtceu:wood_plate`,
        E: `minecraft:cauldron`,
        C: `gtceu:iron_screw`
      }
    )
  })
  crimap.forEach(crimap => {
    event.shaped(
      Item.of(`mcwfurnitures:${crimap}_wardrobe`),
      [
        `ABC`,
        `DEC`,
        `FBC`
      ], {
        F: `gtceu:iron_ring`,
        E: `#forge:tools/saws`,
        B: `minecraft:${crimap}_stem`,
        C: `gtceu:wood_plate`,
        D: `mcwfurnitures:cabinet_door`,
        A: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${crimap}_modern_wardrobe`),
      [
        `ABC`,
        `DEB`,
        `FBC`
      ], {
        F: `gtceu:iron_ring`,
        E: `#forge:tools/saws`,
        C: `minecraft:${crimap}_stem`,
        B: `gtceu:wood_plate`,
        D: `mcwfurnitures:cabinet_door`,
        A: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(`2x mcwfurnitures:${crimap}_double_wardrobe`),
      [
        `ABA`,
        `CDC`,
        `EBE`
      ], {
        E: `gtceu:iron_ring`,
        D: `#forge:tools/saws`,
        B: `minecraft:${crimap}_stem`,
        C: `mcwfurnitures:cabinet_door`,
        A: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${crimap}_bookshelf`),
      [
        `ABA`,
        `CDC`,
        `EFG`
      ], {
        E: `#forge:tools/screwdrivers`,
        F: `gtceu:iron_ring`,
        G: `#forge:tools/saws`,
        A: `gtceu:wood_screw`,
        C: `minecraft:${crimap}_stem`,
        D: `minecraft:bookshelf`,
        B: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${crimap}_bookshelf_cupboard`),
      [
        `ABC`,
        `DEF`,
        `GBH`
      ], {
        A: `#forge:tools/screwdrivers`,
        H: `gtceu:iron_ring`,
        G: `#forge:tools/saws`,
        B: `minecraft:${crimap}_stem`,
        D: `gtceu:wood_plate`,
        F: `mcwfurnitures:cabinet_door`,
        E: `minecraft:bookshelf`,
        C: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${crimap}_drawer`),
      [
        `ABA`,
        `CDC`,
        `EEE`
      ], {
        A: `gtceu:iron_ring`,
        B: `mcwfurnitures:cabinet_drawer`,
        D: `#forge:tools/saws`,
        C: `minecraft:${crimap}_stem`,
        E: `gtceu:wood_plate`
      }
    )
    event.shaped(
      Item.of(`2x mcwfurnitures:${crimap}_double_drawer`),
      [
        `ABA`,
        `CDC`,
        `ABA`
      ], {
        A: `gtceu:iron_ring`,
        B: `mcwfurnitures:cabinet_drawer`,
        D: `#forge:tools/saws`,
        C: `minecraft:${crimap}_stem`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${crimap}_bookshelf_drawer`),
      [
        `ABA`,
        `CDC`,
        `EFE`
      ], {
        A: `gtceu:iron_ring`,
        B: `mcwfurnitures:cabinet_drawer`,
        D: `#forge:tools/saws`,
        C: `minecraft:${crimap}_stem`,
        E: `gtceu:wood_plate`,
        F: `minecraft:bookshelf`
      }
    )
    event.shaped(
      Item.of(
        `mcwfurnitures:${crimap}_lower_bookshelf_drawer`),
      [
        `ABA`,
        `CDC`,
        `EFE`
      ], {
        E: `gtceu:iron_ring`,
        F: `mcwfurnitures:cabinet_drawer`,
        D: `#forge:tools/saws`,
        C: `minecraft:${crimap}_stem`,
        A: `gtceu:wood_plate`,
        B: `minecraft:bookshelf`
      }
    )
    event.shaped(
      Item.of(`2x mcwfurnitures:${crimap}_large_drawer`),
      [
        `ABA`,
        `CDC`,
        `ABA`
      ], {
        A: `gtceu:iron_ring`,
        B: `minecraft:${crimap}_stem`,
        C: `gtceu:wood_plate`,
        D: `mcwfurnitures:cabinet_door`
      }
    )
    event.shaped(
      Item.of(
        `2x mcwfurnitures:${crimap}_lower_triple_drawer`),
      [
        `ABA`,
        `CDC`,
        `DCD`
      ], {
        C: `mcwfurnitures:cabinet_drawer`,
        D: `gtceu:iron_ring`,
        B: `#forge:tools/saws`,
        A: `minecraft:${crimap}_stem`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${crimap}_triple_drawer`),
      [
        `ABA`,
        `BAB`,
        `CDC`
      ], {
        A: `gtceu:iron_ring`,
        B: `mcwfurnitures:cabinet_drawer`,
        D: `#forge:tools/saws`,
        C: `minecraft:${crimap}_stem`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${crimap}_desk`, 2),
      [
        `ABA`,
        `CDC`,
        `E E`
      ], {
        D: `#forge:tools/saws`,
        B: `minecraft:${crimap}_stem`,
        E: `minecraft:${crimap}_fence`,
        A: `gtceu:wood_bolt`,
        C: `gtceu:wood_plate`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${crimap}_covered_desk`, 2),
      [
        `ABA`,
        `CDC`,
        `B B`
      ], {
        D: `#forge:tools/saws`,
        B: `minecraft:${crimap}_stem`,
        A: `gtceu:wood_bolt`,
        C: `gtceu:wood_plate`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${crimap}_modern_desk`),
      [
        `ABA`,
        `BCB`,
        `ABA`
      ], {
        C: `mcwfurnitures:${crimap}_desk`,
        A: `gtceu:wood_screw`,
        B: `#forge:rods/wooden`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${crimap}_table`, 2),
      [
        `ABA`,
        `CDC`,
        `   `
      ], {
        D: `#forge:tools/saws`,
        B: `minecraft:${crimap}_stem`,
        C: `minecraft:${crimap}_fence`,
        A: `gtceu:wood_plate`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${crimap}_end_table`),
      [
        `ABA`,
        `CDE`,
        `ABA`
      ], {
        E: `#forge:tools/saws`,
        C: `#forge:tools/mallets`,
        A: `gtceu:wood_bolt`,
        B: `gtceu:wood_plate`,
        D: `mcwfurnitures:${crimap}_table`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${crimap}_coffee_table`, 2),
      [
        `ABA`,
        `CDC`,
        `E F`
      ], {
        F: `#forge:tools/saws`,
        B: `minecraft:${crimap}_stem`,
        D: `minecraft:${crimap}_fence`,
        E: `#forge:tools/mallets`,
        A: `gtceu:wood_plate`,
        C: `gtceu:wood_bolt`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${crimap}_glass_table`),
      [
        `ABA`,
        `CDE`,
        `AFA`
      ], {
        E: `#forge:tools/saws`,
        C: `#forge:tools/mallets`,
        A: `gtceu:wood_bolt`,
        F: `gtceu:wood_plate`,
        B: `minecraft:glass_pane`,
        D: `mcwfurnitures:${crimap}_table`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${crimap}_chair`),
      [
        `ABC`,
        `DBE`,
        `FFC`
      ], {
        A: `#forge:tools/saws`,
        B: `minecraft:${crimap}_stem`,
        E: `#forge:tools/mallets`,
        F: `minecraft:${crimap}_fence`,
        C: `gtceu:wood_bolt`,
        D: `minecraft:${crimap}_slab`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${crimap}_modern_chair`),
      [
        `ABC`,
        `CCD`,
        `EBE`
      ], {
        A: `#forge:tools/mallets`,
        D: `minecraft:${crimap}_stem`,
        E: `minecraft:${crimap}_fence`,
        B: `gtceu:wood_bolt`,
        C: `minecraft:${crimap}_slab`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${crimap}_striped_chair`),
      [
        `ABC`,
        `DED`,
        ` B `
      ], {
        C: `#forge:tools/screwdrivers`,
        A: `#forge:tools/saws`,
        B: `gtceu:wood_screw`,
        E: `mcwfurnitures:${crimap}_chair`,
        D: `#forge:rods/wooden`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${crimap}_stool_chair`),
      [
        `A B`,
        `CDC`,
        `EFE`
      ], {
        B: `#forge:tools/saws`,
        A: `#forge:tools/mallets`,
        E: `minecraft:${crimap}_fence`,
        F: `minecraft:${crimap}_stem`,
        C: `gtceu:wood_bolt`,
        D: `minecraft:${crimap}_slab`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${crimap}_counter`),
      [
        `ABA`,
        `CDE`,
        `   `
      ], {
        E: `#forge:tools/saws`,
        C: `#forge:tools/mallets`,
        D: `minecraft:${crimap}_stem`,
        A: `gtceu:wood_bolt`,
        B: `minecraft:${crimap}_slab`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${crimap}_drawer_counter`),
      [
        `ABC`,
        `DEF`,
        `GBC`
      ], {
        G: `gtceu:iron_ring`,
        F: `#forge:tools/mallets`,
        E: `mcwfurnitures:${crimap}_counter`,
        B: `gtceu:wood_plate`,
        C: `gtceu:wood_bolt`,
        D: `mcwfurnitures:cabinet_door`,
        A: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${crimap}_drawer_counter`),
      [
        `ABA`,
        `CDC`,
        `EFE`
      ], {
        A: `gtceu:iron_ring`,
        B: `mcwfurnitures:cabinet_drawer`,
        F: `#forge:tools/mallets`,
        D: `mcwfurnitures:${crimap}_counter`,
        C: `gtceu:wood_plate`,
        E: `gtceu:wood_bolt`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${crimap}_drawer_counter`),
      [
        `ABA`,
        `CDC`,
        `EFE`
      ], {
        A: `gtceu:iron_ring`,
        B: `mcwfurnitures:cabinet_drawer`,
        F: `#forge:tools/saws`,
        E: `gtceu:wood_screw`,
        D: `mcwfurnitures:${crimap}_counter`,
        C: `gtceu:wood_plate`
      }
    )
    event.shaped(
      Item.of(
        `mcwfurnitures:${crimap}_double_drawer_counter`),
      [
        `ABA`,
        `CDC`,
        `ABA`
      ], {
        A: `gtceu:iron_ring`,
        B: `mcwfurnitures:cabinet_drawer`,
        D: `mcwfurnitures:${crimap}_counter`,
        C: `gtceu:wood_plate`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${crimap}_cupboard_counter`),
      [
        `ABC`,
        `DEF`,
        `GBC`
      ], {
        G: `gtceu:iron_ring`,
        F: `#forge:tools/saws`,
        C: `gtceu:wood_screw`,
        E: `mcwfurnitures:${crimap}_counter`,
        B: `gtceu:wood_plate`,
        D: `mcwfurnitures:cabinet_door`,
        A: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(`2x mcwfurnitures:${crimap}_kitchen_cabinet`),
      [
        `ABB`,
        `CDE`,
        `FBB`
      ], {
        F: `gtceu:iron_ring`,
        E: `#forge:tools/saws`,
        D: `minecraft:${crimap}_stem`,
        B: `gtceu:wood_plate`,
        C: `mcwfurnitures:cabinet_door`,
        A: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(
        `mcwfurnitures:${crimap}_double_kitchen_cabinet`),
      [
        `ABA`,
        `CDC`,
        `EFE`
      ], {
        B: `#forge:tools/screwdrivers`,
        E: `gtceu:iron_ring`,
        F: `#forge:tools/saws`,
        D: `minecraft:${crimap}_stem`,
        C: `mcwfurnitures:cabinet_door`,
        A: `gtceu:iron_screw`
      }
    )
    event.shaped(
      Item.of(
        `mcwfurnitures:${crimap}_glass_kitchen_cabinet`),
      [
        `ABA`,
        `CDC`,
        `   `
      ], {
        B: `#forge:tools/mallets`,
        A: `gtceu:wood_bolt`,
        C: `minecraft:glass_pane`,
        D: `mcwfurnitures:${crimap}_double_kitchen_cabinet`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${crimap}_kitchen_sink`),
      [
        `ABC`,
        `DED`,
        `FFF`
      ], {
        A: `gtceu:iron_ring`,
        D: `minecraft:${crimap}_stem`,
        B: `gtceu:iron_plate`,
        F: `gtceu:wood_plate`,
        E: `minecraft:cauldron`,
        C: `gtceu:iron_screw`
      }
    )
  });
  colors.forEach(colors => {
    event.shaped(
      Item.of(`mcwfurnitures:${colors}_chaise`),
      [
        '   ',
        'AAA',
        'BCB'
      ], {
        B: 'gtceu:wood_plate',
        C: '#forge:tools/knives',
        A: `minecraft:${colors}_wool`
      }
    )
    event.shaped(
      Item.of(`mcwfurnitures:${colors}_couch`),
      [
        '   ',
        'AAB',
        'BCB'
      ], {
        C: `mcwfurnitures:${colors}_chaise`,
        B: `minecraft:${colors}_wool`,
        A: `minecraft:${colors}_carpet`
      }
    )
  })
  event.shaped(
    Item.of('sereneseasons:season_sensor'),
    [
      '   ',
      ' A ',
      ' B '
    ], {
      B: 'sereneseasons:calendar',
      A: 'minecraft:daylight_detector'
    }
  )
  event.shaped(
    Item.of('cold_sweat:waterskin'),
    [
      'ABA',
      'CA ',
      '   '
    ], {
      A: 'minecraft:leather',
      C: '#forge:tools/knives',
      B: 'minecraft:string'
    }
  )
  event.shaped(
    Item.of('cold_sweat:soulspring_lamp'),
    [
      'ABC',
      'DED',
      ' B '
    ], {
      D: 'gtceu:iron_bolt',
      B: 'gtceu:iron_plate',
      E: 'minecraft:soul_lantern',
      A: '#forge:tools/hammers',
      C: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of('cold_sweat:thermolith'),
    [
      'ABA',
      'CDE',
      'FBG'
    ], {
      D: 'cold_sweat:thermometer',
      E: 'gtceu:red_alloy_plate',
      G: '#forge:tools/screwdrivers',
      C: 'minecraft:comparator',
      B: 'minecraft:terracotta',
      F: '#forge:tools/files',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('cold_sweat:hearth'),
    [
      'ABA',
      'CDE',
      'FGF'
    ], {
      F: 'gtceu:red_alloy_plate',
      A: 'gtceu:iron_bolt',
      C: '#forge:tools/hammers',
      E: '#forge:tools/files',
      B: 'cold_sweat:smokestack',
      D: 'crusty_chunks:blast_furnace_bricks',
      G: 'minecraft:blast_furnace'
    }
  )
  event.shaped(
    Item.of('cold_sweat:boiler'),
    [
      'AAA',
      'ABA',
      'CDC'
    ], {
      A: 'minecraft:stone',
      B: 'coregregation:chisel_with_mortar',
      C: 'minecraft:cobbled_deepslate',
      D: 'minecraft:iron_bars'
    }
  )
  event.shaped(
    Item.of('cold_sweat:icebox'),
    [
      'ABC',
      'DED',
      'FFF'
    ], {
      C: 'gtceu:iron_ring',
      E: '#forge:tools/saws',
      B: 'gtceu:iron_plate',
      D: 'gtceu:wood_plate',
      A: 'gtceu:iron_screw',
      F: 'minecraft:oak_slab'
    }
  )
  event.shaped(
    Item.of('cold_sweat:smokestack'),
    [
      'A A',
      'BCB',
      'A A'
    ], {
      A: 'minecraft:cobblestone_slab',
      C: 'coregregation:chisel_with_mortar',
      B: 'minecraft:cobblestone'
    }
  ).replaceIngredient('coregregation:chisel_with_mortar',
    'rechiseled:chisel')
  event.shaped(
    Item.of('cold_sweat:sewing_table'),
    [
      'ABC',
      'DDD',
      'EFE'
    ], {
      F: 'minecraft:oak_log',
      A: 'gtceu:iron_rod',
      D: 'gtceu:wood_plate',
      B: 'minecraft:red_carpet',
      C: 'minecraft:string',
      E: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('farmersdelight:basket'),
    [
      'ABA',
      'BCB',
      'ABA'
    ], {
      A: 'minecraft:bamboo_planks',
      C: '#forge:tools/saws',
      B: 'farmersdelight:canvas'
    }
  )
  woods.forEach(woods => {
    event.shaped(`farmersdelight:${woods}_cabinet`,
      [
        'BPB',
        'DPD',
        'RPR'
      ], {
        B: 'gtceu:iron_screw',
        P: `minecraft:${woods}_planks`,
        D: 'mcwfurnitures:cabinet_door',
        R: 'gtceu:iron_ring'
      })
  })
  event.shaped(
    Item.of('thinair:safety_lantern'),
    [
      'ABA',
      'CDC',
      '   '
    ], {
      B: 'gtceu:iron_plate',
      D: 'minecraft:lantern',
      A: 'gtceu:steel_screw',
      C: '#gtceu:circuits/ulv'
    }
  )
  bicglass.forEach(bicglass => {
    event.shaped(
      Item.of(`born_in_chaos_v1:${bicglass}_stained_glass`),
      [
        `   `,
        `  A`,
        `B  `
      ], {
        A: `minecraft:${bicglass}_stained_glass`,
        B: `rechiseled:chisel`
      }
    ).keepIngredient('rechiseled:chisel')
    event.shaped(
      Item.of(`minecraft:glass`),
      [
        `   `,
        `  A`,
        `B  `
      ], {
        B: `rechiseled:chisel`,
        A: `born_in_chaos_v1:${bicglass}_stained_glass`
      }
    ).keepIngredient('rechiseled:chisel')
    event.shaped(
      Item.of(
        `born_in_chaos_v1:${bicglass}_stained_glass_panel`,
        2),
      [
        `   `,
        `AB `,
        `   `
      ], {
        A: `#forge:tools/saws`,
        B: `born_in_chaos_v1:${bicglass}_stained_glass`
      }
    ).keepIngredient('rechiseled:chisel')
    event.shaped(
      Item.of(
        `born_in_chaos_v1:${bicglass}_stained_glass_panel`),
      [
        `   `,
        `  A`,
        `B  `
      ], {
        A: `minecraft:glass_pane`,
        B: `rechiseled:chisel`
      }
    ).keepIngredient('rechiseled:chisel')
    event.shaped(
      Item.of(`minecraft:glass_pane`),
      [
        `   `,
        `  A`,
        `B  `
      ], {
        B: `rechiseled:chisel`,
        A: `born_in_chaos_v1:${bicglass}_stained_glass_panel`
      }
    ).keepIngredient('rechiseled:chisel')
  })
  event.shaped(
    Item.of('born_in_chaos_v1:scarlet_stained_glass'),
    [
      '   ',
      '  A',
      'B  '
    ], {
      A: 'minecraft:red_stained_glass',
      B: 'rechiseled:chisel'
    }
  ).keepIngredient('rechiseled:chisel')
  event.shaped(
    Item.of('minecraft:red_stained_glass'),
    [
      '   ',
      '  A',
      'B  '
    ], {
      B: 'rechiseled:chisel',
      A: 'born_in_chaos_v1:scarlet_stained_glass'
    }
  ).keepIngredient('rechiseled:chisel')
  event.shaped(
    Item.of('born_in_chaos_v1:scarlet_stained_glass_panel', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      A: '#forge:tools/saws',
      B: 'born_in_chaos_v1:scarlet_stained_glass'
    }
  ).keepIngredient('rechiseled:chisel')
  event.shaped(
    Item.of('born_in_chaos_v1:scarlet_stained_glass_panel'),
    [
      '   ',
      '  A',
      'B  '
    ], {
      A: 'minecraft:red_stained_glass_pane',
      B: 'rechiseled:chisel'
    }
  ).keepIngredient('rechiseled:chisel')
  event.shaped(
    Item.of('minecraft:red_stained_glass_pane'),
    [
      '   ',
      '  A',
      'B  '
    ], {
      B: 'rechiseled:chisel',
      A: 'born_in_chaos_v1:scarlet_stained_glass_panel'
    }
  ).keepIngredient('rechiseled:chisel')
  event.shaped(
    Item.of('born_in_chaos_v1:black_argillitepressureplate', 2),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      E: '#forge:tools/screwdrivers',
      C: 'born_in_chaos_v1:black_argillite_slab',
      B: '#forge:tools/hammers',
      D: 'gtceu:iron_spring',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:black_argillite_button', 6),
    [
      '   ',
      'AB ',
      '   '
    ], {
      A: '#forge:tools/saws',
      B: 'born_in_chaos_v1:black_argillitepressureplate'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:scorched_planks_slab', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      A: '#forge:tools/saws',
      B: 'born_in_chaos_v1:scorched_planks'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:scorched_planks_fence'),
    [
      'ABA',
      'ABA',
      'ABA'
    ], {
      B: '#forge:rods/wooden',
      A: 'born_in_chaos_v1:scorched_planks'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:scorched_planks_fence_gate'),
    [
      'A A',
      'BCB',
      'BCB'
    ], {
      A: 'minecraft:flint',
      B: '#forge:rods/wooden',
      C: 'born_in_chaos_v1:scorched_planks'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:scorched_planks_fence_gate', 2),
    [
      'A A',
      'BCB',
      'BCB'
    ], {
      B: '#forge:rods/wooden',
      C: 'born_in_chaos_v1:scorched_planks',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:scorched_planks_pressure_plates',
      2),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      E: '#forge:tools/screwdrivers',
      B: '#forge:tools/mallets',
      A: 'gtceu:wood_bolt',
      D: 'gtceu:iron_spring',
      C: 'born_in_chaos_v1:scorched_planks_slab'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:scorched_planks_button', 6),
    [
      '   ',
      'AB ',
      '   '
    ], {
      B: 'born_in_chaos_v1:scorched_planks_pressure_plates',
      A: '#forge:tools/saws'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:scorched_planks_trapdoor'),
    [
      'ABC',
      'BDB',
      'CBA'
    ], {
      D: '#forge:tools/screwdrivers',
      A: 'gtceu:iron_bolt',
      C: '#forge:rods/wooden',
      B: 'born_in_chaos_v1:scorched_planks'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:scorched_planks_trapdoor', 2),
    [
      'ABC',
      'BDB',
      'CBA'
    ], {
      D: '#forge:tools/screwdrivers',
      A: 'gtceu:steel_bolt',
      C: '#forge:rods/wooden',
      B: 'born_in_chaos_v1:scorched_planks'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:scorched_planks_door'),
    [
      'ABC',
      'ADE',
      'AAF'
    ], {
      C: '#forge:tools/screwdrivers',
      D: 'gtceu:iron_ring',
      F: '#forge:tools/saws',
      B: 'born_in_chaos_v1:scorched_planks_trapdoor',
      A: 'born_in_chaos_v1:scorched_planks',
      E: 'gtceu:iron_screw'
    }
  )
  event.shapeless(
    Item.of('born_in_chaos_v1:dark_metal_block'),
    [
      'coregregation:dark_metal_block'
    ]
  )
  event.shapeless(
    Item.of('coregregation:dark_metal_block'),
    [
      'born_in_chaos_v1:dark_metal_block'
    ]
  )
  event.shaped(
    Item.of('born_in_chaos_v1:dark_grid', 16),
    [
      ' A ',
      'BBB',
      'BBB'
    ], {
      B: 'coregregation:dark_metal_rod',
      A: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:argillite_lamp'),
    [
      'AAA',
      'ABA',
      'ACA'
    ], {
      B: 'minecraft:glowstone_dust',
      A: 'minecraft:glass_pane',
      C: 'born_in_chaos_v1:black_argillite'
    }
  )
  event.shaped(
    Item.of('architects_palette:wardstone_lamp'),
    [
      'AAA',
      'ABA',
      'ACA'
    ], {
      B: 'minecraft:glowstone_dust',
      C: 'architects_palette:wardstone',
      A: 'minecraft:glass_pane'
    }
  )
  event.shaped(
    Item.of('architects_palette:algal_lamp'),
    [
      'AAA',
      'ABA',
      'ACA'
    ], {
      B: 'minecraft:glowstone_dust',
      A: 'minecraft:glass_pane',
      C: 'architects_palette:algal_bricks'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:dark_stained_glass'),
    [
      '   ',
      '  A',
      'B  '
    ], {
      A: 'minecraft:glass',
      B: 'rechiseled:chisel'
    }
  ).keepIngredient('rechiseled:chisel')
  event.shaped(
    Item.of('minecraft:glass'),
    [
      '   ',
      '  A',
      'B  '
    ], {
      B: 'rechiseled:chisel',
      A: 'born_in_chaos_v1:dark_stained_glass'
    }
  ).keepIngredient('rechiseled:chisel')
  event.shaped(
    Item.of('born_in_chaos_v1:dark_stained_glass_panel', 2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      A: '#forge:tools/saws',
      B: 'born_in_chaos_v1:dark_stained_glass'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:dark_stained_glass_panel'),
    [
      '   ',
      '  A',
      'B  '
    ], {
      A: 'minecraft:glass_pane',
      B: 'rechiseled:chisel'
    }
  ).keepIngredient('rechiseled:chisel')
  event.shaped(
    Item.of('minecraft:glass_pane'),
    [
      '   ',
      '  A',
      'B  '
    ], {
      B: 'rechiseled:chisel',
      A: 'born_in_chaos_v1:dark_stained_glass_panel'
    }
  ).keepIngredient('rechiseled:chisel')





//sky stone

    const skystoneblocks = [
        "sky_stone",
        "smooth_sky_stone",
    ]

    //fuck ae2 sky stone ids
    const skystone = [
        "sky_stone_brick",
        "sky_stone_small_brick",
    ]

    event.shaped(
            Item.of('ae2:smooth_sky_stone_block'),
            [
                    'A  ',
                    ' B ',
                    '   '
            ],
            {
                    A: 'ae2:sky_stone_block',
                    B: 'rechiseled:chisel'
            }
    )
    event.shaped(
            Item.of('ae2:sky_stone_brick'),
            [
                    ' A ',
                    ' B ',
                    '   '
            ],
            {
                    A: 'ae2:sky_stone_block',
                    B: 'rechiseled:chisel'
            }
    )
    event.shaped(
            Item.of('ae2:smooth_sky_stone_chest'),
            [
                    'AAA',
                    'ABA',
                    'AAA'
            ],
            {
                    B: 'ironchest:copper_chest',
                    A: 'ae2:sky_stone_block'
            }
    )
    event.shaped(
            Item.of('ae2:smooth_sky_stone_chest'),
            [
                    'AAA',
                    'ABA',
                    'AAA'
            ],
            {
                    B: 'ironchest:copper_chest',
                    A: 'ae2:smooth_sky_stone_block'
            }
    )
    event.shaped(
            Item.of('ae2:sky_stone_small_brick'),
            [
                    '   ',
                    ' A ',
                    '  B'
            ],
            {
                    B: 'ae2:sky_stone_block',
                    A: 'rechiseled:chisel'
            }
    )


    skystoneblocks.forEach(skystone => {
        event.shaped(`4x ae2:${skystone}_stairs`, [
                    'S  ',
                    'SS ',
                    'SSS'
            ], 
            {
                    S: `ae2:${skystone}_block`,
            })
        event.shaped(`6x ae2:${skystone}_wall`, [
                    '   ',
                    'SSS',
                    'SSS'
            ], 
            {
                    S: `ae2:${skystone}_block`,
            })
        event.shaped(`6x ae2:${skystone}_slab`, [
                    '   ',
                    'SSS',
                    '   '
            ], 
            {
                    S: `ae2:${skystone}_block`,
            })



        event.recipes.gtceu.cutter(`cheap_${skystone}_slab_water`)
            .itemInputs(`ae2:${skystone}_block`)
            .inputFluids(Fluid.of("water", 4))
            .itemOutputs(`2x ae2:${skystone}_slab`)
            .EUt(8)
            .duration(4 * 20);
        event.recipes.gtceu.cutter(`cheap_${skystone}_slab_distilled_water`)
            .itemInputs(`ae2:${skystone}_block`)
            .inputFluids(Fluid.of("gtceu:distilled_water", 3))
            .itemOutputs(`2x ae2:${skystone}_slab`)
            .EUt(8)
            .duration(3 * 20);
        event.recipes.gtceu.cutter(`cheap_${skystone}_slab_lubricant`)
            .itemInputs(`ae2:${skystone}_block`)
            .inputFluids(Fluid.of("gtceu:lubricant", 1))
            .itemOutputs(`2x ae2:${skystone}_slab`)
            .EUt(8)
            .duration(2 * 20); 

        event.recipes.gtceu.assembler(`cheap_${skystone}_stairs`)
            .itemInputs(`3x ae2:${skystone}_block`)
            .itemOutputs(`4x ae2:${skystone}_stairs`)
            .circuit(7)
            .EUt(8)
            .duration(4 * 20);
        event.recipes.gtceu.assembler(`cheap_${skystone}_wall`)
            .itemInputs(`ae2:${skystone}_block`)
            .itemOutputs(`ae2:${skystone}_wall`)
            .circuit(13)
            .EUt(8)
            .duration(5 * 20);

        event.recipes.gtceu.macerator(`macerate_${skystone}_block`)
            .itemInputs(`ae2:${skystone}_block`)
            .itemOutputs("coregregation:sky_stone_dust")
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
            .duration(4.9 * 20);
        event.recipes.gtceu.macerator(`macerate_${skystone}_slab`)
            .itemInputs(`ae2:${skystone}_slab`)
            .itemOutputs("2x coregregation:small_sky_stone_dust")
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
            .duration(2.45 * 20);
        event.recipes.gtceu.macerator(`macerate_${skystone}_wall`)
            .itemInputs(`ae2:${skystone}_wall`)
            .itemOutputs("coregregation:sky_stone_dust")
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
            .duration(4.9 * 20);
        event.recipes.gtceu.macerator(`macerate_${skystone}_stairs`)
            .itemInputs(`ae2:${skystone}_stairs`)
            .itemOutputs("3x coregregation:sky_stone_dust")
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
            .duration(4.9 * 20);
    });

    skystone.forEach(skystonebrick => {
        event.shaped(`4x ae2:${skystonebrick}_stairs`, [
                    'S  ',
                    'SS ',
                    'SSS'
            ], 
            {
                    S: `ae2:${skystonebrick}`,
            })
        event.shaped(`6x ae2:${skystonebrick}_wall`, [
                    '   ',
                    'SSS',
                    'SSS'
            ], 
            {
                    S: `ae2:${skystonebrick}`,
            })
        event.shaped(`6x ae2:${skystonebrick}_slab`, [
                    '   ',
                    'SSS',
                    '   '
            ], 
            {
                    S: `ae2:${skystonebrick}`,
            })



        event.recipes.gtceu.cutter(`cheap_${skystonebrick}_slab_water`)
            .itemInputs(`ae2:${skystonebrick}`)
            .inputFluids(Fluid.of("water", 4))
            .itemOutputs(`2x ae2:${skystonebrick}_slab`)
            .EUt(8)
            .duration(4 * 20);
        event.recipes.gtceu.cutter(`cheap_${skystonebrick}_slab_distilled_water`)
            .itemInputs(`ae2:${skystonebrick}`)
            .inputFluids(Fluid.of("gtceu:distilled_water", 3))
            .itemOutputs(`2x ae2:${skystonebrick}_slab`)
            .EUt(8)
            .duration(3 * 20);
        event.recipes.gtceu.cutter(`cheap_${skystonebrick}_slab_lubricant`)
            .itemInputs(`ae2:${skystonebrick}`)
            .inputFluids(Fluid.of("gtceu:lubricant", 1))
            .itemOutputs(`2x ae2:${skystonebrick}_slab`)
            .EUt(8)
            .duration(2 * 20); 

        event.recipes.gtceu.assembler(`cheap_${skystonebrick}_stairs`)
            .itemInputs(`3x ae2:${skystonebrick}`)
            .itemOutputs(`4x ae2:${skystonebrick}_stairs`)
            .circuit(7)
            .EUt(8)
            .duration(4 * 20);
        event.recipes.gtceu.assembler(`cheap_${skystonebrick}_wall`)
            .itemInputs(`ae2:${skystonebrick}`)
            .itemOutputs(`ae2:${skystonebrick}_wall`)
            .circuit(13)
            .EUt(8)
            .duration(5 * 20);

        event.recipes.gtceu.macerator(`macerate_${skystonebrick}`)
            .itemInputs(`ae2:${skystonebrick}`)
            .itemOutputs("coregregation:sky_stone_dust")
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
            .duration(4.9 * 20);
        event.recipes.gtceu.macerator(`macerate_${skystonebrick}_slab`)
            .itemInputs(`ae2:${skystonebrick}_slab`)
            .itemOutputs("2x coregregation:small_sky_stone_dust")
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
            .duration(2.45 * 20);
        event.recipes.gtceu.macerator(`macerate_${skystonebrick}_wall`)
            .itemInputs(`ae2:${skystonebrick}_wall`)
            .itemOutputs("coregregation:sky_stone_dust")
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
            .duration(4.9 * 20);
        event.recipes.gtceu.macerator(`macerate_${skystonebrick}_stairs`)
            .itemInputs(`ae2:${skystonebrick}_stairs`)
            .itemOutputs("3x coregregation:sky_stone_dust")
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
            .duration(4.9 * 20);
    });




















});