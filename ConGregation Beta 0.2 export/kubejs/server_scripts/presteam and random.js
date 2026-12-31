//i really tried to organize stuff here to the best of my abilities, im sorry if i havent done a good job!

ServerEvents.recipes(event => {



    //useful arrays

    const vanillaWoods = ["oak", "spruce", "acacia", "birch", "jungle", "dark_oak", "crimson", "warped", "cherry", "mangrove"];

  //presteam

    event.shaped(
      'coregregation:flint_saw_head',
      [
        'AB ',
        'B  ',
        '   '
      ], {
        A: 'minecraft:flint',
        B: 'coregregation:flint_shard'
      }),
   event.shaped('coregregation:flint_saw',
      [
        'AB ',
        '   ',
        '   '
      ], {
        A: 'coregregation:flint_saw_head',
        B: '#forge:rods/wooden'
      }),

  event.shapeless(
    Item.of('rechiseled:chisel'),
    [
      'coregregation:chisel_with_mortar'
    ]
  )





  



  event.shaped(
    'gtceu:andesite_dust',
    [
      ' A ',
      ' B ',
      '   '
    ], {
      B: '#forge:tools/mortars',
      A: 'minecraft:andesite'
    });
  event.shaped(
      'coregregation:andesite_alloy_dust',
      [
        '   ',
        'ABW',
        '   '
      ], {
        B: '#forge:tools/mortars',
        A: 'gtceu:tiny_andesite_dust',
        W: 'gtceu:wrought_iron_dust'
      }),
    event.shaped(
      'minecraft:crafting_table',
      [
        'AB ',
        'CC ',
        '   '
      ], {
        A: 'coregregation:flint_saw',
        B: Item.of(
            'gtceu:wood_mallet')
          .ignoreNBT(),
        C: '#minecraft:planks'
      }).damageIngredient(
      'gtceu:wood_mallet', '99999')
    .damageIngredient(
      'coregregation:flint_saw', '99999') 

  event.shaped(
    Item.of(
      'metalbarrels:iron_barrel'),
    [
      'AAA',
      'CDC',
      'AAA'
    ], {
      A: 'gtceu:double_iron_plate',
      D: '#chipped:barrel',
      C: 'coregregation:andesite_alloy_screw'
    }
  )
  event.shaped(
    Item.of(
      'metalbarrels:copper_barrel'
      ),
    [
      'AAA',
      'CDC',
      'AAA'
    ], {
      A: 'gtceu:double_copper_plate',
      D: '#chipped:barrel',
      C: 'gtceu:wrought_iron_screw'
    }
  )
  event.shaped(
    Item.of(
      'metalbarrels:gold_barrel'),
    [
      'AAA',
      'CDC',
      'AAA'
    ], {
      D: 'metalbarrels:iron_barrel',
      C: 'gtceu:steel_screw',
      A: 'gtceu:double_gold_plate'
    }
  )
  event.shaped(
    Item.of(
      'metalbarrels:diamond_barrel'
      ),
    [
      'AAA',
      'CDC',
      'AAA'
    ], {
      D: 'metalbarrels:gold_barrel',
      C: 'gtceu:aluminium_screw',
      A: 'coregregation:double_diamond_plate',
    }
  )
  event.shaped(
    Item.of(
      'metalbarrels:obsidian_barrel'
      ),
    [
      'AAA',
      'BCB',
      'AAA'
    ], {
      A: 'gtceu:dense_obsidian_plate',
      B: 'gtceu:stainless_steel_screw',
      C: 'metalbarrels:diamond_barrel'
    }
  )
  event.shaped(
    Item.of(
      'metalbarrels:wood_to_iron'
      ),
    [
      'AAA',
      'CDC',
      'AAA'
    ], {
      A: 'gtceu:double_iron_plate',
      C: 'coregregation:andesite_alloy_screw',
      D: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of(
      'metalbarrels:copper_to_iron'
      ),
    [
      'AAA',
      'CDC',
      'AAA'
    ], {
      A: 'gtceu:double_iron_plate',
      C: 'coregregation:andesite_alloy_screw',
      D: "gtceu:copper_plate"
    }
  )
  event.shaped(
    Item.of(
      'metalbarrels:wood_to_copper'
      ),
    [
      'AAA',
      'CDC',
      'AAA'
    ], {
      A: 'gtceu:double_copper_plate',
      C: 'coregregation:andesite_alloy_screw',
      D: 'gtceu:wood_plate'
    }
  )
  event.shaped(
    Item.of(
      'metalbarrels:iron_to_gold'
      ),
    [
      'AAA',
      'CDC',
      'AAA'
    ], {
      D: "gtceu:iron_plate",
      C: 'gtceu:steel_screw',
      A: 'gtceu:double_gold_plate'
    }
  )
  event.shaped(
    Item.of(
      'metalbarrels:gold_to_diamond'
      ),
    [
      'AAA',
      'CDC',
      'AAA'
    ], {
      C: 'gtceu:aluminium_screw',
      A: 'coregregation:double_diamond_plate',
      D: "gtceu:gold_plate"
    }
  )
  event.shaped(
    Item.of(
      'metalbarrels:diamond_to_obsidian'
      ),
    [
      'AAA',
      'BCB',
      'AAA'
    ], {
      A: 'gtceu:dense_obsidian_plate',
      B: 'gtceu:stainless_steel_screw',
      C: "gtceu:diamond_plate"
    }
  )
  event.shaped('gtceu:wood_mallet',
    [
      ' A ',
      'B  ',
      '   '
    ], {
      A: '#minecraft:logs',
      B: '#forge:rods/wooden'
    })
  event.shaped(
    '3x minecraft:bone_meal',
    [
      ' B ',
      ' M ',
      '   '
    ], {
      M: '#forge:tools/mortars',
      B: 'minecraft:bone'
    })
  event.shaped('minecraft:furnace',
    [
      'AAA',
      'ABA',
      'CCC'
    ], {
      A: '#forge:cobblestone',
      B: 'minecraft:flint',
      C: 'minecraft:iron_ingot'
    })
  event.shaped(
    '4x gtceu:wood_plate',
    [
      'A  ',
      ' B ',
      '   '
    ], {
      A: '#forge:tools/saws',
      B: '#minecraft:planks'
    }).damageIngredient(
    '#forge:tools/saws', '4')
  event.shaped(
    '2x gtceu:treated_wood_plate',
    [
      'A  ',
      ' B ',
      '   '
    ], {
      A: '#forge:tools/saws',
      B: 'gtceu:treated_wood_planks'
    }).damageIngredient(
    '#forge:tools/saws', '10')
  event.shaped(
    'gtceu:treated_wood_dust',
    [
      ' A ',
      ' B ',
      '   '
    ], {
      A: 'gtceu:treated_wood_planks',
      B: '#forge:tools/mortars'
    })
  event.shaped(
    'create:empty_blaze_burner',
    [
      'AAA',
      'B B',
      'DCE'
    ], {
      A: 'gtceu:wrought_iron_plate',
      B: 'gtceu:wrought_iron_rod',
      C: '#forge:netherrack',
      D: '#forge:tools/hammers',
      E: '#forge:tools/files'
    })
  event.shapeless('minecraft:flint',
    [
      '3x minecraft:gravel'
    ])
 
  event.shaped('thinair:respirator',
    [
      'DAD',
      'BCB',
      'BEB'
    ], {
      A: '#forge:tools/knives',
      B: 'gtceu:iron_plate',
      C: 'gtceu:face_mask',
      D: 'gtceu:sticky_resin',
      E: 'gtceu:charcoal_dust'
    }).damageIngredient(
    '#forge:tools/knives', '1')
  event.shapeless(
    Item.of('coregregation:stone_brick',
      4),
    [
      'minecraft:stone',
      'rechiseled:chisel'
    ]
  ).keepIngredient(
    'rechiseled:chisel')
  event.shaped(
    '2x minecraft:mud_bricks', [
      'AAA',
      'ABA',
      'AAA'
    ], {
      A: 'coregregation:mud_brick',
      B: 'coregregation:chisel_with_mortar'
    }).replaceIngredient(
    'coregregation:chisel_with_mortar',
    'rechiseled:chisel')
  event.shaped(
    '2x minecraft:stone_bricks', [
      'AAA',
      'ABA',
      'AAA'
    ], {
      A: 'coregregation:stone_brick',
      B: 'coregregation:chisel_with_mortar'
    }).replaceIngredient(
    'coregregation:chisel_with_mortar',
    'rechiseled:chisel')
  event.shaped(
    Item.of('coregregation:oven'),
    [
      'AAA',
      'ABA',
      'CCC'
    ], {
      C: 'minecraft:bricks',
      B: 'coregregation:chisel_with_mortar',
      A: 'minecraft:stone_bricks'
    }
  ).replaceIngredient(
    'coregregation:chisel_with_mortar',
    'rechiseled:chisel')

  //water recipes

  event.shapeless(
    Item.of("minecraft:mud"),
    [
      "thirst:terracotta_water_bowl", "minecraft:dirt"
    ]
  ).replaceIngredient("thirst:terracotta_water_bowl", "thirst:terracotta_bowl")

  event.shapeless(
    Item.of("4x minecraft:mud"),
    [
      ["minecraft:water_bucket", Item.of('ceramicbucket:ceramic_bucket','{Fluid:{Amount:1000,FluidName:"minecraft:water"}}').weakNBT(),], "4x minecraft:dirt"
    ]
  )
  event.shapeless(
    Item.of("minecraft:mud"),
    [
      "2x coregregation:fresh_water", "minecraft:dirt"
    ]
  )

  event.shaped(
    'coregregation:chisel_with_mortar', [
      'ABC',
      'DEF',
      '   '
    ], {
      A: '#chipped:sand',
      F: 'rechiseled:chisel',
      B: 'gtceu:andesite_dust',
      C: 'gtceu:clay_dust',
      D: ['minecraft:water_bucket',
        Item.of('ceramicbucket:ceramic_bucket','{Fluid:{Amount:1000,FluidName:"minecraft:water"}}').weakNBT(),
      ],
      E: '#forge:tools/mortars',
    })
  event.shaped(
    'coregregation:chisel_with_mortar', [
      'ABC',
      'fEF',
      'fff'
    ], {
      A: '#chipped:sand',
      F: 'rechiseled:chisel',
      B: 'gtceu:andesite_dust',
      C: 'gtceu:clay_dust',
      f: "coregregation:fresh_water",
      E: '#forge:tools/mortars',
    })

  event.shaped('3x minecraft:paper',
    [
      ' M ',
      'CCC',
      ' W '
    ], {
      M: '#forge:tools/mallets',
      C: 'gtceu:paper_dust',
      W: ['minecraft:water_bucket',
        Item
        .of(
          'ceramicbucket:ceramic_bucket',
          '{Fluid:{Amount:1000,FluidName:"minecraft:water"}}'
          )
        .weakNBT(),
      ],
    })
  event.shaped('3x minecraft:paper',
    [
      'WMW',
      'CCC',
      'W W'
    ], {
      M: '#forge:tools/mallets',
      C: 'gtceu:paper_dust',
      W: "coregregation:fresh_water"
    })
  event.shaped('tconstruct:grout',
    [
      'CCS',
      'WMs',
      'GGs'
    ], {
      M: '#forge:tools/mortars',
      S: 'gtceu:andesite_dust',
      W: ['minecraft:water_bucket',
        Item
        .of(
          'ceramicbucket:ceramic_bucket',
          '{Fluid:{Amount:1000,FluidName:"minecraft:water"}}'
          )
        .weakNBT(),
      ],
      C: 'gtceu:clay_dust',
      s: "#forge:sand",
      G: "#forge:gravel"
    })




  event.shaped(
    '2x gtceu:coke_oven_bricks', [
      'AAA',
      'ABA',
      'AAA'
    ], {
      A: 'gtceu:coke_oven_brick',
      B: 'coregregation:chisel_with_mortar'
    }).replaceIngredient(
    'coregregation:chisel_with_mortar',
    'rechiseled:chisel')
  event.shaped(
    '4x coregregation:mud_brick',
    [
      'AB ',
      '   ',
      '   '
    ], {
      A: 'minecraft:packed_mud',
      B: 'gtceu:brick_wooden_form'
    })
  event.shaped('gtceu:coke_oven',
    [
      'ABA',
      'BCB',
      'ABA'
    ], {
      A: 'gtceu:coke_oven_bricks',
      B: 'gtceu:wrought_iron_plate',
      C: "#forge:tools/wrenches"
    })
  event.shaped('minecraft:glass',
    [
      'C  ',
      ' B ',
      '   '
    ], {
      B: 'tconstruct:clear_glass',
      C: "#forge:tools/files"
    })
  event.shaped(
    '2x tconstruct:clear_glass_pane',
    [
      '   ',
      'SB ',
      '   '
    ], {
      B: 'tconstruct:clear_glass',
      S: "#forge:tools/saws"
    })
  event.shaped(
    '2x tconstruct:soul_glass_pane',
    [
      '   ',
      'SB ',
      '   '
    ], {
      B: 'tconstruct:soul_glass',
      S: "#forge:tools/saws"
    })
  event.shaped(
    '2x tconstruct:obsidian_pane',
    [
      '   ',
      'SB ',
      '   '
    ], {
      B: '#chipped:obsidian',
      S: "#forge:tools/saws"
    })
  event.shaped('rechiseled:chisel',
    [
      'FSP',
      'NP ',
      'INH'
    ], {
      F: '#forge:tools/files',
      S: '#forge:tools/screwdrivers',
      P: 'gtceu:iron_plate',
      N: 'gtceu:iron_screw',
      I: '#forge:rods/wooden',
      H: '#forge:tools/hammers'
    })
  event.recipes.create
    .sandpaper_polishing(
      'minecraft:diamond',
      'gtceu:raw_diamond')










  //containere(containers)
  event.shaped(
    'ironchest:copper_chest',
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      A: 'gtceu:wrought_iron_screw',
      B: 'gtceu:double_copper_plate',
      C: 'minecraft:chest',
      D: '#forge:tools/hammers',
      E: '#forge:tools/screwdrivers'
    })
  event.shaped('minecraft:chest',
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      A: 'gtceu:iron_screw',
      B: 'gtceu:wood_plate',
      C: 'gtceu:iron_plate',
      D: '#forge:tools/hammers',
      E: '#forge:tools/screwdrivers'
    })
  event.shaped('gtceu:wood_crate',
    [
      'SPS',
      'PTP',
      'SPS'
    ], {
      S: 'gtceu:iron_screw',
      P: 'gtceu:wood_plate',
      T: '#forge:tools/wrenches'
    })



    //funcstorage
    vanillaWoods.forEach(vanillaWoods => {
        //vanilla woods
    event.shaped(`functionalstorage:${vanillaWoods}_1`,
    [
      'ABA',
      'PCP',
      'DBE'
    ], {
      A: 'gtceu:iron_screw',
      B: `minecraft:${vanillaWoods}_planks`,
      C: 'minecraft:chest',
      D: '#forge:tools/mallets',
      E: '#forge:tools/screwdrivers',
      P: 'gtceu:wood_plate'
    })
    event.shaped(`2x functionalstorage:${vanillaWoods}_2`,
    [
      'ACA',
      'PBP',
      'DCE'         
    ], {
      A: 'gtceu:iron_screw',
      B: `minecraft:${vanillaWoods}_planks`,
      C: 'minecraft:chest',
      D: '#forge:tools/mallets',
      E: '#forge:tools/screwdrivers',
      P: 'gtceu:wood_plate'
    })
    event.shaped(`4x functionalstorage:${vanillaWoods}_4`,
    [
      'ACA',
      'CBC',
      'DCE'
    ], {
      A: 'gtceu:iron_screw',
      B: `minecraft:${vanillaWoods}_planks`,
      C: 'minecraft:chest',
      D: '#forge:tools/mallets',
      E: '#forge:tools/screwdrivers'
    })
    });

        //gtceu drawers

    
    event.shaped("functionalstorage:rubber_1",
    [
      "ABA",
      "PCP",
      "DBE"
    ], {
      A: "gtceu:iron_screw",
      B: "gtceu:rubber_planks",
      C: "minecraft:chest",
      D: "#forge:tools/mallets",
      E: "#forge:tools/screwdrivers",
      P: "gtceu:wood_plate"
    })
    event.shaped("2x functionalstorage:rubber_2",
    [
      "ACA",
      "PBP",
      "DCE"         
    ], {
      A: "gtceu:iron_screw",
      B: "gtceu:rubber_planks",
      C: "minecraft:chest",
      D: "#forge:tools/mallets",
      E: "#forge:tools/screwdrivers",
      P: "gtceu:wood_plate"
    })
    event.shaped("4x functionalstorage:rubber_4",
    [
      "ACA",
      "CBC",
      "DCE"
    ], {
      A: "gtceu:iron_screw",
      B: "gtceu:rubber_planks",
      C: "minecraft:chest",
      D: "#forge:tools/mallets",
      E: "#forge:tools/screwdrivers"
    })

    event.shaped("functionalstorage:treated_1",
    [
      "ABA",
      "PCP",
      "DBE"
    ], {
      A: "gtceu:iron_screw",
      B: "gtceu:treated_wood_planks",
      C: "minecraft:chest",
      D: "#forge:tools/mallets",
      E: "#forge:tools/screwdrivers",
      P: "gtceu:wood_plate"
    })
    event.shaped("2x functionalstorage:treated_2",
    [
      "ACA",
      "PBP",
      "DCE"         
    ], {
      A: "gtceu:iron_screw",
      B: "gtceu:treated_wood_planks",
      C: "minecraft:chest",
      D: "#forge:tools/mallets",
      E: "#forge:tools/screwdrivers",
      P: "gtceu:wood_plate"
    })
    event.shaped("4x functionalstorage:treated_4",
    [
      "ACA",
      "CBC",
      "DCE"
    ], {
      A: "gtceu:iron_screw",
      B: "gtceu:treated_wood_planks",
      C: "minecraft:chest",
      D: "#forge:tools/mallets",
      E: "#forge:tools/screwdrivers"
    })



  event.shaped(
    Item.of(
      'functionalstorage:compacting_framed_drawer'
      ),
    [
      'AAA',
      'ABA',
      'AAA'
    ], {
      A: 'gtceu:iron_rod',
      B: 'functionalstorage:compacting_drawer'
    }
  )
  event.shaped(
    Item.of(
      'functionalstorage:framed_storage_controller'
      ),
    [
      'AAA',
      'ABA',
      'AAA'
    ], {
      A: 'gtceu:iron_rod',
      B: 'functionalstorage:storage_controller'
    }
  )
  event.shaped(
    Item.of(
      'functionalstorage:framed_controller_extension'
      ),
    [
      'AAA',
      'ABA',
      'AAA'
    ], {
      B: 'functionalstorage:controller_extension',
      A: 'gtceu:iron_rod'
    }
  )
  event.shaped(
    Item.of(
      'functionalstorage:framed_simple_compacting_drawer'
      ),
    [
      'AAA',
      'ABA',
      'AAA'
    ], {
      A: 'gtceu:iron_rod',
      B: 'functionalstorage:simple_compacting_drawer'
    }
  )
  event.shaped(
    Item.of(
      'functionalstorage:compacting_drawer'
      ),
    [
      'ABA',
      'CDC',
      'ABA'
    ], {
      C: 'gtceu:lv_electric_piston',
      D: "#congregation:4x_drawers",
      A: 'gtceu:steel_screw',
      B: 'gtceu:steel_plate'
    }
  )
  event.shaped(
    Item.of(
      'functionalstorage:storage_controller'
      ),
    [
      'ABA',
      'CDE',
      'FBF'
    ], {
      D: 'gtceu:mv_machine_hull',
      A: 'gtceu:steel_screw',
      C: 'gtceu:mv_emitter',
      E: 'gtceu:mv_sensor',
      B: '#gtceu:circuits/mv',
      F: 'gtceu:copper_single_cable'
    }
  )
  event.shaped(
    Item.of(
      'functionalstorage:controller_extension'
      ),
    [
      'ABA',
      'CDC',
      'EFE'
    ], {
      D: 'gtceu:mv_machine_hull',
      A: 'gtceu:steel_screw',
      F: 'gtceu:mv_emitter',
      B: 'gtceu:mv_sensor',
      C: '#gtceu:circuits/mv',
      E: 'gtceu:copper_single_cable'
    }
  )
  event.shaped(
    Item.of(
      'functionalstorage:linking_tool'
      ),
    [
      'ABA',
      'CDC',
      ' E '
    ], {
      E: '#forge:tools/screwdrivers',
      B: 'gtceu:gold_spring',
      A: 'gtceu:steel_screw',
      D: '#gtceu:circuits/mv',
      C: 'gtceu:diamond_rod'
    }
  )
  event.shaped(
    Item.of(
      'functionalstorage:configuration_tool'
      ),
    [
      'ABA',
      'CDC',
      ' E '
    ], {
      B: 'gtceu:gold_spring',
      E: '#forge:tools/screwdrivers',
      C: 'minecraft:emerald',
      D: '#gtceu:circuits/ulv',
      A: 'gtceu:bronze_screw'
    }
  )
  event.shaped(
    Item.of(
      'functionalstorage:copper_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'ABA'
    ], {
      D: 'gtceu:copper_plate',
      A: 'gtceu:double_steel_plate',
      B: 'gtceu:small_steel_gear',
      C: 'minecraft:piston'
    }
  )
  event.shaped(
    Item.of(
      'functionalstorage:gold_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'ABA'
    ], {
      B: 'gtceu:small_aluminium_gear',
      A: 'gtceu:double_aluminium_plate',
      D: 'gtceu:gold_plate',
      C: 'gtceu:mv_electric_piston'
    }
  )
  event.shaped(
    Item.of(
      'functionalstorage:diamond_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'ABA'
    ], {
      C: 'gtceu:hv_electric_piston',
      B: 'gtceu:small_stainless_steel_gear',
      A: 'gtceu:double_stainless_steel_plate',
      D: 'gtceu:diamond_plate'
    }
  )
  event.shaped(
    Item.of(
      'functionalstorage:iron_downgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      E: '#forge:tools/screwdrivers',
      D: 'gtceu:iron_plate',
      A: 'gtceu:bronze_screw',
      C: 'gtceu:small_bronze_gear',
      B: 'minecraft:piston'
    }
  )
  event.shaped(
    Item.of(
      'functionalstorage:simple_compacting_drawer'
      ),
    [
      'ABA',
      'CDC',
      'ABA'
    ], {
      B: 'gtceu:bronze_gear',
      D: "#congregation:2x_drawers",
      A: 'gtceu:wrought_iron_screw',
      C: 'minecraft:piston'
    }
  )
  event.shaped(
    Item.of(
      'functionalstorage:puller_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'ABA'
    ], {
      A: 'gtceu:aluminium_screw',
      C: 'gtceu:mv_conveyor_module',
      D: 'sophisticatedbackpacks:upgrade_base',
      B: 'gtceu:copper_single_cable'
    }
  )
  event.shaped(
    Item.of(
      'functionalstorage:pusher_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'ABA'
    ], {
      A: 'gtceu:aluminium_screw',
      B: 'gtceu:mv_conveyor_module',
      D: 'sophisticatedbackpacks:upgrade_base',
      C: 'gtceu:copper_single_cable'
    }
  )
  event.shaped(
    Item.of(
      'functionalstorage:void_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'ABA'
    ], {
      B: 'gtceu:small_steel_gear',
      D: 'sophisticatedbackpacks:upgrade_base',
      A: 'gtceu:steel_screw',
      C: 'gtceu:ender_pearl_plate'
    }
  )
  event.shaped(
    Item.of(
      'functionalstorage:redstone_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      B: 'gtceu:red_alloy_plate',
      E: 'create:stockpile_switch',
      C: 'gtceu:small_red_alloy_spring',
      D: 'sophisticatedbackpacks:upgrade_base',
      A: 'gtceu:steel_screw'
    }
  )
  event.shaped(
    Item.of(
      'farm_and_charm:supply_cart'
      ),
    [
      'ABA',
      'CDC',
      'ECE'
    ], {
      D: 'createbigcannons:pair_of_cannon_wheels',
      A: 'gtceu:steel_plate',
      E: 'gtceu:steel_rod',
      B: 'minecraft:chest',
      C: 'gtceu:wood_plate'
    }
  )


  
  event.shaped('minecraft:barrel',
    [
      'LPL',
      'FFF',
      'LPL'
    ], {
      L: '#minecraft:logs',
      P: '#minecraft:planks',
      F: 'minecraft:flint'
    })
  //farmersdelight
  event.shaped(
    'farmersdelight:cutting_board',
    [
      'PPB',
      'PPH',
      'PPB'
    ], {
      B: 'gtceu:wood_screw',
      P: 'gtceu:wood_plate',
      H: '#forge:tools/mallets'
    })
  event.shaped(
    'farmersdelight:stove',
    [
      'PGP',
      'BHB',
      'BFB'
    ], {
      B: 'minecraft:bricks',
      P: 'gtceu:iron_plate',
      H: '#forge:tools/hammers',
      G: 'minecraft:iron_bars',
      F: 'minecraft:furnace'
    })
  event.shaped(
    'coregregation:cooking_pot',
    [
      'BSB',
      'PHP',
      'PPP'
    ], {
      P: 'gtceu:iron_plate',
      H: '#forge:tools/hammers',
      S: 'gtceu:long_wood_rod',
      B: 'spartanweaponry:handle'
    })
  event.shaped(
    'farmersdelight:skillet',
    [
      'FPP',
      'BPP',
      'SBH'
    ], {
      B: 'gtceu:iron_bolt',
      P: 'gtceu:iron_plate',
      H: '#forge:tools/hammers',
      S: 'spartanweaponry:handle',
      F: '#forge:tools/files'
    })
  event.shaped(
    'farmersdelight:oak_cabinet',
    [
      'BPB',
      'DPD',
      'RPR'
    ], {
      B: 'gtceu:iron_screw',
      P: 'minecraft:oak_planks',
      D: 'mcwfurnitures:cabinet_door',
      R: 'gtceu:iron_ring'
    })
  event.shaped(
    'mcwfurnitures:cabinet_door',
    [
      'PSs',
      'PRB',
      'PPP'
    ], {
      P: 'gtceu:wood_plate',
      R: 'gtceu:iron_ring',
      S: '#forge:tools/saws',
      s: '#forge:tools/screwdrivers',
      B: "gtceu:iron_screw"
    })
  //tconstruct
  event.shaped(
    Item.of(
      'tconstruct:scorched_anvil'
      ),
    [
      'AAA',
      'BCB',
      'DDD'
    ], {
      A: 'gtceu:double_steel_plate',
      D: '#tconstruct:foundry_bricks',
      C: 'tconstruct:tinker_station',
      B: 'gtceu:steel_screw'
    }
  )
  event.shaped(
    'craftingstation:crafting_station',
    [
      'SDS',
      'PCP',
      'F F'
    ], {
      D: '#forge:tools/screwdrivers',
      S: 'gtceu:wood_screw',
      P: 'gtceu:wood_plate',
      C: 'minecraft:crafting_table',
      F: '#minecraft:wooden_fences'
    })
  event.shaped(
    'tconstruct:seared_melter',
    [
      'BPB',
      'BTB',
      'BBB'
    ], {
      B: 'tconstruct:seared_brick',
      P: '#forge:tools/mallets',
      T: '#tconstruct:seared_tanks'
    }).damageIngredient(
    '#forge:tools/mallets', '1');
  event.shaped(
    '4x coregregation:compressed_seared_brick',
    [
      '   ',
      'FG ',
      '   '
    ], {
      F: 'gtceu:brick_wooden_form',
      G: 'tconstruct:grout'
    })
  event.shaped(
    'gtceu:compressed_clay',
    [
      '   ',
      'FG ',
      '   '
    ], {
      F: 'gtceu:brick_wooden_form',
      G: 'minecraft:clay_ball'
    })
  event.shaped(
    '8x gtceu:compressed_clay',
    [
      'GGG',
      'GFG',
      'GGG'
    ], {
      F: 'gtceu:brick_wooden_form',
      G: 'minecraft:clay_ball'
    })
  event.shaped(
    'tconstruct:seared_fuel_tank',
    [
      'B B',
      'BPB',
      'BBB'
    ], {
      B: 'tconstruct:seared_brick',
      P: '#forge:tools/mallets'
    })
  event.shaped(
    'tconstruct:seared_ingot_tank',
    [
      'BBB',
      'BP ',
      'BBB'
    ], {
      B: 'tconstruct:seared_brick',
      P: '#forge:tools/mallets'
    })
  event.shaped(
    '2x tconstruct:seared_bricks',
    [
      'AAA',
      'ABA',
      'AAA'
    ], {
      A: 'tconstruct:seared_brick',
      B: 'coregregation:chisel_with_mortar'
    }).replaceIngredient(
    'coregregation:chisel_with_mortar',
    'rechiseled:chisel')
  event.shaped(
    'tconstruct:seared_drain',
    [
      'BSP',
      'CGH',
      'BSP'
    ], {
      B: 'tconstruct:seared_bricks',
      S: 'tconstruct:seared_brick',
      P: 'gtceu:copper_plate',
      C: 'gtceu:copper_screw',
      G: 'gtceu:copper_gear',
      H: 'tconstruct:seared_faucet'
    })
  event.shaped(
    'tconstruct:seared_basin',
    [
      'B B',
      'BCB',
      'BSB'
    ], {
      B: 'tconstruct:seared_brick',
      C: 'coregregation:chisel_with_mortar',
      S: 'tconstruct:seared_bricks'
    }).replaceIngredient(
    'coregregation:chisel_with_mortar',
    'rechiseled:chisel')
  event.shaped(
    'tconstruct:smeltery_controller',
    [
      'SHS',
      'PBP',
      'CDC'
    ], {
      B: 'minecraft:blast_furnace',
      H: '#forge:tools/hammers',
      S: "#tconstruct:seared_blocks",
      P: 'gtceu:copper_plate',
      C: 'coregregation:andesite_alloy_bolt',
      D: 'gtceu:double_copper_plate'
    })
  event.shaped(
    'tconstruct:seared_faucet',
    [
      '   ',
      'BPB',
      'BBB'
    ], {
      B: 'tconstruct:seared_brick',
      P: '#forge:tools/mallets'
    }).damageIngredient(
    '#forge:tools/mallets', '1')
  event.shaped(
    'tconstruct:seared_table',
    [
      'BBB',
      'BPB',
      'B B'
    ], {
      B: 'tconstruct:seared_brick',
      P: '#forge:tools/mallets'
    }).damageIngredient(
    '#forge:tools/mallets', '1')
  event.shaped(
    'ceramicbucket:unfired_clay_bucket',
    [
      '   ',
      'CMC',
      'CCC'
    ], {
      C: 'minecraft:clay_ball',
      M: '#forge:tools/mallets'
    })
  event.shaped(
    'gtceu:empty_wooden_form',
    [
      ' K ',
      '   ',
      ' F '
    ], {
      F: '#minecraft:planks',
      K: '#forge:tools/knives'
    }).damageIngredient(
    '#forge:tools/knives', '1')
  event.shaped('gtceu:flint_mortar',
    [
      ' F ',
      'SFS',
      'SSS'
    ], {
      F: 'minecraft:flint',
      S: '#forge:stone'
    })
  event.shaped(
    '2x tconstruct:pattern',
    [
      '   ',
      ' WS',
      '   '
    ], {
      W: '#minecraft:wooden_slabs',
      S: '#forge:tools/saws'
    })
  event.shaped(
    Item.of(
      'coregregation:flint_pickaxe'),
    [
      'AAA',
      'BCD',
      ' C '
    ], {
      A: 'minecraft:flint',
      C: '#forge:rods/wooden',
      D: '#forge:string',
      B: 'coregregation:flint_shard'
    }
  )
  event.shaped(
    Item.of('coregregation:flint_axe'),
    [
      'AAB',
      'ACD',
      ' C '
    ], {
      A: 'minecraft:flint',
      C: '#forge:rods/wooden',
      D: '#forge:string',
      B: 'coregregation:flint_shard'
    }
  )
  event.shaped(
    Item.of('coregregation:flint_sword'),
    [
      'AB ',
      'AB ',
      'CD '
    ], {
      B: 'minecraft:flint',
      D: '#forge:rods/wooden',
      C: '#forge:string',
      A: 'coregregation:flint_shard'
    }
  )
  event.shaped(
    Item.of(
    'coregregation:flint_shovel'),
    [
      'ABA',
      ' CD',
      ' C '
    ], {
      B: 'minecraft:flint',
      C: '#forge:rods/wooden',
      D: '#forge:string',
      A: 'coregregation:flint_shard'
    }
  )
  event.shaped(
    Item.of('coregregation:flint_hoe'),
    [
      'AAB',
      'CD ',
      ' D '
    ], {
      A: 'minecraft:flint',
      D: '#forge:rods/wooden',
      B: '#forge:string',
      C: 'coregregation:flint_shard'
    }
  )
  event.shaped(
    'tconstruct:part_builder',
    [
      'BMB',
      'PWP',
      'F F'
    ], {
      B: 'gtceu:wood_bolt',
      M: '#forge:tools/mallets',
      P: 'tconstruct:pattern',
      F: '#minecraft:wooden_fences',
      W: 'gtceu:wood_plate'
    })
  event.shaped(
    'tconstruct:tinker_station',
    [
      'PPP',
      'BMB',
      'FWF'
    ], {
      B: 'gtceu:wood_bolt',
      M: '#forge:tools/mallets',
      P: 'tconstruct:pattern',
      F: '#minecraft:wooden_fences',
      W: 'gtceu:wood_plate'
    })
  event.shaped(
    'tconstruct:modifier_worktable',
    [
      'SSS',
      'PBP',
      'PCP'
    ], {
      B: 'tconstruct:seared_brick',
      C: 'coregregation:chisel_with_mortar',
      P: 'tconstruct:seared_bricks',
      S: 'tconstruct:seared_stone'
    }).replaceIngredient(
    'coregregation:chisel_with_mortar',
    'rechiseled:chisel')
  event.shaped(
    '2x minecraft:bricks',
    [
      'BBB',
      'BCB',
      'BBB'
    ], {
      B: 'minecraft:brick',
      C: 'coregregation:chisel_with_mortar'
    }).replaceIngredient(
    'coregregation:chisel_with_mortar',
    'rechiseled:chisel')
  event.shaped(
    'exnihilosequentia:string_mesh',
    [
      'BBB',
      'BBB',
      'BBB'
    ], {
      B: '#forge:string',
    })
  event.shaped(
    'tconstruct:blank_sand_cast',
    [
      ' M ',
      ' S ',
      '   '
    ], {
      S: '#forge:sand',
      M: '#forge:tools/mallets'
    });
  event.shaped(
    'tconstruct:ingot_sand_cast',
    [
      '   ',
      ' SM',
      '   '
    ], {
      S: 'tconstruct:blank_sand_cast',
      M: '#forge:tools/mallets'
    });
  event.smelting('minecraft:brick',
    'gtceu:compressed_clay');
  event.blasting(
    'tconstruct:scorched_brick',
    'coregregation:compressed_scorched_brick'
    ).id(
    'kubejs:idgafabouttheseg_bricks_manual_only'
    );
  event.blasting(
      'crusty_chunks:blast_furnace_brick',
      'crusty_chunks:blast_clay')
    .id(
      'kubejs:_bricks_manual_only');
  event.campfireCooking(
    'tconstruct:seared_brick',
    'coregregation:compressed_seared_brick',
    0, 200);
  event.campfireCooking(
    'ceramicbucket:ceramic_bucket',
    'ceramicbucket:unfired_clay_bucket',
    0, 200)
  event.shaped(
    '2x tconstruct:nahuatl_slab',
    [
      '   ',
      'SB ',
      '   '
    ], {
      B: 'tconstruct:nahuatl',
      S: "#forge:tools/saws"
    })
  event.shaped(
    'tconstruct:nahuatl_fence',
    [
      'BSB',
      'BSB',
      'BSB'
    ], {
      B: 'tconstruct:nahuatl',
      S: "#forge:rods/wooden"
    })
  event.shaped(
    '2x tconstruct:blazewood_slab',
    [
      '   ',
      'SB ',
      '   '
    ], {
      B: 'tconstruct:blazewood',
      S: "#forge:tools/saws"
    })
  event.shaped(
    'tconstruct:blazewood_fence',
    [
      'BSB',
      'BSB',
      'BSB'
    ], {
      B: 'tconstruct:blazewood',
      S: "#forge:rods/wooden"
    })
  event.shaped(
    Item.of(
      'tconstruct:gold_bars', 8),
    [
      ' A ',
      'BBB',
      'BBB'
    ], {
      A: '#forge:tools/hammers',
      B: 'gtceu:gold_rod'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:copper_platform',
      2),
    [
      'AAA',
      'BCB',
      '   '
    ], {
      A: 'gtceu:copper_plate',
      B: 'gtceu:copper_rod',
      C: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:iron_platform',
      2),
    [
      'AAA',
      'BCB',
      '   '
    ], {
      A: 'gtceu:iron_plate',
      B: 'gtceu:iron_rod',
      C: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:cobalt_platform',
      2),
    [
      'AAA',
      'BCB',
      '   '
    ], {
      C: '#forge:tools/hammers',
      A: 'gtceu:cobalt_plate',
      B: 'gtceu:cobalt_rod'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:gold_platform',
      2),
    [
      'AAA',
      'BCB',
      '   '
    ], {
      A: 'gtceu:gold_plate',
      C: '#forge:tools/hammers',
      B: 'gtceu:gold_rod'
    }
  )
  event.shaped(
    Item.of('tconstruct:punji'),
    [
      '   ',
      'ABA',
      'A A'
    ], {
      A: 'minecraft:bamboo',
      B: '#forge:tools/knives'
    }
  ).damageIngredient(
    '#forge:tools/knives', '1')
  event.shaped(
    Item.of(
      'tconstruct:diamond_item_frame'
      ),
    [
      'ABA',
      'CDC',
      'CCC'
    ], {
      B: 'gtceu:steel_ring',
      D: 'tconstruct:obsidian_pane',
      A: 'minecraft:string',
      C: 'gtceu:diamond_rod'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:gold_item_frame'
      ),
    [
      'ABA',
      'CDC',
      'CCC'
    ], {
      B: 'gtceu:iron_ring',
      D: 'tconstruct:obsidian_pane',
      A: 'minecraft:string',
      C: 'gtceu:gold_rod'
    }
  )
 
  event.shaped(
    Item.of(
      'tconstruct:clear_item_frame'
      ),
    [
      'ABA',
      'CDC',
      'CCC'
    ], {
      B: 'gtceu:iron_ring',
      C: 'gtceu:iron_rod',
      D: 'tconstruct:clear_glass_pane',
      A: 'minecraft:string'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:efln_ball'),
    [
      ' A ',
      'ABA',
      ' A '
    ], {
      B: 'gtceu:dynamite',
      A: 'minecraft:paper'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:quartz_shuriken'
      ),
    [
      '  A',
      ' B ',
      '   '
    ], {
      B: 'minecraft:quartz',
      A: '#forge:tools/knives'
    }
  ).damageIngredient(
    '#forge:tools/knives', '1')
  event.shaped(
    Item.of(
      'tconstruct:flint_shuriken'
      ),
    [
      '  A',
      ' B ',
      '   '
    ], {
      B: 'minecraft:flint',
      A: '#forge:tools/knives'
    }
  ).damageIngredient(
    '#forge:tools/knives', '1')
  event.shaped(
    'farmersdelight:canvas_sign',
    [
      'SSS',
      'sBs',
      'AWD'
    ], {
      S: 'farmersdelight:canvas',
      D: '#forge:tools/screwdrivers',
      A: '#forge:tools/saws',
      B: '#minecraft:planks',
      W: '#forge:rods/wooden',
      s: 'gtceu:iron_screw'
    })
  event.shaped(
    '2x farmersdelight:canvas_sign',
    [
      'SSS',
      'sBs',
      'AWD'
    ], {
      S: 'farmersdelight:canvas',
      D: '#forge:tools/screwdrivers',
      A: '#forge:tools/saws',
      B: '#minecraft:planks',
      W: '#forge:rods/wooden',
      s: 'gtceu:steel_screw'
    })
  event.shaped(
    'farmersdelight:hanging_canvas_sign',
    [
      'SSS',
      'C C',
      'RsR'
    ], {
      R: 'gtceu:iron_ring',
      S: '#minecraft:wooden_slabs',
      C: 'minecraft:chain',
      s: 'farmersdelight:canvas_sign'
    })
  event.shaped(
    '2x farmersdelight:hanging_canvas_sign',
    [
      'SSS',
      'C C',
      'RsR'
    ], {
      R: 'gtceu:steel_ring',
      S: '#minecraft:wooden_slabs',
      C: 'minecraft:chain',
      s: 'farmersdelight:canvas_sign'
    })
  event.shaped(
    Item.of(
      'tconstruct:seared_duct'),
    [
      'ABC',
      'DEF',
      'AGC'
    ], {
      G: 'tconstruct:seared_brick',
      B: 'create:electron_tube',
      E: 'coregregation:andesite_alloy_gear',
      A: '#tconstruct:seared_bricks',
      F: 'tconstruct:seared_channel',
      C: 'gtceu:brass_plate',
      D: 'gtceu:brass_screw'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:seared_chute'),
    [
      'ABC',
      'DED',
      'ABC'
    ], {
      C: 'tconstruct:seared_brick',
      B: 'gtceu:copper_plate',
      A: '#tconstruct:seared_bricks',
      D: 'gtceu:copper_screw',
      E: 'create:chute'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:copper_gauge'),
    [
      'ABA',
      'BCB',
      'ABA'
    ], {
      B: 'gtceu:copper_rod',
      A: 'gtceu:copper_bolt',
      C: 'minecraft:glass_pane'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:seared_fuel_gauge'
      ),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      A: 'gtceu:iron_bolt',
      C: 'tconstruct:seared_fuel_tank',
      B: 'minecraft:glass_pane',
      D: '#forge:tools/hammers',
      E: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:seared_ingot_gauge'
      ),
    [
      '   ',
      ' A ',
      '   '
    ], {
      A: 'tconstruct:seared_fuel_gauge'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:seared_fuel_gauge'
      ),
    [
      '   ',
      ' A ',
      '   '
    ], {
      A: 'tconstruct:seared_ingot_gauge'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:seared_lantern'
      ),
    [
      'ABA',
      'CCC',
      'DEF'
    ], {
      E: 'tconstruct:seared_brick',
      B: 'gtceu:iron_ring',
      A: 'gtceu:iron_bolt',
      C: 'minecraft:glass_pane',
      D: '#forge:tools/hammers',
      F: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:seared_channel'
      ),
    [
      '   ',
      'ABA',
      '   '
    ], {
      A: 'tconstruct:seared_faucet',
      B: 'coregregation:chisel_with_mortar'
    }
  ).replaceIngredient(
    'coregregation:chisel_with_mortar',
    'rechiseled:chisel')
  event.shaped(
    Item.of(
      'tconstruct:seared_casting_tank'
      ),
    [
      'ABA',
      'CDC',
      'EFE'
    ], {
      A: 'gtceu:copper_plate',
      B: 'tconstruct:seared_faucet',
      E: 'gtceu:iron_bolt',
      D: 'tconstruct:seared_fuel_tank',
      C: 'minecraft:glass_pane',
      F: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:scorched_proxy_tank'
      ),
    [
      'ABA',
      'CDC',
      'EFE'
    ], {
      E: 'gtceu:iron_bolt',
      B: 'tconstruct:scorched_faucet',
      C: 'minecraft:glass_pane',
      F: '#forge:tools/hammers',
      A: 'gtceu:obsidian_plate',
      D: 'tconstruct:scorched_fuel_tank'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:seared_fluid_cannon'
      ),
    [
      'ABA',
      'CDE',
      'FFF'
    ], {
      D: 'gtceu:copper_small_fluid_pipe',
      B: 'gtceu:red_alloy_rod',
      C: 'tconstruct:seared_fuel_gauge',
      E: 'minecraft:dispenser',
      A: 'gtceu:iron_screw',
      F: 'gtceu:double_copper_plate'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:scorched_fluid_cannon'
      ),
    [
      'ABA',
      'CDE',
      'FFF'
    ], {
      B: 'gtceu:red_alloy_rod',
      C: 'tconstruct:seared_fuel_gauge',
      F: 'gtceu:double_cobalt_plate',
      E: 'minecraft:dispenser',
      A: 'gtceu:iron_screw',
      D: 'gtceu:copper_large_fluid_pipe'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:seared_ladder',
      2),
    [
      'ABA',
      'ACA',
      'ABA'
    ], {
      A: 'tconstruct:seared_brick',
      C: 'coregregation:chisel_with_mortar',
      B: '#tconstruct:seared_bricks'
    }
  ).replaceIngredient(
    'coregregation:chisel_with_mortar',
    'rechiseled:chisel')
  event.shaped(
    Item.of(
      'tconstruct:seared_glass'),
    [
      'ABA',
      'CDE',
      'ABA'
    ], {
      A: 'tconstruct:seared_brick',
      B: 'gtceu:iron_bolt',
      D: 'minecraft:glass',
      C: '#forge:tools/hammers',
      E: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:seared_tinted_glass'
      ),
    [
      'ABA',
      'CDE',
      'ABA'
    ], {
      A: 'tconstruct:seared_brick',
      B: 'gtceu:iron_bolt',
      D: 'minecraft:tinted_glass',
      C: '#forge:tools/hammers',
      E: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:seared_soul_glass'
      ),
    [
      'ABA',
      'CDE',
      'ABA'
    ], {
      A: 'tconstruct:seared_brick',
      B: 'gtceu:iron_bolt',
      C: '#forge:tools/hammers',
      E: '#forge:tools/files',
      D: 'tconstruct:soul_glass'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:seared_glass_pane',
      2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      B: 'tconstruct:seared_glass',
      A: '#forge:tools/saws'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:seared_soul_glass_pane',
      2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      A: '#forge:tools/saws',
      B: 'tconstruct:seared_soul_glass'
    }
  )
  event.shaped(
    Item.of(
      'coregregation:compressed_scorched_brick',
      4),
    [
      '   ',
      'AB ',
      '   '
    ], {
      B: 'tconstruct:nether_grout',
      A: 'gtceu:brick_wooden_form'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:part_chest'),
    [
      'ABA',
      'CDC',
      'EBE'
    ], {
      C: 'mcwfurnitures:cabinet_drawer',
      E: 'minecraft:oak_fence',
      A: 'gtceu:wood_bolt',
      D: '#forge:tools/mallets',
      B: 'minecraft:oak_slab'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:cast_chest'),
    [
      'ABA',
      'CDC',
      'EFE'
    ], {
      D: 'ironchest:copper_chest',
      F: 'tconstruct:gold_platform',
      A: 'gtceu:gold_bolt',
      B: '#forge:tools/hammers',
      E: '#tconstruct:seared_bricks',
      C: 'gtceu:gold_rod'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:foundry_controller'
      ),
    [
      'AAA',
      'BCB',
      'DBD'
    ], {
      C: 'ironfurnaces:iron_furnace',
      A: '#tconstruct:foundry_bricks',
      D: 'gtceu:steel_screw',
      B: 'gtceu:obsidian_plate'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:scorched_drain'
      ),
    [
      'ABC',
      'DEF',
      'ABC'
    ], {
      E: 'gtceu:steel_gear',
      A: '#tconstruct:foundry_bricks',
      F: 'tconstruct:scorched_faucet',
      B: 'tconstruct:scorched_brick',
      D: 'gtceu:steel_screw',
      C: 'gtceu:obsidian_plate'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:scorched_alloyer'
      ),
    [
      'ABA',
      'CDC',
      'EEE'
    ], {
      E: '#tconstruct:foundry_bricks',
      C: 'tconstruct:scorched_brick',
      A: 'gtceu:steel_bolt',
      D: 'tconstruct:scorched_fuel_gauge',
      B: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:scorched_chute'
      ),
    [
      'ABC',
      'DED',
      'ABC'
    ], {
      A: '#tconstruct:foundry_bricks',
      C: 'tconstruct:scorched_brick',
      D: 'gtceu:steel_screw',
      B: 'gtceu:obsidian_plate',
      E: 'create:chute'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:scorched_lantern'
      ),
    [
      'ABA',
      'CCC',
      'DEF'
    ], {
      B: 'gtceu:steel_ring',
      E: 'tconstruct:scorched_brick',
      C: 'minecraft:glass_pane',
      A: 'gtceu:steel_bolt',
      D: '#forge:tools/hammers',
      F: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:scorched_fuel_tank'
      ),
    [
      'ABA',
      'CDC',
      'ABA'
    ], {
      D: 'coregregation:chisel_with_mortar',
      B: '#tconstruct:foundry_bricks',
      A: 'tconstruct:scorched_brick',
      C: 'minecraft:glass_pane'
    }
  ).replaceIngredient(
    'coregregation:chisel_with_mortar',
    'rechiseled:chisel')
  event.shaped(
    Item.of(
      'tconstruct:scorched_fuel_gauge'
      ),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      B: 'minecraft:glass_pane',
      A: 'gtceu:steel_bolt',
      D: '#forge:tools/hammers',
      E: '#forge:tools/files',
      C: 'tconstruct:scorched_fuel_tank'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:scorched_faucet'
      ),
    [
      '   ',
      'ABA',
      'AAA'
    ], {
      B: 'coregregation:chisel_with_mortar',
      A: 'tconstruct:scorched_brick'
    }
  ).replaceIngredient(
    'coregregation:chisel_with_mortar',
    'rechiseled:chisel')
  event.shaped(
    Item.of(
      'tconstruct:scorched_channel'
      ),
    [
      '   ',
      'ABA',
      '   '
    ], {
      B: 'coregregation:chisel_with_mortar',
      A: 'tconstruct:scorched_faucet'
    }
  ).replaceIngredient(
    'coregregation:chisel_with_mortar',
    'rechiseled:chisel')
  event.shaped(
    Item.of(
      'tconstruct:scorched_table'
      ),
    [
      'ABA',
      'CCC',
      'ADA'
    ], {
      B: 'tconstruct:scorched_bricks_slab',
      D: 'coregregation:chisel_with_mortar',
      C: '#tconstruct:foundry_bricks',
      A: 'tconstruct:scorched_brick'
    }
  ).replaceIngredient(
    'coregregation:chisel_with_mortar',
    'rechiseled:chisel')
  event.shaped(
    Item.of(
      'tconstruct:scorched_basin'
      ),
    [
      'A A',
      'BCB',
      'DBD'
    ], {
      A: 'tconstruct:foundry_bricks_slab',
      C: 'coregregation:chisel_with_mortar',
      B: '#tconstruct:foundry_bricks',
      D: 'tconstruct:scorched_brick'
    }
  ).replaceIngredient(
    'coregregation:chisel_with_mortar',
    'rechiseled:chisel')
  event.shaped(
    Item.of(
      'tconstruct:scorched_ladder',
      2),
    [
      'ABA',
      'ACA',
      'ABA'
    ], {
      C: 'coregregation:chisel_with_mortar',
      B: '#tconstruct:foundry_bricks',
      A: 'tconstruct:scorched_brick'
    }
  ).replaceIngredient(
    'coregregation:chisel_with_mortar',
    'rechiseled:chisel')
  event.shaped(
    Item.of(
      'tconstruct:scorched_glass'
      ),
    [
      'ABA',
      'CDE',
      'ABA'
    ], {
      B: 'gtceu:iron_bolt',
      D: 'minecraft:glass',
      A: 'tconstruct:scorched_brick',
      C: '#forge:tools/hammers',
      E: '#forge:tools/files'
    }
  ).replaceIngredient(
    'coregregation:chisel_with_mortar',
    'rechiseled:chisel')
  event.shaped(
    Item.of(
      'tconstruct:scorched_tinted_glass'
      ),
    [
      'ABA',
      'CDE',
      'ABA'
    ], {
      B: 'gtceu:iron_bolt',
      A: 'tconstruct:scorched_brick',
      D: 'minecraft:tinted_glass',
      C: '#forge:tools/hammers',
      E: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:scorched_soul_glass'
      ),
    [
      'ABA',
      'CDE',
      'ABA'
    ], {
      B: 'gtceu:iron_bolt',
      A: 'tconstruct:scorched_brick',
      C: '#forge:tools/hammers',
      E: '#forge:tools/files',
      D: 'tconstruct:soul_glass'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:scorched_glass_pane',
      2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      B: 'tconstruct:scorched_glass',
      A: '#forge:tools/saws'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:scorched_soul_glass_pane',
      2),
    [
      '   ',
      'AB ',
      '   '
    ], {
      B: 'tconstruct:scorched_soul_glass',
      A: '#forge:tools/saws'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:obsidian_gauge'
      ),
    [
      'ABA',
      'BCB',
      'ABA'
    ], {
      C: 'minecraft:glass_pane',
      A: 'gtceu:steel_bolt',
      B: 'gtceu:obsidian_plate'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:scorched_duct'),
    [
      'ABC',
      'DEF',
      'AGC'
    ], {
      F: 'tconstruct:scorched_channel',
      E: 'gtceu:steel_gear',
      C: 'gtceu:bronze_plate',
      A: 'tconstruct:scorched_bricks',
      G: '#tconstruct:foundry_bricks',
      B: '#gtceu:circuits/ulv',
      D: 'gtceu:bronze_screw'
    }
  )
  event.shaped(
    Item.of(
      'tconstruct:copper_can'),
    [
      '   ',
      'ABA',
      ' A '
    ], {
      A: 'gtceu:copper_plate',
      B: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of(
      'ae2:meteorite_compass'),
    [
      'A B',
      'CDC',
      'EFA'
    ], {
      B: 'gtceu:magnetic_iron_bolt',
      E: 'gtceu:tin_bolt',
      C: 'gtceu:wrought_iron_ring',
      D: 'gtceu:wrought_iron_plate',
      A: 'gtceu:wrought_iron_screw',
      F: '#forge:tools/screwdrivers'
    }
  )
  event.shaped('4x minecraft:arrow',
      [
        'KF ',
        ' S ',
        ' f '
      ], {
        F: 'minecraft:flint',
        K: '#forge:tools/knives',
        S: '#forge:rods/wooden',
        f: 'minecraft:feather'
      }).damageIngredient(
      '#forge:tools/knives', '1'),
    ///ex nihilo
    event.shaped('gtceu:wood_gear',
      [
        'SPS',
        'P P',
        'SPS'
      ], {
        S: '#forge:rods/wooden',
        P: '#minecraft:planks'
      })
  event.shaped(
    'exnihilosequentia:oak_sieve',
    [
      'PMP',
      'PGP',
      'F F'
    ], {
      P: '#minecraft:planks',
      M: '#forge:tools/mallets',
      G: 'gtceu:wood_gear',
      F: 'minecraft:oak_fence'
    })
  event.shaped(
    'exnihilosequentia:birch_sieve',
    [
      'PMP',
      'PGP',
      'F F'
    ], {
      P: '#minecraft:planks',
      M: '#forge:tools/mallets',
      G: 'gtceu:wood_gear',
      F: 'minecraft:birch_fence'
    })
  event.shaped(
    'exnihilosequentia:spruce_sieve',
    [
      'PMP',
      'PGP',
      'F F'
    ], {
      P: '#minecraft:planks',
      M: '#forge:tools/mallets',
      G: 'gtceu:wood_gear',
      F: 'minecraft:spruce_fence'
    })
  event.shaped(
    'exnihilosequentia:acacia_sieve',
    [
      'PMP',
      'PGP',
      'F F'
    ], {
      P: '#minecraft:planks',
      M: '#forge:tools/mallets',
      G: 'gtceu:wood_gear',
      F: 'minecraft:acacia_fence'
    })
  event.shaped(
    'exnihilosequentia:bamboo_sieve',
    [
      'PMP',
      'PGP',
      'F F'
    ], {
      P: '#minecraft:planks',
      M: '#forge:tools/mallets',
      G: 'gtceu:wood_gear',
      F: 'minecraft:bamboo_fence'
    })
  event.shaped(
    'exnihilosequentia:dark_oak_sieve',
    [
      'PMP',
      'PGP',
      'F F'
    ], {
      P: '#minecraft:planks',
      M: '#forge:tools/mallets',
      G: 'gtceu:wood_gear',
      F: 'minecraft:dark_oak_fence'
    })
  event.shaped(
    'exnihilosequentia:jungle_sieve',
    [
      'PMP',
      'PGP',
      'F F'
    ], {
      P: '#minecraft:planks',
      M: '#forge:tools/mallets',
      G: 'gtceu:wood_gear',
      F: 'minecraft:jungle_fence'
    })
  event.shaped(
    'exnihilosequentia:mangrove_sieve',
    [
      'PMP',
      'PGP',
      'F F'
    ], {
      P: '#minecraft:planks',
      M: '#forge:tools/mallets',
      G: 'gtceu:wood_gear',
      F: 'minecraft:mangrove_fence'
    })
  event.shaped(
    'exnihilosequentia:crimson_sieve',
    [
      'PMP',
      'PGP',
      'F F'
    ], {
      P: '#minecraft:planks',
      M: '#forge:tools/mallets',
      G: 'gtceu:wood_gear',
      F: 'minecraft:crimson_fence'
    })
  event.shaped(
    'exnihilosequentia:warped_sieve',
    [
      'PMP',
      'PGP',
      'F F'
    ], {
      P: '#minecraft:planks',
      M: '#forge:tools/mallets',
      G: 'gtceu:wood_gear',
      F: 'minecraft:warped_fence'
    })
  event.shaped(
    Item.of(
      'ironfurnaces:copper_furnace'
      ),
    [
      'AbA',
      'BCB',
      'DbE'
    ], {
      D: '#forge:tools/hammers',
      E: '#forge:tools/screwdrivers',
      A: 'gtceu:wrought_iron_screw',
      B: 'gtceu:double_copper_plate',
      b: 'gtceu:copper_plate',
      C: 'minecraft:furnace'
    }
  )
  event.shaped(
    Item.of(
      'ironfurnaces:iron_furnace'
      ),
    [
      'AbA',
      'BCB',
      'DbE'
    ], {
      E: '#forge:tools/screwdrivers',
      B: 'gtceu:double_iron_plate',
      b: 'gtceu:iron_plate',
      C: 'ironfurnaces:copper_furnace',
      D: '#forge:tools/hammers',
      A: 'coregregation:andesite_alloy_screw'
    }
  )
  event.shaped(
    Item.of(
      'ironfurnaces:silver_furnace'
      ),
    [
      'AbA',
      'BCB',
      'DbE'
    ], {
      C: 'ironfurnaces:iron_furnace',
      E: '#forge:tools/screwdrivers',
      A: 'gtceu:lead_screw',
      B: 'gtceu:double_silver_plate',
      b: 'gtceu:silver_plate',
      D: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of(
      'ironfurnaces:gold_furnace'
      ),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      C: 'ironfurnaces:iron_furnace',
      E: '#forge:tools/screwdrivers',
      A: 'gtceu:steel_screw',
      D: '#forge:tools/hammers',
      B: 'gtceu:double_gold_plate'
    }
  )
  event.shaped(
    Item.of(
      'ironfurnaces:diamond_furnace'
      ),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      A: 'gtceu:aluminium_screw',
      E: '#forge:tools/screwdrivers',
      B: 'coregregation:double_diamond_plate',
      D: '#forge:tools/hammers',
      C: 'ironfurnaces:gold_furnace'
    }
  )
  event.shaped(
    Item.of(
      'ironfurnaces:emerald_furnace'
      ),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      B: 'coregregation:double_emerald_plate',
      C: 'ironfurnaces:diamond_furnace',
      E: '#forge:tools/screwdrivers',
      D: '#forge:tools/hammers',
      A: 'gtceu:stainless_steel_screw'
    }
  )
  event.shaped(
    Item.of(
      'ironfurnaces:obsidian_furnace'
      ),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      B: 'gtceu:dense_obsidian_plate',
      A: 'gtceu:stainless_steel_screw',
      D: '#forge:tools/hammers',
      E: '#forge:tools/files',
      C: 'ironfurnaces:emerald_furnace'
    }
  )
  event.shaped(
    Item.of(
      'ironfurnaces:augment_blasting'
      ),
    [
      'ABA',
      'CDC',
      'EFE'
    ], {
      B: '#forge:tools/screwdrivers',
      E: 'gtceu:small_red_alloy_spring',
      D: 'sophisticatedbackpacks:upgrade_base',
      A: 'gtceu:steel_screw',
      C: 'gtceu:steel_plate',
      F: 'minecraft:blast_furnace'
    }
  )
  event.shaped(
    Item.of(
      'ironfurnaces:augment_speed'
      ),
    [
      'ABA',
      'CDC',
      'EFE'
    ], {
      B: '#gtceu:circuits/lv',
      C: 'gtceu:lv_electric_piston',
      D: 'sophisticatedbackpacks:upgrade_base',
      E: 'gtceu:tin_single_cable',
      A: 'gtceu:steel_screw',
      F: 'gtceu:steel_plate'
    }
  )
  event.shaped(
    Item.of(
      'ironfurnaces:augment_factory'
      ),
    [
      'ABA',
      'CDC',
      'EBE'
    ], {
      B: 'gtceu:small_aluminium_gear',
      A: 'gtceu:magnalium_screw',
      C: 'gtceu:cupronickel_spring',
      D: 'sophisticatedbackpacks:upgrade_base',
      E: 'gtceu:copper_single_cable'
    }
  )
  event.shaped(
    Item.of(
      'ironfurnaces:augment_fuel'
      ),
    [
      'ABA',
      'CDC',
      'EFE'
    ], {
      F: '#gtceu:circuits/lv',
      C: 'gtceu:lv_electric_piston',
      A: 'gtceu:tin_single_cable',
      D: 'sophisticatedbackpacks:upgrade_base',
      E: 'gtceu:steel_screw',
      B: 'gtceu:steel_plate'
    }
  )
  event.shaped(
    Item.of(
      'ironfurnaces:item_heater'),
    [
      'ABA',
      'CDC',
      'EFE'
    ], {
      F: 'gtceu:hv_electric_piston',
      E: 'gtceu:gold_single_cable',
      C: 'gtceu:kanthal_double_wire',
      B: 'gtceu:hv_emitter',
      A: 'gtceu:small_stainless_steel_gear',
      D: '#gtceu:circuits/hv'
    }
  )
  event.shaped(
    Item.of(
    'ironfurnaces:heater'),
    [
      'ABA',
      'BCB',
      'DBD'
    ], {
      D: 'gtceu:hv_electric_piston',
      A: 'gtceu:hv_emitter',
      C: 'gtceu:hv_machine_hull',
      B: 'gtceu:kanthal_quadruple_wire'
    }
  )
  event.shaped(
    Item.of(
      'ironfurnaces:upgrade_copper'
      ),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      E: '#forge:tools/screwdrivers',
      D: '#forge:tools/hammers',
      A: 'gtceu:wrought_iron_screw',
      B: 'gtceu:double_copper_plate',
      C: 'minecraft:stone'
    }
  )
  event.shaped(
    Item.of(
      'ironfurnaces:upgrade_iron2'
      ),
    [
      'DBE',
      'BCB',
      'ABA'
    ], {
      C: "gtceu:copper_plate",
      E: '#forge:tools/screwdrivers',
      B: 'gtceu:double_iron_plate',
      D: '#forge:tools/hammers',
      A: 'coregregation:andesite_alloy_screw'
    }
  )
  event.shaped(
    Item.of(
      'ironfurnaces:upgrade_iron'
      ),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      E: '#forge:tools/screwdrivers',
      B: 'gtceu:double_iron_plate',
      D: '#forge:tools/hammers',
      A: 'coregregation:andesite_alloy_screw',
      C: 'minecraft:stone'
    }
  )
  event.shaped(
    Item.of(
      'ironfurnaces:upgrade_silver2'
      ),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      E: '#forge:tools/screwdrivers',
      A: 'gtceu:lead_screw',
      C: "gtceu:iron_plate",
      B: 'gtceu:double_silver_plate',
      D: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of(
      'ironfurnaces:upgrade_gold'
      ),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      E: '#forge:tools/screwdrivers',
      C: "gtceu:iron_plate",
      A: 'gtceu:steel_screw',
      D: '#forge:tools/hammers',
      B: 'gtceu:double_gold_plate'
    }
  )
  event.shaped(
    Item.of(
      'ironfurnaces:upgrade_gold2'
      ),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      C: 'gtceu:silver_plate',
      E: '#forge:tools/screwdrivers',
      A: 'gtceu:steel_screw',
      D: '#forge:tools/hammers',
      B: 'gtceu:double_gold_plate'
    }
  )
  event.shaped(
    Item.of(
      'ironfurnaces:upgrade_diamond'
      ),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      A: 'gtceu:aluminium_screw',
      E: '#forge:tools/screwdrivers',
      B: 'coregregation:double_diamond_plate',
      C: "gtceu:gold_plate",
      D: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of(
      'ironfurnaces:upgrade_emerald'
      ),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      B: 'coregregation:double_emerald_plate',
      E: '#forge:tools/screwdrivers',
      D: '#forge:tools/hammers',
      A: 'gtceu:stainless_steel_screw',
      C: "gtceu:diamond_plate",
    }
  )
  event.shaped(
    Item.of(
      'ironfurnaces:upgrade_obsidian'
      ),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      B: 'gtceu:dense_obsidian_plate',
      C: "gtceu:emerald_plate",
      A: 'gtceu:stainless_steel_screw',
      D: '#forge:tools/hammers',
      E: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of(
      'ironfurnaces:augment_smoking'
      ),
    [
      'ABA',
      'CDC',
      'EFE'
    ], {
      B: '#forge:tools/screwdrivers',
      E: 'gtceu:small_red_alloy_spring',
      D: 'sophisticatedbackpacks:upgrade_base',
      A: 'gtceu:steel_screw',
      F: 'minecraft:smoker',
      C: 'gtceu:steel_plate'
    }
  )
  event.shaped(
    Item.of(
      'ironchest:iron_chest'),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      C: 'ironchest:copper_chest',
      E: '#forge:tools/screwdrivers',
      B: 'gtceu:double_iron_plate',
      D: '#forge:tools/hammers',
      A: 'coregregation:andesite_alloy_screw',
    }
  )
  event.shaped(
    Item.of(
      'ironchest:gold_chest'),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      E: '#forge:tools/screwdrivers',
      C: 'ironchest:iron_chest',
      A: 'gtceu:steel_screw',
      D: '#forge:tools/hammers',
      B: 'gtceu:double_gold_plate'
    }
  )
  event.shaped(
    Item.of(
      'ironchest:diamond_chest'),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      A: 'gtceu:aluminium_screw',
      E: '#forge:tools/screwdrivers',
      B: 'coregregation:double_diamond_plate',
      D: '#forge:tools/hammers',
      C: 'ironchest:gold_chest'
    }
  )
  event.shaped(
    Item.of(
      'ironchest:crystal_chest'),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      C: 'ironchest:diamond_chest',
      A: 'gtceu:stainless_steel_screw',
      B: 'gtceu:glass_plate',
      D: '#forge:tools/hammers',
      E: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of(
      'ironchest:obsidian_chest'),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      C: 'ironchest:diamond_chest',
      B: 'gtceu:dense_obsidian_plate',
      A: 'gtceu:stainless_steel_screw',
      D: '#forge:tools/hammers',
      E: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of(
      'ironchest:wood_to_iron_chest_upgrade'
      ),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      E: '#forge:tools/screwdrivers',
      B: 'gtceu:double_iron_plate',
      C: 'gtceu:wood_plate',
      D: '#forge:tools/hammers',
      A: 'coregregation:andesite_alloy_screw'
    }
  )
  event.shaped(
    Item.of(
      'ironchest:wood_to_copper_chest_upgrade'
      ),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      E: '#forge:tools/screwdrivers',
      C: 'gtceu:wood_plate',
      D: '#forge:tools/hammers',
      A: 'gtceu:wrought_iron_screw',
      B: 'gtceu:double_copper_plate'
    }
  )
  event.shaped(
    Item.of(
      'ironchest:iron_to_gold_chest_upgrade'
      ),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      E: '#forge:tools/screwdrivers',
      C: "gtceu:iron_plate",
      A: 'gtceu:steel_screw',
      D: '#forge:tools/hammers',
      B: 'gtceu:double_gold_plate'
    }
  )
  event.shaped(
    Item.of(
      'ironchest:copper_to_iron_chest_upgrade'
      ),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      C: "gtceu:copper_plate",
      E: '#forge:tools/screwdrivers',
      B: 'gtceu:double_iron_plate',
      D: '#forge:tools/hammers',
      A: 'coregregation:andesite_alloy_screw'
    }
  )
  event.shaped(
    Item.of(
      'ironchest:gold_to_diamond_chest_upgrade'
      ),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      A: 'gtceu:aluminium_screw',
      E: '#forge:tools/screwdrivers',
      B: 'coregregation:double_diamond_plate',
      C: "gtceu:gold_plate",
      D: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of(
      'ironchest:diamond_to_obsidian_chest_upgrade'
      ),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      B: 'gtceu:dense_obsidian_plate',
      C: "gtceu:diamond_plate",
      A: 'gtceu:stainless_steel_screw',
      D: '#forge:tools/hammers',
      E: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of(
      'ironchest:dirt_chest'),
    [
      'AAA',
      'ABA',
      'AAA'
    ], {
      B: 'minecraft:chest',
      A: 'minecraft:dirt'
    }
  )
  event.shaped(
    Item.of(
      'ironchest:trapped_dirt_chest'
      ),
    [
      ' A ',
      'BCB',
      ' D '
    ], {
      C: 'ironchest:dirt_chest',
      D: '#forge:tools/screwdrivers',
      A: 'minecraft:tripwire_hook',
      B: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of(
      'ironchest:diamond_to_crystal_chest_upgrade'
      ),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      C: 'gtceu:diamond_plate',
      A: 'gtceu:stainless_steel_screw',
      B: 'gtceu:glass_plate',
      D: '#forge:tools/hammers',
      E: '#forge:tools/files'
    }
  )
  event.shaped(
    Item.of(
      'ironchest:trapped_iron_chest'
      ),
    [
      ' A ',
      'BCB',
      ' D '
    ], {
      D: '#forge:tools/screwdrivers',
      C: 'ironchest:iron_chest',
      A: 'minecraft:tripwire_hook',
      B: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of(
      'ironchest:trapped_gold_chest'
      ),
    [
      ' A ',
      'BCB',
      ' D '
    ], {
      D: '#forge:tools/screwdrivers',
      A: 'minecraft:tripwire_hook',
      B: 'gtceu:iron_screw',
      C: 'ironchest:gold_chest'
    }
  )
  event.shaped(
    Item.of(
      'ironchest:trapped_diamond_chest'
      ),
    [
      ' A ',
      'BCB',
      ' D '
    ], {
      C: 'ironchest:diamond_chest',
      D: '#forge:tools/screwdrivers',
      A: 'minecraft:tripwire_hook',
      B: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of(
      'ironchest:trapped_copper_chest'
      ),
    [
      ' A ',
      'BCB',
      ' D '
    ], {
      C: 'ironchest:copper_chest',
      D: '#forge:tools/screwdrivers',
      A: 'minecraft:tripwire_hook',
      B: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of(
      'ironchest:trapped_crystal_chest'
      ),
    [
      ' A ',
      'BCB',
      ' D '
    ], {
      D: '#forge:tools/screwdrivers',
      C: 'ironchest:crystal_chest',
      A: 'minecraft:tripwire_hook',
      B: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of(
      'ironchest:trapped_obsidian_chest'
      ),
    [
      ' A ',
      'BCB',
      ' D '
    ], {
      D: '#forge:tools/screwdrivers',
      A: 'minecraft:tripwire_hook',
      C: 'ironchest:obsidian_chest',
      B: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:upgrade_base'
      ),
    [
      'ABA',
      'BCB',
      'ABA'
    ], {
      C: 'minecraft:leather',
      B: 'gtceu:wrought_iron_rod',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:copper_backpack'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      A: 'gtceu:copper_plate',
      D: 'sophisticatedbackpacks:backpack',
      E: 'ironchest:copper_chest',
      B: 'gtceu:steel_ring',
      C: 'gtceu:steel_screw'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:iron_backpack'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      D: 'sophisticatedbackpacks:copper_backpack',
      E: 'ironchest:iron_chest',
      A: 'gtceu:iron_plate',
      B: 'gtceu:invar_ring',
      C: 'gtceu:invar_screw'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:gold_backpack'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      B: 'gtceu:aluminium_ring',
      A: 'gtceu:gold_plate',
      D: 'sophisticatedbackpacks:iron_backpack',
      C: 'gtceu:aluminium_screw',
      E: 'ironchest:gold_chest'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:diamond_backpack'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      E: 'ironchest:diamond_chest',
      C: 'gtceu:stainless_steel_screw',
      D: 'sophisticatedbackpacks:gold_backpack',
      B: 'gtceu:stainless_steel_ring',
      A: 'gtceu:diamond_plate'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:pickup_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      C: 'gtceu:red_alloy_plate',
      B: 'gtceu:gold_spring',
      E: "minecraft:sticky_piston",
      D: 'sophisticatedbackpacks:upgrade_base',
      A: "gtceu:invar_screw"
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:advanced_pickup_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      C: 'gtceu:small_aluminium_gear',
      A: 'gtceu:aluminium_screw',
      E: 'gtceu:mv_robot_arm',
      D: 'sophisticatedbackpacks:pickup_upgrade',
      B: '#gtceu:circuits/mv'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:filter_upgrade'
      ),
    [
      'ABA',
      'CDE',
      'AFA'
    ], {
      B: 'gtceu:gold_spring',
      E: 'create:attribute_filter',
      C: 'create:filter',
      F: 'create:package_filter',
      D: 'sophisticatedbackpacks:upgrade_base',
      A: 'gtceu:steel_screw'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:advanced_filter_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      C: 'gtceu:small_aluminium_gear',
      A: 'gtceu:aluminium_screw',
      E: 'gtceu:mv_robot_arm',
      D: 'sophisticatedbackpacks:filter_upgrade',
      B: '#gtceu:circuits/mv'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:magnet_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      C: 'gtceu:red_alloy_plate',
      B: 'gtceu:gold_spring',
      D: 'sophisticatedbackpacks:upgrade_base',
      E: 'gtceu:lv_item_magnet',
      A: 'gtceu:steel_screw'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:advanced_magnet_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      C: 'gtceu:small_aluminium_gear',
      A: 'gtceu:aluminium_screw',
      E: 'gtceu:mv_robot_arm',
      D: 'sophisticatedbackpacks:magnet_upgrade',
      B: '#gtceu:circuits/mv'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:feeding_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      B: 'gtceu:gold_spring',
      E: 'gtceu:hv_robot_arm',
      D: 'sophisticatedbackpacks:upgrade_base',
      A: 'gtceu:stainless_steel_screw',
      C: '#gtceu:circuits/hv'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:compacting_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      E: 'gtceu:red_alloy_plate',
      B: 'gtceu:gold_spring',
      D: 'sophisticatedbackpacks:upgrade_base',
      A: 'gtceu:steel_screw',
      C: 'minecraft:piston'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:advanced_compacting_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      C: 'gtceu:small_aluminium_gear',
      A: 'gtceu:aluminium_screw',
      E: 'gtceu:lv_compressor',
      B: '#gtceu:circuits/mv',
      D: 'sophisticatedbackpacks:compacting_upgrade'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:void_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      B: 'gtceu:gold_spring',
      E: 'gtceu:lv_robot_arm',
      D: 'sophisticatedbackpacks:upgrade_base',
      A: 'gtceu:steel_screw',
      C: 'gtceu:ender_pearl_plate'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:advanced_void_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      C: 'gtceu:small_aluminium_gear',
      A: 'gtceu:aluminium_screw',
      E: 'gtceu:mv_robot_arm',
      D: 'sophisticatedbackpacks:void_upgrade',
      B: '#gtceu:circuits/mv'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:restock_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      B: 'gtceu:gold_spring',
      E: 'gtceu:lv_robot_arm',
      D: 'sophisticatedbackpacks:upgrade_base',
      A: 'gtceu:steel_screw',
      C: '#gtceu:circuits/ulv'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:advanced_restock_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      C: 'gtceu:small_aluminium_gear',
      A: 'gtceu:aluminium_screw',
      E: 'gtceu:mv_robot_arm',
      D: 'sophisticatedbackpacks:restock_upgrade',
      B: '#gtceu:circuits/mv'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:deposit_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      E: 'gtceu:gold_spring',
      B: 'gtceu:lv_robot_arm',
      D: 'sophisticatedbackpacks:upgrade_base',
      A: 'gtceu:steel_screw',
      C: '#gtceu:circuits/ulv'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:advanced_deposit_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      C: 'gtceu:small_aluminium_gear',
      A: 'gtceu:aluminium_screw',
      E: 'gtceu:mv_robot_arm',
      D: 'sophisticatedbackpacks:deposit_upgrade',
      B: '#gtceu:circuits/mv'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:refill_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      B: 'gtceu:gold_spring',
      E: 'gtceu:mv_robot_arm',
      C: 'gtceu:mv_conveyor_module',
      D: 'sophisticatedbackpacks:upgrade_base',
      A: 'gtceu:aluminium_screw'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:advanced_refill_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      A: 'gtceu:stainless_steel_screw',
      C: 'gtceu:hv_robot_arm',
      D: 'sophisticatedbackpacks:refill_upgrade',
      E: 'gtceu:hv_conveyor_module',
      B: '#gtceu:circuits/hv'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:smelting_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      C: 'gtceu:red_alloy_plate',
      B: 'gtceu:gold_spring',
      D: 'sophisticatedbackpacks:upgrade_base',
      A: 'gtceu:steel_screw',
      E: 'minecraft:furnace'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:auto_smelting_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      E: 'gtceu:small_aluminium_gear',
      A: 'gtceu:aluminium_screw',
      C: 'gtceu:mv_conveyor_module',
      D: 'sophisticatedbackpacks:smelting_upgrade',
      B: '#gtceu:circuits/mv'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:blasting_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      C: 'gtceu:red_alloy_plate',
      B: 'gtceu:gold_spring',
      D: 'sophisticatedbackpacks:upgrade_base',
      A: 'gtceu:steel_screw',
      E: 'minecraft:blast_furnace'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:auto_blasting_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      E: 'gtceu:small_aluminium_gear',
      D: 'sophisticatedbackpacks:blasting_upgrade',
      A: 'gtceu:aluminium_screw',
      C: 'gtceu:mv_conveyor_module',
      B: '#gtceu:circuits/mv'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:smoking_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      C: 'gtceu:red_alloy_plate',
      B: 'gtceu:gold_spring',
      D: 'sophisticatedbackpacks:upgrade_base',
      A: 'gtceu:steel_screw',
      E: 'minecraft:smoker'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:auto_smoking_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      E: 'gtceu:small_aluminium_gear',
      A: 'gtceu:aluminium_screw',
      C: 'gtceu:mv_conveyor_module',
      B: '#gtceu:circuits/mv',
      D: 'sophisticatedbackpacks:smoking_upgrade'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:crafting_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      C: 'gtceu:red_alloy_plate',
      B: 'gtceu:gold_spring',
      E: 'craftingstation:crafting_station',
      D: 'sophisticatedbackpacks:upgrade_base',
      A: 'gtceu:steel_screw'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:stonecutter_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      C: 'gtceu:red_alloy_plate',
      B: 'gtceu:gold_spring',
      D: 'sophisticatedbackpacks:upgrade_base',
      A: 'gtceu:steel_screw',
      E: 'minecraft:stonecutter'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:stack_upgrade_starter_tier'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      B: 'gtceu:gold_spring',
      C: 'gtceu:lv_electric_piston',
      D: 'sophisticatedbackpacks:upgrade_base',
      A: 'gtceu:steel_screw',
      E: '#gtceu:circuits/mv'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:stack_upgrade_tier_1'
      ),
    [
      'ABA',
      'CDC',
      'ABA'
    ], {
      A: 'gtceu:aluminium_screw',
      B: '#gtceu:circuits/mv',
      C: 'gtceu:mv_electric_piston',
      D: 'sophisticatedbackpacks:stack_upgrade_starter_tier'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:stack_upgrade_tier_2'
      ),
    [
      'ABA',
      'CDC',
      'ABA'
    ], {
      C: 'gtceu:hv_electric_piston',
      D: 'sophisticatedbackpacks:stack_upgrade_tier_1',
      A: 'gtceu:stainless_steel_screw',
      B: '#gtceu:circuits/hv'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:jukebox_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      C: 'gtceu:red_alloy_plate',
      B: 'gtceu:gold_spring',
      D: 'sophisticatedbackpacks:upgrade_base',
      A: 'gtceu:steel_screw',
      E: 'minecraft:jukebox'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:advanced_jukebox_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      C: 'gtceu:small_aluminium_gear',
      A: 'gtceu:aluminium_screw',
      B: '#gtceu:circuits/lv',
      D: 'sophisticatedbackpacks:jukebox_upgrade',
      E: 'gtceu:aluminium_plate'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:tool_swapper_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      A: 'gtceu:aluminium_screw',
      B: 'gtceu:gold_spring',
      C: 'gtceu:mv_robot_arm',
      D: 'sophisticatedbackpacks:upgrade_base',
      E: '#gtceu:circuits/mv'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:tank_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      E: 'gtceu:lv_electric_pump',
      B: 'gtceu:gold_spring',
      D: 'sophisticatedbackpacks:upgrade_base',
      A: 'gtceu:steel_screw',
      C: 'gtceu:bronze_drum'
    }
  )
  event.shaped(
    Item.of(
      'create_new_age:reinforced_motor'
      ),
    [
      'ABC',
      'DEF',
      'ABC'
    ], {
      B: 'gtceu:magnetic_steel_rod',
      A: 'gtceu:gold_single_cable',
      C: 'gtceu:electrum_double_wire',
      E: 'gtceu:hv_machine_hull',
      F: 'gtceu:stainless_steel_rod',
      D: '#gtceu:circuits/hv'
    }
  )
  event.shaped(
    Item.of(
      'create_new_age:advanced_motor'
      ),
    [
      'ABC',
      'DEF',
      'ABC'
    ], {
      B: 'gtceu:magnetic_steel_rod',
      C: 'gtceu:cupronickel_quadruple_wire',
      E: 'gtceu:mv_machine_hull',
      A: 'gtceu:copper_single_cable',
      D: '#gtceu:circuits/mv',
      F: 'coregregation:andesite_alloy_rod'
    }
  )
  event.shaped(
    Item.of(
      'create_new_age:basic_motor'
      ),
    [
      'ABC',
      'DEF',
      'ABC'
    ], {
      B: 'gtceu:magnetic_iron_rod',
      D: '#gtceu:circuits/lv',
      C: 'gtceu:copper_double_wire',
      A: 'gtceu:tin_single_cable',
      E: 'gtceu:lv_machine_hull',
      F: 'coregregation:andesite_alloy_rod'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:battery_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      B: 'gtceu:gold_spring',
      E: '#gtceu:circuits/lv',
      C: 'gtceu:lv_lithium_battery',
      D: 'sophisticatedbackpacks:upgrade_base',
      A: 'gtceu:steel_screw'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:pump_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      C: 'gtceu:lv_electric_pump',
      B: 'gtceu:gold_spring',
      D: 'sophisticatedbackpacks:upgrade_base',
      A: 'gtceu:steel_screw',
      E: 'gtceu:steel_plate'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:advanced_pump_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      D: 'sophisticatedbackpacks:pump_upgrade',
      E: 'gtceu:hv_fluid_regulator',
      C: 'gtceu:hv_electric_pump',
      A: 'gtceu:stainless_steel_screw',
      B: '#gtceu:circuits/hv'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:xp_pump_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      B: 'gtceu:gold_spring',
      C: 'create:experience_nugget',
      D: 'sophisticatedbackpacks:pump_upgrade',
      A: 'gtceu:steel_screw',
      E: 'minecraft:iron_bars'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:anvil_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      C: 'gtceu:red_alloy_plate',
      B: 'gtceu:gold_spring',
      E: 'minecraft:anvil',
      D: 'sophisticatedbackpacks:upgrade_base',
      A: 'gtceu:invar_screw'
    }
  )
  event.shaped(
    Item.of(
      'sophisticatedbackpacks:smithing_upgrade'
      ),
    [
      'ABA',
      'CDC',
      'AEA'
    ], {
      C: 'gtceu:red_alloy_plate',
      E: 'minecraft:smithing_table',
      B: 'gtceu:gold_spring',
      D: 'sophisticatedbackpacks:upgrade_base',
      A: 'gtceu:invar_screw'
    }
  )


    event.shaped(
            Item.of('toolbelt:belt'),
            [
                    'ABA',
                    'CDC',
                    'EFE'
            ],
            {
                    C: 'minecraft:leather',
                    D: 'gtceu:steel_ring',
                    E: 'toolbelt:pouch',
                    B: Item.of('tconstruct:tough_binding', '{Material:"tconstruct:leather"}').weakNBT(),
                    A: 'minecraft:string',
                    F: '#forge:tools/knives'
            }
    )
    event.shaped(
            Item.of('toolbelt:pouch'),
            [
                    'ABA',
                    'CDE',
                    'BBB'
            ],
            {
                    B: 'minecraft:leather',
                    C: 'gtceu:gold_ring',
                    E: 'gtceu:gold_bolt',
                    A: 'minecraft:string',
                    D: '#forge:tools/knives'
            }
    )
    event.shaped(
            Item.of('coregregation:flint_shard', 2),
            [
                    ' A ',
                    ' B ',
                    '   '
            ],
            {
                    B: 'minecraft:flint',
                    A: '#forge:tools/hammers'
            }
    )
    event.shaped(
            Item.of('sophisticatedbackpacks:backpack'),
            [
                    'ABA',
                    'CDC',
                    'BBB'
            ],
            {
                    B: 'minecraft:leather',
                    C: 'gtceu:steel_ring',
                    A: Item.of('tconstruct:tough_binding', '{Material:"tconstruct:leather"}').weakNBT(),
                    D: 'minecraft:chest'
            }
    )

    event.shaped(
            Item.of('coregregation:casing_assembling_mechanism'),
            [
                    'ABA',
                    'CDE',
                    'FGH'
            ],
            {
                    G: 'gtceu:invar_lighter',
                    H: 'gtceu:basic_electronic_circuit',
                    B: 'gtceu:steel_gearbox',
                    D: 'gtceu:lv_electric_piston',
                    E: 'gtceu:tin_single_cable',
                    C: 'gtceu:long_steel_rod',
                    F: 'gtceu:invar_rod',
                    A: 'gtceu:invar_screw'
            }
    )
    event.shaped(
            Item.of('minecraft:stone_button', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    B: 'minecraft:stone_pressure_plate',
                    A: '#forge:tools/saws'
            }
    )
    event.shaped(
            Item.of('functionalstorage:framed_1'),
            [
                    'AAA',
                    'ABA',
                    'AAA'
            ],
            {
                    A: 'gtceu:iron_rod',
                    B: '#congregation:1x_drawers'
            }
    )
    event.shaped(
            Item.of('functionalstorage:framed_2'),
            [
                    'AAA',
                    'ABA',
                    'AAA'
            ],
            {
                    A: 'gtceu:iron_rod',
                    B: '#congregation:2x_drawers'
            }
    )
    event.shaped(
            Item.of('functionalstorage:framed_4'),
            [
                    'AAA',
                    'ABA',
                    'AAA'
            ],
            {
                    A: 'gtceu:iron_rod',
                    B: '#congregation:4x_drawers'
            }
    )
    event.shaped(
            Item.of('minecraft:nether_bricks', 2),
            [
                    'AAA',
                    'ABA',
                    'AAA'
            ],
            {
                    A: 'minecraft:nether_brick',
                    B: 'coregregation:chisel_with_mortar'
            }
    ).replaceIngredient('coregregation:chisel_with_mortar', 'rechiseled:chisel')
    event.shaped(
            Item.of('coregregation:fire_starter'),
            [
                    'AB ',
                    'CA ',
                    '   '
            ],
            {
                    C: 'coregregation:flint_shard',
                    B: 'coregregation:plant_string',
                    A: 'minecraft:stick'
            }
    )
    event.shaped(
            Item.of('coregregation:steam_centrifugal_unit'),
            [
                    'ABA',
                    'CDC',
                    'ABA'
            ],
            {
                    C: 'coregregation:tombac_gear',
                    D: 'gtceu:industrial_steam_casing',
                    B: 'gtceu:steel_gearbox',
                    A: 'gtceu:steel_screw'
            }
    )
    event.shaped(
            Item.of('coregregation:large_steam_forge_hammer'),
            [
                    'ABA',
                    'CDC',
                    'ABA'
            ],
            {
                    C: 'gtceu:bronze_frame',
                    B: 'coregregation:double_tombac_plate',
                    D: 'gtceu:lp_steam_forge_hammer',
                    A: 'gtceu:bismuth_bronze_screw'
            }
    )
    event.shaped(
            Item.of('coregregation:steam_foundry'),
            [
                    'ABA',
                    'CDC',
                    'ABA'
            ],
            {
                    B: 'coregregation:tombac_plate',
                    D: 'gtceu:lp_steam_alloy_smelter',
                    A: 'gtceu:bronze_screw',
                    C: 'gtceu:bronze_small_fluid_pipe'
            }
    )
    event.shaped(
            Item.of('coregregation:steam_crusher'),
            [
                    'ABA',
                    'CDC',
                    'AEA'
            ],
            {
                    D: 'gtceu:lp_steam_compressor',
                    B: 'coregregation:tombac_plate',
                    C: 'coregregation:small_tombac_gear',
                    E: 'coregregation:double_tombac_plate',
                    A: 'gtceu:bronze_screw'
            }
    )
    event.shaped(
            Item.of('coregregation:steam_sucker'),
            [
                    'ABA',
                    'CDE',
                    'ABA'
            ],
            {
                    B: 'coregregation:tombac_plate',
                    E: 'gtceu:bronze_large_fluid_pipe',
                    D: 'gtceu:lp_steam_extractor',
                    A: 'gtceu:bronze_screw',
                    C: 'minecraft:piston'
            }
    )
    event.shaped(
            Item.of('coregregation:steam_mixing_vessel'),
            [
                    'ABA',
                    'CDC',
                    'AEA'
            ],
            {
                    C: 'coregregation:tombac_rod',
                    B: 'gtceu:steel_gearbox',
                    D: 'gtceu:industrial_steam_casing',
                    E: 'coregregation:tombac_gear',
                    A: 'gtceu:steel_screw'
            }
    )
    event.shaped(
            Item.of('coregregation:steam_ore_washing_plant'),
            [
                    'ABA',
                    'CDC',
                    'AEA'
            ],
            {
                    C: 'gtceu:steel_gearbox',
                    B: 'coregregation:tombac_gear',
                    D: 'gtceu:industrial_steam_casing',
                    A: 'gtceu:steel_screw',
                    E: 'gtceu:bronze_rotor'
            }
    )
    event.shaped(
            Item.of('coregregation:steam_fluid_input_hatch'),
            [
                    'ABA',
                    'CDC',
                    'AEA'
            ],
            {
                    E: 'gtceu:bronze_drum',
                    A: 'coregregation:tombac_screw',
                    C: 'coregregation:tombac_bolt',
                    D: 'gtceu:bronze_machine_casing',
                    B: 'gtceu:bronze_normal_fluid_pipe'
            }
    )
    event.shapeless(
            Item.of('coregregation:smokeless_powder_dust'),
            [
                    'createbigcannons:nitropowder'
            ]
    )
    event.shaped(
            Item.of('coregregation:electric_oven'),
            [
                    'ABA',
                    'CDC',
                    'ECE'
            ],
            {
                    C: '#gtceu:circuits/lv',
                    D: 'coregregation:porcelain_enameled_steel_casing',
                    E: 'gtceu:tin_single_cable',
                    A: 'gtceu:copper_quadruple_wire',
                    B: 'minecraft:smoker'
            }
    )
    event.shaped(
            Item.of('coregregation:electric_cooking_pot'),
            [
                    'ABA',
                    'CDC',
                    'EFE'
            ],
            {
                    C: '#gtceu:circuits/lv',
                    A: 'gtceu:lv_electric_pump',
                    F: 'create:whisk',
                    D: 'coregregation:porcelain_enameled_steel_casing',
                    B: 'coregregation:andesite_alloy_gear',
                    E: 'gtceu:tin_single_cable'
            }
    )
    event.shapeless(
            Item.of('coregregation:flint_knife'),
            [
                    Item.of('farmersdelight:flint_knife').weakNBT()
            ]
    )

  event.shaped(
    Item.of(
    'farm_and_charm:plow'),
    [
      'ABA',
      'CDC',
      'EFE'
    ], {
      F: 'createbigcannons:pair_of_cannon_wheels',
      C: 'gtceu:iron_plate',
      E: 'gtceu:iron_rod',
      D: 'gtceu:wood_plate',
      A: 'gtceu:iron_screw',
      B: 'gtceu:iron_scythe'
    }
  ).damageIngredient(
    'gtceu:iron_scythe', '99999');
  event.shaped(
    Item.of(
      'farm_and_charm:window_sill'
      ),
    [
      'ABA',
      'CDC',
      '   '
    ], {
      B: '#forge:tools/mallets',
      C: 'gtceu:wood_bolt',
      D: 'gtceu:wood_plate',
      A: 'minecraft:flower_pot'
    }
  )
  event.shaped(
    Item.of(
      'farm_and_charm:tool_rack'),
    [
      'ABA',
      'CCC',
      'D E'
    ], {
      C: 'gtceu:iron_ring',
      E: '#forge:tools/screwdrivers',
      B: 'gtceu:iron_rod',
      D: '#forge:tools/hammers',
      A: 'gtceu:iron_screw'
    }
  )
  event.shapeless(
    Item.of('minecraft:oak_log'),
    [
      'vinery:apple_log'
    ]
  )
  event.shapeless(
    Item.of('vinery:apple_log'),
    [
      'minecraft:oak_log'
    ]
  )
  event.shapeless(
    Item.of('vinery:apple_wood'),
    [
      'minecraft:oak_wood'
    ]
  )
  event.shapeless(
    Item.of('minecraft:oak_wood'),
    [
      'vinery:apple_wood'
    ]
  )
  event.shaped(
    Item.of(
      'farm_and_charm:chicken_feed'
      ),
    [
      'AAA',
      'ABC',
      '   '
    ], {
      C: '#forge:tools/knives',
      B: 'minecraft:carrot',
      A: '#forge:seeds'
    }
  )
  event.shaped(
    Item.of(
      'farm_and_charm:horse_fodder'
      ),
    [
      'AAB',
      'BC ',
      '   '
    ], {
      B: 'minecraft:apple',
      A: 'minecraft:wheat',
      C: 'minecraft:carrot'
    }
  )
  event.shaped(
    Item.of(
      'farm_and_charm:pet_bowl'),
    [
      '   ',
      ' A ',
      ' B '
    ], {
      A: '#minecraft:planks',
      B: '#forge:tools/knives'
    }
  )
  event.shaped(
    Item.of(
      'farm_and_charm:chicken_nest'
      ),
    [
      '   ',
      'A A',
      ' A '
    ], {
      A: 'minecraft:wheat'
    }
  )
  event.shaped(
    Item.of(
      'gtceu:magnetic_iron_bolt',
      2),
    [
      'A  ',
      ' B ',
      '   '
    ], {
      B: 'gtceu:magnetic_iron_rod',
      A: '#forge:tools/saws'
    }
  )
  event.shaped(
    Item.of(
      'gtceu:magnetic_iron_screw'
      ),
    [
      'AB ',
      'B  ',
      '   '
    ], {
      B: 'gtceu:magnetic_iron_bolt',
      A: '#forge:tools/files'
    }
  )





//to be sorted
    event.shaped(
            Item.of('tconstruct:bamboo_armor_stand'),
            [
                    'ABA',
                    'CBD',
                    'EFE'
            ],
            {
                    B: 'minecraft:bamboo',
                    A: 'gtceu:wood_bolt',
                    E: 'gtceu:wood_plate',
                    D: '#forge:tools/saws',
                    F: '#minecraft:wooden_pressure_plates',
                    C: '#forge:tools/mallets'
            }
    )
    event.shaped(
            Item.of('tconstruct:clear_armor_stand'),
            [
                    'ABA',
                    'CBD',
                    'EFE'
            ],
            {
                    F: 'create:framed_glass_trapdoor',
                    A: 'gtceu:iron_bolt',
                    B: 'gtceu:iron_rod',
                    E: 'tconstruct:clear_glass_pane',
                    C: '#forge:tools/hammers',
                    D: '#forge:tools/saws'
            }
    )
    event.shaped(
            Item.of('tconstruct:bone_armor_stand'),
            [
                    'ABA',
                    'CBD',
                    'EFE'
            ],
            {
                    F: 'minecraft:polished_blackstone_pressure_plate',
                    A: 'gtceu:iron_bolt',
                    E: 'gtceu:iron_plate',
                    C: '#forge:tools/hammers',
                    D: '#forge:tools/files',
                    B: 'minecraft:bone'
            }
    )
    event.shaped(
            Item.of('tconstruct:necrotic_bone_armor_stand'),
            [
                    'ABA',
                    'CBD',
                    'EFE'
            ],
            {
                    F: 'minecraft:polished_blackstone_pressure_plate',
                    A: 'gtceu:iron_bolt',
                    E: 'gtceu:iron_plate',
                    C: '#forge:tools/hammers',
                    D: '#forge:tools/files',
                    B: "tconstruct:necrotic_bone"
            }
    )
    event.shaped(
            Item.of('superbwarfare:ge_helmet_m_35'),
            [
                    'AAA',
                    'ABA',
                    '   '
            ],
            {
                    A: 'gtceu:black_steel_plate',
                    B: '#forge:tools/hammers'
            }
    )
    event.shaped(
            Item.of('coregregation:silicon_crucible'),
            [
                    'AAA',
                    'BCB',
                    'DED'
            ],
            {
                    B: 'gtceu:mv_electric_furnace',
                    A: '#gtceu:circuits/mv',
                    D: 'gtceu:copper_single_cable',
                    E: 'gtceu:mv_electric_pump',
                    C: 'gtceu:heatproof_machine_casing'
            }
    )
    event.shaped(
            Item.of('gtceu:tiny_silicon_dust', 9),
            [
                    '   ',
                    ' A ',
                    '   '
            ],
            {
                    A: 'gtceu:silicon_dust'
            }
    )
    event.shaped(
            Item.of('gtceu:small_silicon_dust', 4),
            [
                    '   ',
                    ' A ',
                    '   '
            ],
            {
                    A: 'gtceu:silicon_dust'
            }
    )
    event.shaped(
            Item.of('coregregation:wafer_stepper'),
            [
                    'ABA',
                    'CDC',
                    'EFE'
            ],
            {
                    C: 'gtceu:mv_robot_arm',
                    D: 'gtceu:mv_laser_engraver',
                    F: 'gtceu:double_magnetic_steel_plate',
                    A: 'gtceu:steel_screw',
                    E: 'gtceu:copper_single_cable',
                    B: 'gtceu:wood_crate'
            }
    )
    event.shaped(
            Item.of('gtceu:bronze_brick_casing'),
            [
                    'ABA',
                    'BCB',
                    'DDD'
            ],
            {
                    A: 'gtceu:bronze_bolt',
                    C: '#forge:tools/hammers',
                    B: 'gtceu:double_bronze_plate',
                    D: 'crusty_chunks:blast_furnace_bricks'
            }
    )
    event.shaped(
            Item.of('gtceu:lp_steam_solid_boiler'),
            [
                    'ABA',
                    'CDE',
                    'AFA'
            ],
            {
                    F: 'ironfurnaces:iron_furnace',
                    E: 'gtceu:bronze_drum',
                    C: 'gtceu:wood_drum',
                    D: 'gtceu:bronze_brick_casing',
                    B: 'gtceu:bronze_normal_fluid_pipe',
                    A: 'gtceu:bronze_screw'
            }
    )
    event.shaped(
            Item.of('gtceu:lp_steam_liquid_boiler'),
            [
                    'ABA',
                    'CDC',
                    'AEA'
            ],
            {
                    C: 'gtceu:bronze_drum',
                    E: 'minecraft:glass',
                    D: 'gtceu:bronze_brick_casing',
                    B: 'gtceu:bronze_normal_fluid_pipe',
                    A: 'gtceu:bronze_screw'
            }
    )
    event.shaped(
            Item.of('gtceu:lp_steam_solar_boiler'),
            [
                    'AAA',
                    'BCD',
                    'EFE'
            ],
            {
                    A: 'gtceu:silver_plate',
                    D: 'gtceu:bronze_drum',
                    B: 'gtceu:wood_drum',
                    C: 'minecraft:glass',
                    F: 'gtceu:bronze_brick_casing',
                    E: 'gtceu:bronze_normal_fluid_pipe'
            }
    )
    event.shaped(
            Item.of('gtceu:steel_brick_casing'),
            [
                    'ABA',
                    'BCB',
                    'DDD'
            ],
            {
                    B: 'gtceu:double_wrought_iron_plate',
                    C: '#forge:tools/hammers',
                    A: 'gtceu:wrought_iron_bolt',
                    D: 'crusty_chunks:blast_furnace_bricks'
            }
    )
    event.shaped(
            Item.of('gtceu:hp_steam_solid_boiler'),
            [
                    'ABA',
                    'CDE',
                    'AFA'
            ],
            {
                    D: 'gtceu:steel_brick_casing',
                    F: 'ironfurnaces:iron_furnace',
                    C: 'gtceu:bronze_drum',
                    B: 'gtceu:tin_alloy_normal_fluid_pipe',
                    E: 'gtceu:steel_drum',
                    A: 'gtceu:wrought_iron_screw'
            }
    )
    event.shaped(
            Item.of('gtceu:hp_steam_liquid_boiler'),
            [
                    'ABA',
                    'EDE',
                    'AFA'
            ],
            {
                    D: 'gtceu:steel_brick_casing',
                    F: 'minecraft:glass',
                    B: 'gtceu:tin_alloy_normal_fluid_pipe',
                    E: 'gtceu:steel_drum',
                    A: 'gtceu:wrought_iron_screw'
            }
    )
    event.shaped(
            Item.of('gtceu:hp_steam_solar_boiler'),
            [
                    'AAA',
                    'BCD',
                    'EFE'
            ],
            {
                    F: 'gtceu:steel_brick_casing',
                    B: 'gtceu:bronze_drum',
                    C: 'minecraft:glass',
                    E: 'gtceu:tin_alloy_normal_fluid_pipe',
                    A: 'gtceu:double_silver_plate',
                    D: 'gtceu:steel_drum'
            }
    )
    event.shaped(
            Item.of('tacz:ammo', {AmmoId:"suffuse:boomstickshot"}),
            [
                    'AAA',
                    'BCB',
                    'AAA'
            ],
            {
                    C: 'coregregation:small_smokeless_powder_dust',
                    B: 'gtceu:steel_nugget',
                    A: 'minecraft:paper'
            }
    )
    event.shaped(
            Item.of('gtceu:bronze_large_boiler'),
            [
                    'ABA',
                    'CDC',
                    'ABA'
            ],
            {
                    C: 'ironfurnaces:iron_furnace',
                    A: '#gtceu:circuits/lv',
                    B: 'gtceu:bronze_large_fluid_pipe',
                    D: 'gtceu:hp_steam_solid_boiler'
            }
    )
    event.shaped(
            Item.of('gtceu:steel_large_boiler'),
            [
                    'ABA',
                    'CDC',
                    'ABA'
            ],
            {
                    D: 'gtceu:bronze_large_boiler',
                    A: '#gtceu:circuits/hv',
                    B: 'gtceu:steel_huge_fluid_pipe',
                    C: 'ironfurnaces:gold_furnace'
            }
    )
    event.shaped(
            Item.of('kubejs:45acp_casing'),
            [
                    '   ',
                    'ABC',
                    '   '
            ],
            {
                    C: "#forge:tools/hammers",
                    A: "#forge:tools/files",
                    B: 'gtceu:brass_plate'
            }
    )
    event.shaped(
            Item.of('kubejs:762x25_casing'),
            [
                    '   ',
                    'ABC',
                    '   '
            ],
            {
                    A: "#forge:tools/hammers",
                    C: "#forge:tools/files",
                    B: 'gtceu:brass_plate'
            }
    )
    event.shaped(
            Item.of('kubejs:45acp_bullets'),
            [
                    ' A ',
                    'BCD',
                    ' A '
            ],
            {
                    D: '#forge:tools/files',
                    C: 'gtceu:copper_plate',
                    B: '#forge:tools/hammers',
                    A: 'gtceu:steel_nugget'
            }
    )
    event.shaped(
            Item.of('kubejs:762x25_bullets'),
            [
                    ' A ',
                    'BCD',
                    ' A '
            ],
            {
                    B: '#forge:tools/files',
                    C: 'gtceu:copper_plate',
                    D: '#forge:tools/hammers',
                    A: 'gtceu:steel_nugget'
            }
    )
    event.shaped(
            Item.of('coregregation:lv_brass_puncher'),
            [
                    'ABA',
                    'CDC',
                    'EFE'
            ],
            {
                    A: '$gtceu:circuits/lv',
                    B: 'gtceu:lv_electric_motor',
                    C: 'gtceu:lv_electric_piston',
                    E: 'gtceu:tin_single_cable',
                    F: 'gtceu:long_steel_rod',
                    D: 'gtceu:lv_machine_hull'
            }
    )
    event.shaped(
            Item.of('coregregation:mv_brass_puncher'),
            [
                    'ABA',
                    'CDC',
                    'EFE'
            ],
            {
                    D: 'gtceu:mv_machine_hull',
                    E: 'gtceu:tin_single_cable',
                    F: 'gtceu:long_steel_rod',
                    A: '#gtceu:circuits/mv',
                    C: 'gtceu:mv_electric_piston',
                    B: 'gtceu:mv_electric_motor'
            }
    )
    event.shaped(
            Item.of('coregregation:hv_brass_puncher'),
            [
                    'ABA',
                    'CDC',
                    'EFE'
            ],
            {
                    C: 'gtceu:hv_electric_piston',
                    A: '#gtceu:circuits/hv',
                    E: 'gtceu:gold_single_cable',
                    B: 'gtceu:hv_electric_motor',
                    D: 'gtceu:hv_machine_hull',
                    F: 'gtceu:long_steel_rod'
            }
    )

  
});
PlayerEvents.loggedIn(event => {
  event.server.runCommandSilent('gamerule naturalRegeneration true')
});