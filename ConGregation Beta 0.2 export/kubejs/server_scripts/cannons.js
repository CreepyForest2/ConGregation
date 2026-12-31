   ServerEvents.recipes(event => {
     event.shaped(
       Item.of('createbigcannons:cannon_mount'),
       [
         'ABA',
         'CDC',
         'EFE'
       ], {
         C: 'gtceu:double_steel_plate',
         D: 'createbigcannons:fixed_cannon_mount',
         B: 'gtceu:long_steel_rod',
         E: 'gtceu:steel_screw',
         F: 'create:vertical_gearbox',
         A: 'gtceu:steel_plate'
       }
     )
     event.shaped(
       Item.of('createbigcannons:fixed_cannon_mount'),
       [
         'ABA',
         'CDC',
         'ABA'
       ], {
         C: 'gtceu:red_alloy_plate',
         B: 'gtceu:double_steel_plate',
         D: 'create:andesite_casing',
         A: 'gtceu:steel_screw'
       }
     )
     event.shaped(
       Item.of('createbigcannons:cannon_mount_extension'),
       [
         'ABA',
         'CDE',
         'ABA'
       ], {
         C: '#forge:tools/screwdrivers',
         D: 'create:andesite_casing',
         E: '#forge:tools/files',
         A: 'gtceu:steel_screw',
         B: 'coregregation:andesite_alloy_rod'
       }
     )
     event.shaped(
       Item.of('createbigcannons:log_cannon_end'),
       [
         'A  ',
         '   ',
         '  B'
       ], {
         B: '#forge:tools/saws',
         A: 'minecraft:oak_log'
       }
     )
     event.shaped(
       Item.of('createbigcannons:log_cannon_chamber'),
       [
         '   ',
         '   ',
         'A B'
       ], {
         A: '#forge:tools/saws',
         B: 'minecraft:oak_log'
       }
     )
     event.shaped(
       Item.of('createbigcannons:wrought_iron_cannon_end'),
       [
         'ABA',
         'BCB',
         'DEF'
       ], {
         F: '#forge:tools/screwdrivers',
         C: 'gtceu:double_wrought_iron_plate',
         D: '#forge:tools/hammers',
         E: 'gtceu:wrought_iron_bolt',
         B: 'gtceu:wrought_iron_plate',
         A: 'gtceu:wrought_iron_screw'
       }
     )
     event.shaped(
       Item.of('createbigcannons:wrought_iron_cannon_chamber'),
       [
         'ABA',
         'CDC',
         'ABA'
       ], {
         A: 'gtceu:double_wrought_iron_plate',
         D: '#forge:tools/hammers',
         B: 'gtceu:wrought_iron_bolt',
         C: 'gtceu:wrought_iron_plate'
       }
     )
     event.shaped(
       Item.of('createbigcannons:cannon_loader'),
       [
         'ABA',
         'CDC',
         'AEA'
       ], {
         C: 'coregregation:small_andesite_alloy_gear',
         D: 'create:gearbox',
         B: '#forge:tools/screwdrivers',
         A: 'gtceu:steel_screw',
         E: '#forge:tools/wrenches'
       }
     )
     event.shaped(
       Item.of('createbigcannons:ram_head'),
       [
         'ABA',
         'CDE',
         '   '
       ], {
         E: '#forge:tools/saws',
         D: 'create:piston_extension_pole',
         A: 'gtceu:wood_bolt',
         C: '#forge:tools/mallets',
         B: 'minecraft:oak_slab'
       }
     )
     event.shaped(
       Item.of('createbigcannons:worm_head'),
       [
         'AAA',
         'BCB',
         'D E'
       ], {
         D: '#forge:tools/screwdrivers',
         C: 'create:piston_extension_pole',
         A: 'gtceu:wrought_iron_rod',
         E: '#forge:tools/hammers',
         B: 'coregregation:andesite_alloy_screw'
       }
     )
     event.shaped(
       Item.of('superbwarfare:primer'),
       [
         ' A ',
         'BCD',
         ' E '
       ], {
         B: '#forge:tools/hammers',
         E: 'gtceu:steel_bolt',
         D: '#forge:tools/files',
         C: 'gtceu:brass_plate',
         A: 'coregregation:flint_shard'
       }
     )
     event.shaped(
       Item.of('createbigcannons:solid_shot'),
       [
         'ABC',
         'DED',
         ' B '
       ], {
         E: 'gtceu:wrought_iron_block',
         A: '#forge:tools/hammers',
         D: 'gtceu:wrought_iron_bolt',
         C: '#forge:tools/files',
         B: 'gtceu:wrought_iron_plate'
       }
     )
     event.shaped(
       Item.of('createbigcannons:ap_shot'),
       [
         'ABA',
         'CDE',
         '   '
       ], {
         A: 'gtceu:iron_plate',
         B: 'gtceu:iron_rod',
         C: '#forge:tools/hammers',
         D: 'createbigcannons:solid_shot',
         E: '#forge:tools/files'
       }
     )
     event.shaped(
       Item.of('createbigcannons:mortar_stone'),
       [
         'ABC',
         'BBB',
         'DED'
       ], {
         B: 'minecraft:stone',
         A: '#forge:tools/hammers',
         C: '#forge:tools/files',
         D: 'gtceu:steel_screw',
         E: 'gtceu:wrought_iron_plate'
       }
     )
     event.shaped(
       Item.of('createbigcannons:bag_of_grapeshot'),
       [
         'AAA',
         'BCB',
         'BDB'
       ], {
         C: 'createbigcannons:shot_balls',
         A: 'minecraft:string',
         B: 'minecraft:white_wool',
         D: 'gtceu:wrought_iron_plate'
       }
     )
     event.shapeless(
       Item.of('createbigcannons:shot_balls'),
       [
         'gtceu:lead_nugget',
         'gtceu:lead_nugget',
         'gtceu:lead_nugget',
         'gtceu:lead_nugget',
         'gtceu:lead_nugget',
         'gtceu:lead_nugget',
         'gtceu:lead_nugget',
         'gtceu:lead_nugget'
       ]
     )
     event.shaped(
       Item.of('createbigcannons:smoke_shell'),
       [
         'ABA',
         'ACA',
         'DED'
       ], {
         C: 'minecraft:hay_block',
         A: 'gtceu:iron_plate',
         D: 'gtceu:wrought_iron_bolt',
         E: 'gtceu:wrought_iron_plate',
         B: 'coregregation:flint_shard'
       }
     )
     event.shaped(
       Item.of('createbigcannons:impact_fuze'),
       [
         ' A ',
         'BCD',
         ' E '
       ], {
         D: '#forge:tools/screwdrivers',
         C: 'gtceu:iron_plate',
         E: 'gtceu:steel_bolt',
         B: '#forge:tools/files',
         A: 'minecraft:stone_button'
       }
     )
     event.shaped(
       Item.of('createbigcannons:timed_fuze'),
       [
         'ABC',
         'DED',
         'FGF'
       ], {
         C: '#forge:tools/screwdrivers',
         E: 'gtceu:iron_plate',
         A: '#forge:tools/files',
         G: 'gtceu:red_alloy_bolt',
         F: 'gtceu:steel_screw',
         D: '#gtceu:circuits/ulv',
         B: 'minecraft:stone_button'
       }
     )
     event.shaped(
       Item.of('createbigcannons:wired_fuze'),
       [
         'ABC',
         'DED',
         ' F '
       ], {
         A: '#forge:tools/screwdrivers',
         E: 'gtceu:iron_plate',
         B: 'gtceu:small_red_alloy_spring',
         F: 'gtceu:steel_bolt',
         C: '#forge:tools/files',
         D: 'gtceu:steel_screw'
       }
     )
     event.shaped(
       Item.of('createbigcannons:cannon_welder'),
       [
         'ABC',
         'DED',
         ' B '
       ], {
         C: 'gtceu:copper_double_wire',
         A: 'create:copper_valve_handle',
         B: 'gtceu:brass_plate',
         D: 'gtceu:double_brass_plate',
         E: 'minecraft:lava_bucket'
       }
     )
     event.shaped(
       Item.of('createbigcannons:gas_mask'),
       [
         'ABA',
         'BCB',
         ' D '
       ], {
         D: 'gtceu:mask_filter',
         B: 'gtceu:rubber_plate',
         C: 'minecraft:glass_pane',
         A: 'minecraft:string'
       }
     )
     event.shaped(
       Item.of('createbigcannons:cannon_carriage'),
       [
         'ABA',
         'AAA',
         'CDC'
       ], {
         C: 'createbigcannons:pair_of_cannon_wheels',
         A: 'gtceu:treated_wood_plate',
         D: 'gtceu:steel_rod',
         B: 'gtceu:long_steel_rod'
       }
     )
     event.shaped(
       Item.of('createbigcannons:pair_of_cannon_wheels'),
       [
         'AB ',
         'BCB',
         ' B '
       ], {
         B: 'gtceu:iron_rod',
         C: 'gtceu:treated_wood_plate',
         A: '#forge:tools/hammers'
       }
     )
     event.shaped(
       Item.of('createbigcannons:quickfiring_mechanism'),
       [
         'ABC',
         'DED',
         'FDF'
       ], {
         A: '#forge:tools/screwdrivers',
         B: 'create:shaft',
         E: 'coregregation:andesite_alloy_gear',
         F: 'gtceu:steel_screw',
         D: 'gtceu:wrought_iron_plate',
         C: '#forge:tools/wrenches'
       }
     )
     event.shaped(
       Item.of('createbigcannons:autocannon_ammo_container'),
       [
         'ABA',
         'ACA',
         'AAA'
       ], {
         B: Item.of('tconstruct:tool_handle',
           '{Material:"tconstruct:steel"}').weakNBT(),
         C: 'minecraft:chest',
         A: 'gtceu:steel_plate'
       }
     )
     event.shapeless(
       Item.of('createbigcannons:recoil_spring'),
       [
         'gtceu:steel_spring'
       ]
     )
     event.shaped(
       Item.of('createbigcannons:cannon_drill'),
       [
         'ABA',
         'CDC',
         'EFE'
       ], {
         C: 'gtceu:copper_small_fluid_pipe',
         F: 'create:gearbox',
         E: 'gtceu:small_steel_gear',
         B: 'gtceu:steel_drill_head',
         A: 'gtceu:steel_screw',
         D: '#forge:tools/wrenches'
       }
     )
     event.shaped(
       Item.of('createbigcannons:cannon_builder'),
       [
         'ABA',
         'CDC',
         'EFE'
       ], {
         D: 'create:gearbox',
         B: 'gtceu:double_steel_plate',
         C: 'gtceu:small_steel_gear',
         E: 'gtceu:steel_screw',
         F: '#forge:tools/wrenches',
         A: 'gtceu:steel_plate'
       }
     )
     event.shaped(
       Item.of('create:potato_cannon'),
       [
         'ABC',
         'DEF',
         'ABG'
       ], {
         A: 'gtceu:copper_plate',
         G: '#forge:tools/screwdrivers',
         E: 'create:mechanical_pump',
         C: '#forge:tools/hammers',
         D: 'create:fluid_tank',
         B: 'gtceu:copper_screw',
         F: 'gtceu:copper_large_fluid_pipe'
       }
     )
     event.shapeless(
       Item.of('createbigcannons:empty_machine_gun_round'),
       [
         'kubejs:308_casing'
       ]
     )
     event.shapeless(
       Item.of('kubejs:308_casing'),
       [
         'createbigcannons:empty_machine_gun_round'
       ]
     )
     event.shapeless(
       Item.of('createbigcannons:machine_gun_round'),
       [
         Item.of('tacz:ammo', '{AmmoId:"tacz:308"}').weakNBT()
       ]
     )
     event.shapeless(
       Item.of('tacz:ammo', '{AmmoId:"tacz:308"}').weakNBT(),
       [
         'createbigcannons:machine_gun_round'
       ]
     )
     event.shapeless(
       Item.of('gtceu:steel_spring'),
       [
         'createbigcannons:recoil_spring'
       ]
     )
     event.shapeless(
       Item.of('createbigcannons:empty_autocannon_cartridge'),
       [
         'kubejs:50bmg_casing'
       ]
     )
     event.shapeless(
       Item.of('kubejs:50bmg_casing'),
       [
         'createbigcannons:empty_autocannon_cartridge'
       ]
     )
     event.shaped(
       Item.of('createbigcannons:ap_autocannon_round'),
       [
         '   ',
         'AB ',
         '   '
       ], {
         B: 'gtceu:steel_rod',
         A: '#forge:tools/files'
       }
     )
     event.shaped(
       Item.of('createbigcannons:flak_autocannon_round'),
       [
         ' A ',
         'BC ',
         ' D '
       ], {
         A: 'gtceu:iron_rod',
         C: 'createbigcannons:shot_balls',
         B: '#forge:tools/files',
         D: 'gtceu:wrought_iron_plate'
       }
     )
   });