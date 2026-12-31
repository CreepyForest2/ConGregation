ServerEvents.recipes(event => {
//ORGAIZE THIS SCRIPT OR GET FUCKED

//random
event.recipes.create.mixing('3x gtceu:bronze_dust', ['gtceu:copper_dust','gtceu:copper_dust','gtceu:copper_dust', 'gtceu:tin_dust']).superheated();
event.recipes.create.mixing('3x gtceu:brass_dust', ['gtceu:copper_dust','gtceu:copper_dust','gtceu:copper_dust', 'gtceu:zinc_dust']).heated();
event.recipes.create.compacting('gtceu:firebricks', ['gtceu:firebrick','gtceu:firebrick','gtceu:firebrick','gtceu:firebrick','gtceu:firebrick','gtceu:firebrick', 'gtceu:gypsum_dust', 'gtceu:gypsum_dust', Fluid.of('gtceu:concrete', 864)]);
event.recipes.create.mixing(Fluid.of('gtceu:rubber', 72), ['gtceu:rubber_ingot']).superheated();
event.recipes.create.haunting(Item.of('gtceu:small_netherrack_dust').withChance(0.25), 'gtceu:andesite_dust');
event.recipes.create.compacting('minecraft:netherrack', '4x gtceu:netherrack_dust');
event.recipes.create.mixing('create:rose_quartz', ['16x minecraft:redstone', 'gtceu:certus_quartz_gem']).heated();
event.recipes.create.mixing('create:pulp', [Fluid.of('minecraft:water', 250), '3x gtceu:wood_dust']);
event.recipes.create.mixing(Fluid.of('gtceu:concrete', 864), [Fluid.of('minecraft:water', 800), 'gtceu:calcite_dust', '2x gtceu:stone_dust', '2x gtceu:gypsum_dust']).heated();
event.recipes.create.mixing('create:blaze_cake_base', ['createaddition:cake_base','5x gtceu:netherrack_dust']);
event.recipes.create.mixing('createaddition:cake_base', [Fluid.of('minecraft:milk', 250), '2x minecraft:egg', '2x farmersdelight:wheat_dough','2x minecraft:sugar']);
event.recipes.create.crushing([ Item.of('gtceu:diorite_dust').withChance(0.75)], '#chipped:diorite');
event.recipes.create.crushing([ Item.of('gtceu:granite_dust').withChance(0.75)], '#chipped:granite');
event.recipes.create.crushing([ Item.of('gtceu:obsidian_dust').withChance(0.75)], '#chipped:obsidian');
event.recipes.create.crushing([ Item.of('gtceu:wood_dust').withChance(0.75)], '#minecraft:logs');
event.recipes.create.mixing('2x gtceu:fireclay_dust', ['gtceu:clay_dust', 'gtceu:brick_dust']);
event.recipes.create.mixing(Item.of('farmersdelight:melon_popsicle'), [Item.of('2x gtceu:ice_dust'), Item.of('minecraft:sugar'), Item.of('minecraft:melon_slice'), Item.of('#forge:rods/wooden'), Fluid.of('minecraft:water', 100)]);
event.recipes.create.mixing('8x crusty_chunks:blast_clay', ['4x #minecraft:sand', '4x gtceu:brick_dust', 'gtceu:small_iron_dust', '2x gtceu:granite_dust', '2x gtceu:diorite_dust', Fluid.of('minecraft:water', 250)]);
event.recipes.create.pressing('coregregation:andesite_alloy_plate', 'coregregation:double_andesite_alloy_sheet');
event.recipes.create.mixing('tconstruct:nether_grout', [Fluid.of('minecraft:lava', 1000),'2x minecraft:soul_sand','2x gtceu:netherrack_dust', '2x minecraft:magma_cream']);
event.recipes.create.compacting('2x tconstruct:scorched_bricks', ['8x tconstruct:scorched_brick', Fluid.of('minecraft:lava', 1000)]);
event.recipes.create.milling([Item.of('createbigcannons:nitropowder')], 'createbigcannons:hardened_nitro');
event.recipes.create.crushing([Item.of('createbigcannons:nitropowder')], 'createbigcannons:hardened_nitro');
event.recipes.create.milling([Item.of('4x gtceu:ice_dust')], '#chipped:ice');
event.recipes.create.crushing([Item.of('4x gtceu:ice_dust')], '#chipped:ice');
event.recipes.create.mixing('createbigcannons:casting_sand', ['#minecraft:sand', 'gtceu:small_olivine_dust', '2x minecraft:clay_ball', Fluid.of('minecraft:water', 500)]);
event.recipes.create.compacting('coregregation:industrial_iron_ingot', 'minecraft:iron_ingot').heated();
event.recipes.create.compacting('coregregation:industrial_iron_block', 'minecraft:iron_block').heated();
event.recipes.create.compacting('create:cardboard_block', '9x create:cardboard');
event.recipes.create.mixing(Fluid.of('kubejs:cake_frosting', 500), ['2x minecraft:sugar', 'minecraft:egg', Fluid.of('minecraft:milk', 500)]);
event.recipes.create.mixing(Fluid.of('kubejs:sour_cream', 250), [Fluid.of('minecraft:milk', 250)]).heated();
event.recipes.create.mixing(Item.of('4x farm_and_charm:butter'), [Fluid.of('kubejs:sour_cream', 250)]).heated();
event.recipes.create.mixing(Item.of('2x farm_and_charm:yeast'), [Fluid.of('minecraft:water', 250), 'gtceu:small_sugar_dust', 'gtceu:wheat_dust']).heated();
event.recipes.create.compacting('createdeco:industrial_iron_coin', 'coregregation:industrial_iron_nugget').heated();
event.recipes.create.splashing([Item.of('create:weathered_iron_block')], Item.of('coregregation:industrial_iron_block'));
event.recipes.create.mixing(Fluid.of('coregregation:mortar', 864), [Fluid.of('minecraft:water', 800), '#forge:sand', '2x gtceu:andesite_dust', '2x gtceu:clay_dust']).heated();
event.recipes.create.compacting('4x createdeco:dean_bricks', ['8x minecraft:brick', 'create:ochrum',Fluid.of('coregregation:mortar', 288)]);
event.recipes.create.compacting('4x createdeco:dusk_bricks', ['8x minecraft:brick', 'create:scorchia',Fluid.of('coregregation:mortar', 288)]);
event.recipes.create.compacting('4x createdeco:scarlet_bricks', ['8x minecraft:brick', 'create:crimsite',Fluid.of('coregregation:mortar', 288)]);
event.recipes.create.compacting('4x createdeco:verdant_bricks', ['8x minecraft:brick', 'create:veridium',Fluid.of('coregregation:mortar', 288)]);
event.recipes.create.compacting('4x createdeco:umber_bricks', ['8x minecraft:brick', 'create:scoria',Fluid.of('coregregation:mortar', 288)]);
event.recipes.create.compacting('4x createdeco:blue_bricks', ['8x minecraft:brick', 'create:asurine',Fluid.of('coregregation:mortar', 288)]);
event.recipes.create.compacting('4x createdeco:pearl_bricks', ['8x minecraft:brick', 'create:limestone',Fluid.of('coregregation:mortar', 288)]);
event.recipes.create.compacting('16x architects_palette:abyssaline', ['4x #chipped:obsidian', '4x minecraft:prismarine_shard']);
event.recipes.create.compacting('gtceu:flint_block', ['9x minecraft:flint']);
event.recipes.create.compacting('born_in_chaos_v1:pile_of_skulls', ['4x born_in_chaos_v1:shattered_skull']);
event.recipes.create.compacting('4x born_in_chaos_v1:shattered_skull', ['born_in_chaos_v1:pile_of_skulls']);
event.recipes.create.mixing(Fluid.of('gtceu:wax', 72), ['minecraft:honeycomb']).heated();
event.recipes.create.compacting(['vinery:apple_mash', 'vinery:apple_juice'], ['minecraft:apple', 'vinery:wine_bottle']);
event.recipes.create.mixing("tconstruct:grout",["gtceu:clay_dust","gtceu:andesite_dust","#forge:sand","#forge:gravel",Fluid.of("minecraft:water", 1000)]).heated();
event.recipes.create.mixing("create:dough",["gtceu:wheat_dust", "gtceu:tiny_salt_dust", Fluid.of("minecraft:water", 250)]);
event.recipes.create.mixing("farmersdelight:wheat_dough",["gtceu:wheat_dust", "gtceu:tiny_sugar_dust", Fluid.of("minecraft:water", 250)]);
event.recipes.create.mixing("farmersdelight:wheat_dough",["create:dough", "gtceu:tiny_sugar_dust"]);
event.recipes.create.mixing("culturaldelights:corn_dough",["coregregation:corn_flour", "gtceu:tiny_salt_dust", Fluid.of("minecraft:water", 250)]);

event.recipes.create.filling('gtceu:red_alloy_single_cable', [Fluid.of('gtceu:rubber', 144), 'gtceu:red_alloy_single_wire']);
event.recipes.create.filling('gtceu:tin_single_cable', [Fluid.of('gtceu:rubber', 144), 'gtceu:tin_single_wire']);
event.recipes.create.filling('gtceu:red_alloy_double_cable', [Fluid.of('gtceu:rubber', 144), 'gtceu:red_alloy_double_wire']);
event.recipes.create.filling('gtceu:tin_double_cable', [Fluid.of('gtceu:rubber', 144), 'gtceu:tin_double_wire']);
event.recipes.create.filling('gtceu:red_alloy_quadruple_cable', [Fluid.of('gtceu:rubber', 288), 'gtceu:red_alloy_quadruple_wire']);
event.recipes.create.filling('gtceu:tin_quadruple_cable', [Fluid.of('gtceu:rubber', 288), 'gtceu:tin_quadruple_wire']);
event.recipes.create.filling('gtceu:red_alloy_octal_cable', [Fluid.of('gtceu:rubber', 432), 'gtceu:red_alloy_octal_wire']);
event.recipes.create.filling('gtceu:tin_octal_cable', [Fluid.of('gtceu:rubber', 432), 'gtceu:tin_octal_wire']);
event.recipes.create.filling('gtceu:red_alloy_hex_cable', [Fluid.of('gtceu:rubber', 720), 'gtceu:red_alloy_hex_wire']);
event.recipes.create.filling('gtceu:tin_hex_cable', [Fluid.of('gtceu:rubber', 720), 'gtceu:tin_hex_wire']);






event.recipes.create.cutting([Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"BURST",GunId:"tacz:db_short",HasBulletInBarrel:1b}').weakNBT(), Item.of('gtceu:steel_dust'), Item.of('gtceu:treated_wood_dust')], [Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"SEMI",GunId:"tacz:db_long",HasBulletInBarrel:1b}').weakNBT()]);
event.recipes.create.cutting([Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:1,GunFireMode:"BURST",GunId:"tacz:db_short",HasBulletInBarrel:1b}').weakNBT(), Item.of('gtceu:steel_dust'), Item.of('gtceu:treated_wood_dust')], [Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:1,GunFireMode:"SEMI",GunId:"tacz:db_long",HasBulletInBarrel:1b}').weakNBT()]);
event.recipes.create.cutting([Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:2,GunFireMode:"BURST",GunId:"tacz:db_short",HasBulletInBarrel:1b}').weakNBT(), Item.of('gtceu:steel_dust'), Item.of('gtceu:treated_wood_dust')], [Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:2,GunFireMode:"SEMI",GunId:"tacz:db_long",HasBulletInBarrel:1b}').weakNBT()]);
event.recipes.create.milling([Item.of('coregregation:corn_flour')], Item.of('culturaldelights:corn_cob'));
event.recipes.create.crushing([Item.of('coregregation:corn_flour')], Item.of('culturaldelights:corn_cob'));





event.recipes.create.mixing('4x architects_palette:sunmetal_blend', ['2x #chipped:soul_sand', '2x gtceu:gold_dust', Fluid.of('minecraft:lava', 100)]).heated();
event.recipes.create.mixing('farmersdelight:organic_compost', ['2x minecraft:rotten_flesh', '2x minecraft:bone_meal','2x farmersdelight:straw', Fluid.of('minecraft:water', 500)]);
event.recipes.create.mixing('4x architects_palette:wardstone_blend', ['2x minecraft:nether_wart', 'gtceu:lapis_dust', Fluid.of('minecraft:water', 100)]).heated();
event.recipes.create.mixing('4x architects_palette:oracle_jelly', ['minecraft:chorus_fruit', 'gtceu:amethyst_dust', 'minecraft:sugar', Fluid.of('minecraft:water', 25) ]).heated();
event.recipes.create.mixing('4x architects_palette:nether_brass_blend', ['2x #chipped:soul_sand', 'gtceu:copper_dust', 'gtceu:iron_dust', Fluid.of('minecraft:lava', 100)]).heated();
event.recipes.create.compacting('4x architects_palette:sunmetal_block', '4x architects_palette:sunmetal_brick');
event.recipes.create.compacting('4x architects_palette:entwine_block', ['4x architects_palette:entwine_rod']);
event.recipes.create.compacting('16x architects_palette:scute_block', ['4x minecraft:scute']);
event.recipes.create.compacting('architects_palette:rotten_flesh_block', ['9x minecraft:rotten_flesh']);
event.recipes.create.compacting('architects_palette:unobtanium_block', ['4x architects_palette:unobtanium']);
event.recipes.create.compacting('4x architects_palette:nether_brass_block', ['4x architects_palette:nether_brass_ingot']);
event.recipes.create.compacting('4x architects_palette:wardstone', ['4x architects_palette:wardstone_brick']);
event.recipes.create.compacting('9x architects_palette:bread_block', ['9x minecraft:bread']);
event.recipes.create.compacting('8x architects_palette:oracle_block', ['9x architects_palette:oracle_jelly']);

event.recipes.create.compacting('2x minecraft:stone_bricks', ['8x coregregation:stone_brick', Fluid.of('coregregation:mortar', 288)]);
event.recipes.create.compacting('2x minecraft:bricks', ['8x minecraft:brick', Fluid.of('coregregation:mortar', 288)]);
event.recipes.create.compacting('2x minecraft:nether_bricks', ['8x minecraft:nether_brick', Fluid.of('coregregation:mortar', 288)]);
event.recipes.create.compacting('2x minecraft:mud_bricks', ['8x coregregation:mud_brick', Fluid.of('coregregation:mortar', 288)]);
event.recipes.create.compacting('2x tconstruct:seared_bricks', ['8x tconstruct:seared_brick', Fluid.of('coregregation:mortar', 288)]);
event.recipes.create.compacting('2x gtceu:coke_oven_bricks', ['8x gtceu:coke_oven_brick', Fluid.of('coregregation:mortar', 288)]);
event.recipes.create.compacting('2x crusty_chunks:blast_furnace_bricks', ['8x crusty_chunks:blast_furnace_brick', Fluid.of('coregregation:mortar', 288)]);










event.recipes.create.compacting('farmersdelight:carrot_crate', ['9x minecraft:carrot']);
event.recipes.create.compacting('9x minecraft:carrot', ['farmersdelight:carrot_crate']);
event.recipes.create.compacting('farmersdelight:potato_crate', ['9x minecraft:potato']);
event.recipes.create.compacting('9x minecraft:potato', ['farmersdelight:potato_crate']);
event.recipes.create.compacting('farmersdelight:beetroot_crate', ['9x minecraft:beetroot']);
event.recipes.create.compacting('9x minecraft:beetroot', ['farmersdelight:beetroot_crate']);
event.recipes.create.compacting('farmersdelight:cabbage_crate', ['9x farmersdelight:cabbage']);
event.recipes.create.compacting('9x farmersdelight:cabbage', ['farmersdelight:cabbage_crate']);
event.recipes.create.compacting('farmersdelight:tomato_crate', ['9x farmersdelight:tomato']);
event.recipes.create.compacting('9x farmersdelight:tomato', ['farmersdelight:tomato_crate']);
event.recipes.create.compacting('farmersdelight:onion_crate', ['9x farmersdelight:onion']);
event.recipes.create.compacting('9x farmersdelight:onion', ['farmersdelight:onion_crate']);
event.recipes.create.compacting('farmersdelight:rice_bale', ['9x farmersdelight:rice_panicle']);
event.recipes.create.compacting('9x farmersdelight:rice_panicle', ['farmersdelight:rice_bale']);
event.recipes.create.compacting('farmersdelight:rice_bag', ['9x farmersdelight:rice']);
event.recipes.create.compacting('9x farmersdelight:rice', ['farmersdelight:rice_bag']);
event.recipes.create.compacting('farmersdelight:straw_bale', ['9x farmersdelight:straw']);
event.recipes.create.compacting('9x farmersdelight:straw', ['farmersdelight:straw_bale']);
event.recipes.create.compacting('9x culturaldelights:cucumber', ['culturaldelights:cucumber_crate']);
event.recipes.create.compacting('culturaldelights:cucumber_crate', ['9x culturaldelights:cucumber']);
event.recipes.create.compacting('9x culturaldelights:pickle', ['culturaldelights:pickle_crate']);
event.recipes.create.compacting('culturaldelights:pickle_crate', ['9x culturaldelights:pickle']);
event.recipes.create.compacting('9x culturaldelights:corn_cob', ['culturaldelights:corn_cob_crate']);
event.recipes.create.compacting('culturaldelights:corn_cob_crate', ['9x culturaldelights:corn_cob']);
event.recipes.create.compacting('9x culturaldelights:eggplant', ['culturaldelights:eggplant_crate']);
event.recipes.create.compacting('culturaldelights:eggplant_crate', ['9x culturaldelights:eggplant']);
event.recipes.create.compacting('9x culturaldelights:white_eggplant', ['culturaldelights:white_eggplant_crate']);
event.recipes.create.compacting('culturaldelights:white_eggplant_crate', ['9x culturaldelights:white_eggplant']);


//DO NOT TRY TO REPLICATE THIS PROCCESS IN REAL LIFE FFS, THE RATIOS ARE INTENTIONALLY WAY OFF SO THAT YOU CANT MAKE NITROGLYCERIN
event.recipes.create.mixing(Fluid.of('gtceu:glycerol', 50), [Fluid.of('minecraft:water', 25), Fluid.of('gtceu:seed_oil', 50)]);
event.recipes.create.mixing(Fluid.of('coregregation:nitroglycerin', 200), [Fluid.of('gtceu:glycerol', 50), Fluid.of('coregregation:sulfuric_acid_solution', 100), Fluid.of('coregregation:nitric_acid_solution', 100), Item.of('36x gtceu:ice_dust')]);
event.recipes.create.mixing(Item.of('createbigcannons:guncotton'), [Fluid.of('coregregation:sulfuric_acid_solution', 50), Fluid.of('coregregation:nitric_acid_solution', 100), Item.of('minecraft:paper')]);
event.recipes.create.filling(Item.of('createbigcannons:hardened_nitro'), [Fluid.of('coregregation:nitroglycerin', 200), 'createbigcannons:guncotton']);
event.recipes.create.mixing(Fluid.of('coregregation:sulfuric_acid_solution', 1000), [Fluid.of('minecraft:water', 1000), Item.of('2x gtceu:small_sulfur_dust')]);
event.recipes.create.mixing(Fluid.of('coregregation:nitric_acid_solution', 1000), [Fluid.of('minecraft:water', 1000), Item.of('2x gtceu:small_saltpeter_dust')]);





//ore processing
event.recipes.create.sandpaper_polishing('3x gtceu:almandine_gem', 'gtceu:raw_almandine');   
event.recipes.create.crushing([Item.of('gtceu:crushed_almandine_ore').withChance(0.15), Item.of('gtceu:crushed_almandine_ore')], 'gtceu:raw_almandine');
event.recipes.create.milling([Item.of('gtceu:crushed_almandine_ore').withChance(0.05), Item.of('gtceu:crushed_almandine_ore')], 'gtceu:raw_almandine');
event.recipes.create.crushing([Item.of('gtceu:impure_almandine_dust')], Item.of('gtceu:crushed_almandine_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_almandine_dust')], Item.of('gtceu:crushed_almandine_ore'));
event.recipes.create.splashing([Item.of('gtceu:almandine_dust')], Item.of('gtceu:impure_almandine_dust'));
event.recipes.create.sandpaper_polishing('2x gtceu:blue_topaz_gem', 'gtceu:raw_blue_topaz');   
event.recipes.create.crushing([Item.of('gtceu:crushed_blue_topaz_ore').withChance(0.15), Item.of('gtceu:blue_topaz_dust').withChance(0.11), Item.of('gtceu:crushed_blue_topaz_ore')], 'gtceu:raw_blue_topaz');
event.recipes.create.milling([Item.of('gtceu:crushed_blue_topaz_ore').withChance(0.05), Item.of('gtceu:blue_topaz_dust').withChance(0.02), Item.of('gtceu:crushed_blue_topaz_ore')], 'gtceu:raw_blue_topaz');
event.recipes.create.crushing([Item.of('gtceu:impure_blue_topaz_dust')], Item.of('gtceu:crushed_blue_topaz_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_blue_topaz_dust')], Item.of('gtceu:crushed_blue_topaz_ore'));
event.recipes.create.splashing([Item.of('gtceu:blue_topaz_dust')], Item.of('gtceu:impure_blue_topaz_dust'));
event.recipes.create.sandpaper_polishing('gtceu:cinnabar_gem', 'gtceu:raw_cinnabar');   
event.recipes.create.crushing([Item.of('gtceu:crushed_cinnabar_ore').withChance(0.15),Item.of('minecraft:redstone').withChance(0.11), Item.of('gtceu:crushed_cinnabar_ore')], 'gtceu:raw_cinnabar');
event.recipes.create.milling([Item.of('gtceu:crushed_cinnabar_ore').withChance(0.05), Item.of('gtceu:crushed_cinnabar_ore'), Item.of('minecraft:redstone').withChance(0.02)], 'gtceu:raw_cinnabar');
event.recipes.create.crushing([Item.of('gtceu:impure_cinnabar_dust')], Item.of('gtceu:crushed_cinnabar_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_cinnabar_dust')], Item.of('gtceu:crushed_cinnabar_ore'));
event.recipes.create.splashing([Item.of('gtceu:cinnabar_dust')], Item.of('gtceu:impure_cinnabar_dust'));
event.recipes.create.sandpaper_polishing('gtceu:green_sapphire_gem', 'gtceu:raw_green_sapphire');   
event.recipes.create.crushing([Item.of('gtceu:crushed_green_sapphire_ore').withChance(0.15), Item.of('gtceu:crushed_green_sapphire_ore')], 'gtceu:raw_green_sapphire');
event.recipes.create.milling([Item.of('gtceu:crushed_green_sapphire_ore').withChance(0.05), Item.of('gtceu:crushed_green_sapphire_ore')], 'gtceu:raw_green_sapphire');
event.recipes.create.crushing([Item.of('gtceu:impure_green_sapphire_dust')], Item.of('gtceu:crushed_green_sapphire_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_green_sapphire_dust')], Item.of('gtceu:crushed_green_sapphire_ore'));
event.recipes.create.splashing([Item.of('gtceu:green_sapphire_dust')], Item.of('gtceu:impure_green_sapphire_dust'));
event.recipes.create.sandpaper_polishing('3x gtceu:grossular_gem', 'gtceu:raw_grossular');   
event.recipes.create.crushing([Item.of('gtceu:crushed_grossular_ore').withChance(0.15),Item.of('gtceu:yellow_garnet_dust').withChance(0.11), Item.of('gtceu:crushed_grossular_ore')], 'gtceu:raw_grossular');
event.recipes.create.milling([Item.of('gtceu:crushed_grossular_ore').withChance(0.05), Item.of('gtceu:crushed_grossular_ore'), Item.of('gtceu:yellow_garnet_dust').withChance(0.02)], 'gtceu:raw_grossular');
event.recipes.create.crushing([Item.of('gtceu:impure_grossular_dust')], Item.of('gtceu:crushed_grossular_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_grossular_dust')], Item.of('gtceu:crushed_grossular_ore'));
event.recipes.create.splashing([Item.of('gtceu:grossular_dust')], Item.of('gtceu:impure_grossular_dust'));
event.recipes.create.sandpaper_polishing('6x gtceu:lazurite_gem', 'gtceu:raw_lazurite');   
event.recipes.create.crushing([Item.of('gtceu:crushed_lazurite_ore').withChance(0.15),Item.of('gtceu:sodalite_dust').withChance(0.11), Item.of('gtceu:crushed_lazurite_ore')], 'gtceu:raw_lazurite');
event.recipes.create.milling([Item.of('gtceu:crushed_lazurite_ore').withChance(0.05), Item.of('gtceu:crushed_lazurite_ore'), Item.of('gtceu:sodalite_dust').withChance(0.02)], 'gtceu:raw_lazurite');
event.recipes.create.crushing([Item.of('gtceu:impure_lazurite_dust')], Item.of('gtceu:crushed_lazurite_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_lazurite_dust')], Item.of('gtceu:crushed_lazurite_ore'));
event.recipes.create.splashing([Item.of('gtceu:lazurite_dust')], Item.of('gtceu:impure_lazurite_dust'));
event.recipes.create.sandpaper_polishing('3x gtceu:pyrope_gem', 'gtceu:raw_pyrope');   
event.recipes.create.crushing([Item.of('gtceu:crushed_pyrope_ore').withChance(0.15),Item.of('gtceu:red_garnet_dust').withChance(0.11), Item.of('gtceu:crushed_pyrope_ore')], 'gtceu:raw_pyrope');
event.recipes.create.milling([Item.of('gtceu:crushed_pyrope_ore').withChance(0.05), Item.of('gtceu:crushed_pyrope_ore'), Item.of('gtceu:red_garnet_dust').withChance(0.02)], 'gtceu:raw_pyrope');
event.recipes.create.crushing([Item.of('gtceu:impure_pyrope_dust')], Item.of('gtceu:crushed_pyrope_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_pyrope_dust')], Item.of('gtceu:crushed_pyrope_ore'));
event.recipes.create.splashing([Item.of('gtceu:pyrope_dust')], Item.of('gtceu:impure_pyrope_dust'));
event.recipes.create.sandpaper_polishing('2x gtceu:rock_salt_gem', 'gtceu:raw_rock_salt');   
event.recipes.create.crushing([Item.of('gtceu:crushed_rock_salt_ore').withChance(0.15),Item.of('gtceu:salt_dust').withChance(0.11), Item.of('gtceu:crushed_rock_salt_ore')], 'gtceu:raw_rock_salt');
event.recipes.create.milling([Item.of('gtceu:crushed_rock_salt_ore').withChance(0.05), Item.of('gtceu:crushed_rock_salt_ore'), Item.of('gtceu:salt_dust').withChance(0.02)], 'gtceu:raw_rock_salt');
event.recipes.create.crushing([Item.of('gtceu:impure_rock_salt_dust')], Item.of('gtceu:crushed_rock_salt_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_rock_salt_dust')], Item.of('gtceu:crushed_rock_salt_ore'));
event.recipes.create.splashing([Item.of('gtceu:rock_salt_dust')], Item.of('gtceu:impure_rock_salt_dust'));
event.recipes.create.sandpaper_polishing('gtceu:sapphire_gem', 'gtceu:raw_sapphire');   
event.recipes.create.crushing([Item.of('gtceu:crushed_sapphire_ore').withChance(0.15), Item.of('gtceu:crushed_sapphire_ore')], 'gtceu:raw_sapphire');
event.recipes.create.milling([Item.of('gtceu:crushed_sapphire_ore').withChance(0.05), Item.of('gtceu:crushed_sapphire_ore')], 'gtceu:raw_sapphire');
event.recipes.create.crushing([Item.of('gtceu:impure_sapphire_dust')], Item.of('gtceu:crushed_sapphire_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_sapphire_dust')], Item.of('gtceu:crushed_sapphire_ore'));
event.recipes.create.splashing([Item.of('gtceu:sapphire_dust')], Item.of('gtceu:impure_sapphire_dust'));
event.recipes.create.sandpaper_polishing('6x gtceu:sodalite_gem', '3x gtceu:raw_sodalite');   
event.recipes.create.crushing([Item.of('gtceu:crushed_sodalite_ore').withChance(0.15),Item.of('gtceu:lazurite_dust').withChance(0.11), Item.of('gtceu:crushed_sodalite_ore')], 'gtceu:raw_sodalite');
event.recipes.create.milling([Item.of('gtceu:crushed_sodalite_ore').withChance(0.05), Item.of('gtceu:crushed_sodalite_ore'), Item.of('gtceu:lazurite_dust').withChance(0.02)], 'gtceu:raw_sodalite');
event.recipes.create.crushing([Item.of('gtceu:impure_sodalite_dust')], Item.of('gtceu:crushed_sodalite_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_sodalite_dust')], Item.of('gtceu:crushed_sodalite_ore'));
event.recipes.create.splashing([Item.of('gtceu:sodalite_dust')], Item.of('gtceu:impure_sodalite_dust'));
event.recipes.create.sandpaper_polishing('gtceu:ruby_gem', 'gtceu:raw_ruby');   
event.recipes.create.crushing([Item.of('gtceu:crushed_ruby_ore').withChance(0.15), Item.of('gtceu:crushed_ruby_ore')], 'gtceu:raw_ruby');
event.recipes.create.milling([Item.of('gtceu:crushed_ruby_ore').withChance(0.05), Item.of('gtceu:crushed_ruby_ore')], 'gtceu:raw_ruby');
event.recipes.create.crushing([Item.of('gtceu:impure_ruby_dust')], Item.of('gtceu:crushed_ruby_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_ruby_dust')], Item.of('gtceu:crushed_ruby_ore'));
event.recipes.create.splashing([Item.of('gtceu:ruby_dust')], Item.of('gtceu:impure_ruby_dust'));
event.recipes.create.sandpaper_polishing('2x gtceu:salt_gem', 'gtceu:raw_salt');   
event.recipes.create.crushing([Item.of('gtceu:crushed_salt_ore').withChance(0.15),Item.of('gtceu:rock_salt_dust').withChance(0.11), Item.of('gtceu:crushed_salt_ore')], 'gtceu:raw_salt');
event.recipes.create.milling([Item.of('gtceu:crushed_salt_ore').withChance(0.05), Item.of('gtceu:crushed_salt_ore'), Item.of('gtceu:rock_salt_dust').withChance(0.02)], 'gtceu:raw_salt');
event.recipes.create.crushing([Item.of('gtceu:impure_salt_dust')], Item.of('gtceu:crushed_salt_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_salt_dust')], Item.of('gtceu:crushed_salt_ore'));
event.recipes.create.splashing([Item.of('gtceu:salt_dust')], Item.of('gtceu:impure_salt_dust'));
event.recipes.create.sandpaper_polishing('3x gtceu:spessartine_gem', 'gtceu:raw_spessartine');   
event.recipes.create.crushing([Item.of('gtceu:crushed_spessartine_ore').withChance(0.15),Item.of('gtceu:red_garnet_dust').withChance(0.11), Item.of('gtceu:crushed_spessartine_ore')], 'gtceu:raw_spessartine');
event.recipes.create.milling([Item.of('gtceu:crushed_spessartine_ore').withChance(0.05), Item.of('gtceu:crushed_spessartine_ore'), Item.of('gtceu:red_garnet_dust').withChance(0.02)], 'gtceu:raw_spessartine');
event.recipes.create.crushing([Item.of('gtceu:impure_spessartine_dust')], Item.of('gtceu:crushed_spessartine_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_spessartine_dust')], Item.of('gtceu:crushed_spessartine_ore'));
event.recipes.create.splashing([Item.of('gtceu:spessartine_dust')], Item.of('gtceu:impure_spessartine_dust'));
event.recipes.create.sandpaper_polishing('gtceu:topaz_gem', 'gtceu:raw_topaz');   
event.recipes.create.crushing([Item.of('gtceu:crushed_topaz_ore').withChance(0.15),Item.of('gtceu:blue_topaz_dust').withChance(0.11), Item.of('gtceu:crushed_topaz_ore')], 'gtceu:raw_topaz');
event.recipes.create.milling([Item.of('gtceu:crushed_topaz_ore').withChance(0.05), Item.of('gtceu:crushed_topaz_ore'), Item.of('gtceu:blue_topaz_dust').withChance(0.02)], 'gtceu:raw_topaz');
event.recipes.create.crushing([Item.of('gtceu:impure_topaz_dust')], Item.of('gtceu:crushed_topaz_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_topaz_dust')], Item.of('gtceu:crushed_topaz_ore'));
event.recipes.create.splashing([Item.of('gtceu:topaz_dust')], Item.of('gtceu:impure_topaz_dust'));
event.recipes.create.sandpaper_polishing('2x gtceu:certus_quartz_gem', 'gtceu:raw_certus_quartz');   
event.recipes.create.crushing([Item.of('gtceu:crushed_certus_quartz_ore').withChance(0.15), Item.of('gtceu:crushed_certus_quartz_ore')], 'gtceu:raw_certus_quartz');
event.recipes.create.milling([Item.of('gtceu:crushed_certus_quartz_ore').withChance(0.05), Item.of('gtceu:crushed_certus_quartz_ore')], 'gtceu:raw_certus_quartz');
event.recipes.create.crushing([Item.of('gtceu:impure_certus_quartz_dust')], Item.of('gtceu:crushed_certus_quartz_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_certus_quartz_dust')], Item.of('gtceu:crushed_certus_quartz_ore'));
event.recipes.create.splashing([Item.of('gtceu:certus_quartz_dust')], Item.of('gtceu:impure_certus_quartz_dust'));
event.recipes.create.sandpaper_polishing('2x gtceu:quartzite_gem', 'gtceu:raw_quartzite');   
event.recipes.create.crushing([Item.of('gtceu:crushed_quartzite_ore').withChance(0.15),Item.of('gtceu:certus_quartz_dust').withChance(0.11), Item.of('gtceu:crushed_quartzite_ore')], 'gtceu:raw_quartzite');
event.recipes.create.milling([Item.of('gtceu:crushed_quartzite_ore').withChance(0.05), Item.of('gtceu:crushed_quartzite_ore'), Item.of('gtceu:certus_quartz_dust').withChance(0.02)], 'gtceu:raw_quartzite');
event.recipes.create.crushing([Item.of('gtceu:impure_quartzite_dust')], Item.of('gtceu:crushed_quartzite_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_quartzite_dust')], Item.of('gtceu:crushed_quartzite_ore'));
event.recipes.create.splashing([Item.of('gtceu:quartzite_dust')], Item.of('gtceu:impure_quartzite_dust'));
event.recipes.create.sandpaper_polishing('gtceu:realgar_gem', 'gtceu:raw_realgar');   
event.recipes.create.crushing([Item.of('gtceu:crushed_realgar_ore').withChance(0.15), Item.of('gtceu:crushed_realgar_ore')], 'gtceu:raw_realgar');
event.recipes.create.milling([Item.of('gtceu:crushed_realgar_ore').withChance(0.05), Item.of('gtceu:crushed_realgar_ore')], 'gtceu:raw_realgar');
event.recipes.create.crushing([Item.of('gtceu:impure_realgar_dust')], Item.of('gtceu:crushed_realgar_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_realgar_dust')], Item.of('gtceu:crushed_realgar_ore'));
event.recipes.create.splashing([Item.of('gtceu:realgar_dust')], Item.of('gtceu:impure_realgar_dust'));
event.recipes.create.sandpaper_polishing('2x gtceu:olivine_gem', 'gtceu:raw_olivine');   
event.recipes.create.crushing([Item.of('gtceu:crushed_olivine_ore').withChance(0.15),Item.of('gtceu:pyrope_dust').withChance(0.11), Item.of('gtceu:crushed_olivine_ore')], 'gtceu:raw_olivine');
event.recipes.create.milling([Item.of('gtceu:crushed_olivine_ore').withChance(0.05), Item.of('gtceu:crushed_olivine_ore'), Item.of('gtceu:pyrope_dust').withChance(0.02)], 'gtceu:raw_olivine');
event.recipes.create.crushing([Item.of('gtceu:impure_olivine_dust')], Item.of('gtceu:crushed_olivine_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_olivine_dust')], Item.of('gtceu:crushed_olivine_ore'));
event.recipes.create.splashing([Item.of('gtceu:olivine_dust')], Item.of('gtceu:impure_olivine_dust'));
event.recipes.create.sandpaper_polishing('gtceu:opal_gem', 'gtceu:raw_opal');   
event.recipes.create.crushing([Item.of('gtceu:crushed_opal_ore').withChance(0.15),Item.of('gtceu:opal_dust').withChance(0.11), Item.of('gtceu:crushed_opal_ore')], 'gtceu:raw_opal');
event.recipes.create.milling([Item.of('gtceu:crushed_opal_ore').withChance(0.05), Item.of('gtceu:crushed_opal_ore'), Item.of('gtceu:opal_dust').withChance(0.02)], 'gtceu:raw_opal');
event.recipes.create.crushing([Item.of('gtceu:impure_opal_dust')], Item.of('gtceu:crushed_opal_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_opal_dust')], Item.of('gtceu:crushed_opal_ore'));
event.recipes.create.splashing([Item.of('gtceu:opal_dust')], Item.of('gtceu:impure_opal_dust'));
event.recipes.create.sandpaper_polishing('4x gtceu:apatite_gem', 'gtceu:raw_apatite');   
event.recipes.create.crushing([Item.of('gtceu:crushed_apatite_ore').withChance(0.15),Item.of('gtceu:tricalcium_phosphate_dust').withChance(0.11), Item.of('gtceu:crushed_apatite_ore')], 'gtceu:raw_apatite');
event.recipes.create.milling([Item.of('gtceu:crushed_apatite_ore').withChance(0.05), Item.of('gtceu:crushed_apatite_ore'), Item.of('gtceu:tricalcium_phosphate_dust').withChance(0.02)], 'gtceu:raw_apatite');
event.recipes.create.crushing([Item.of('gtceu:impure_tricalcium_phosphate_dust')], Item.of('gtceu:crushed_apatite_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_tricalcium_phosphate_dust')], Item.of('gtceu:crushed_apatite_ore'));
event.recipes.create.splashing([Item.of('gtceu:apatite_dust')], Item.of('gtceu:impure_tricalcium_phosphate_dust'));event.recipes.create.crushing([Item.of('gtceu:crushed_red_garnet_ore').withChance(0.15),Item.of('gtceu:spessartine_dust').withChance(0.11), Item.of('gtceu:crushed_red_garnet_ore')], 'gtceu:raw_red_garnet');
event.recipes.create.milling([Item.of('gtceu:crushed_red_garnet_ore').withChance(0.05), Item.of('gtceu:crushed_red_garnet_ore'), Item.of('gtceu:spessartine_dust').withChance(0.02)], 'gtceu:raw_red_garnet');
event.recipes.create.crushing([Item.of('gtceu:impure_spessartine_dust')], Item.of('gtceu:crushed_red_garnet_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_spessartine_dust')], Item.of('gtceu:crushed_red_garnet_ore'));
event.recipes.create.splashing([Item.of('gtceu:red_garnet_dust')], Item.of('gtceu:impure_spessartine_dust'));
event.recipes.create.sandpaper_polishing('4x gtceu:yellow_garnet_gem', 'gtceu:raw_yellow_garnet');   
event.recipes.create.crushing([Item.of('gtceu:crushed_yellow_garnet_ore').withChance(0.15), Item.of('gtceu:crushed_yellow_garnet_ore')], 'gtceu:raw_yellow_garnet');
event.recipes.create.milling([Item.of('gtceu:crushed_yellow_garnet_ore').withChance(0.05), Item.of('gtceu:crushed_yellow_garnet_ore')], 'gtceu:raw_yellow_garnet');
event.recipes.create.crushing([Item.of('gtceu:impure_yellow_garnet_dust')], Item.of('gtceu:crushed_yellow_garnet_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_yellow_garnet_dust')], Item.of('gtceu:crushed_yellow_garnet_ore'));
event.recipes.create.splashing([Item.of('gtceu:yellow_garnet_dust')], Item.of('gtceu:impure_yellow_garnet_dust'));
event.recipes.create.sandpaper_polishing('3x gtceu:monazite_gem', 'gtceu:raw_monazite');   
event.recipes.create.crushing([Item.of('gtceu:crushed_monazite_ore').withChance(0.15), Item.of('gtceu:crushed_monazite_ore')], 'gtceu:raw_monazite');
event.recipes.create.milling([Item.of('gtceu:crushed_monazite_ore').withChance(0.05), Item.of('gtceu:crushed_monazite_ore')], 'gtceu:raw_monazite');
event.recipes.create.crushing([Item.of('gtceu:impure_monazite_dust')], Item.of('gtceu:crushed_monazite_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_monazite_dust')], Item.of('gtceu:crushed_monazite_ore'));
event.recipes.create.splashing([Item.of('gtceu:monazite_dust')], Item.of('gtceu:impure_monazite_dust'));
event.recipes.create.sandpaper_polishing('minecraft:amethyst_shard', 'gtceu:raw_amethyst');   
event.recipes.create.crushing([Item.of('gtceu:crushed_amethyst_ore').withChance(0.15), Item.of('gtceu:crushed_amethyst_ore')], 'gtceu:raw_amethyst');
event.recipes.create.milling([Item.of('gtceu:crushed_amethyst_ore').withChance(0.05), Item.of('gtceu:crushed_amethyst_ore')], 'gtceu:raw_amethyst');
event.recipes.create.crushing([Item.of('gtceu:impure_amethyst_dust')], Item.of('gtceu:crushed_amethyst_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_amethyst_dust')], Item.of('gtceu:crushed_amethyst_ore'));
event.recipes.create.splashing([Item.of('gtceu:amethyst_dust')], Item.of('gtceu:impure_amethyst_dust'));
event.recipes.create.sandpaper_polishing('6x minecraft:lapis_lazuli', 'gtceu:raw_lapis');   
event.recipes.create.crushing([Item.of('gtceu:crushed_lapis_ore').withChance(0.15), Item.of('gtceu:crushed_lapis_ore')], 'gtceu:raw_lapis');
event.recipes.create.milling([Item.of('gtceu:crushed_lapis_ore').withChance(0.05), Item.of('gtceu:crushed_lapis_ore')], 'gtceu:raw_lapis');
event.recipes.create.crushing([Item.of('gtceu:impure_lapis_dust')], Item.of('gtceu:crushed_lapis__ore'));
event.recipes.create.milling([Item.of('gtceu:impure_lapis_dust')], Item.of('gtceu:crushed_lapis_ore'));
event.recipes.create.splashing([Item.of('gtceu:lapis_dust')], Item.of('gtceu:impure_lapis_dust'));
event.recipes.create.sandpaper_polishing('2x minecraft:emerald', 'gtceu:raw_emerald');   
event.recipes.create.crushing([Item.of('gtceu:crushed_emerald_ore').withChance(0.15), Item.of('gtceu:crushed_emerald_ore')], 'gtceu:raw_emerald');
event.recipes.create.milling([Item.of('gtceu:crushed_emerald_ore').withChance(0.05), Item.of('gtceu:crushed_emerald_ore')], 'gtceu:raw_emerald');
event.recipes.create.crushing([Item.of('gtceu:impure_emerald_dust')], Item.of('gtceu:crushed_emerald_ore'));
event.recipes.create.milling([Item.of('gtceu:impure_emerald_dust')], Item.of('gtceu:crushed_emerald_ore'));
event.recipes.create.splashing([Item.of('gtceu:emerald_dust')], Item.of('gtceu:impure_emerald_dust'));






//cazuri speciale (special cases)
event.recipes.create.crushing([Item.of('gtceu:crushed_cassiterite_sand_ore').withChance(0.15), Item.of('2x gtceu:crushed_cassiterite_sand_ore')], 'gtceu:raw_cassiterite_sand');
event.recipes.create.milling([Item.of('gtceu:crushed_cassiterite_sand_ore').withChance(0.05), Item.of('2x gtceu:crushed_cassiterite_sand_ore')], 'gtceu:raw_cassiterite_sand');
event.recipes.create.splashing([Item.of('gtceu:purified_cassiterite_sand_ore'), Item.of('gtceu:tin_dust').withChance(0.07)], Item.of('gtceu:crushed_cassiterite_sand_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_cassiterite_sand_dust'), Item.of('gtceu:tin_dust').withChance(0.11)], 'gtceu:purified_cassiterite_sand_ore');
event.recipes.create.milling([Item.of('gtceu:pure_cassiterite_sand_dust'), Item.of('gtceu:tin_dust').withChance(0.04)], 'gtceu:purified_cassiterite_sand_ore');
event.recipes.create.splashing([Item.of('gtceu:cassiterite_sand_dust')], Item.of('gtceu:pure_cassiterite_sand_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_cassiterite_sand_dust')], 'gtceu:crushed_cassiterite_sand_ore');
event.recipes.create.milling([Item.of('gtceu:impure_cassiterite_sand_dust')], 'gtceu:crushed_cassiterite_sand_ore');
event.recipes.create.splashing([Item.of('gtceu:cassiterite_sand_dust')], Item.of('gtceu:impure_cassiterite_sand_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_cassiterite_ore').withChance(0.15), Item.of('2x gtceu:crushed_cassiterite_ore')], 'gtceu:raw_cassiterite');
event.recipes.create.milling([Item.of('gtceu:crushed_cassiterite_ore').withChance(0.05), Item.of('2x gtceu:crushed_cassiterite_ore')], 'gtceu:raw_cassiterite');
event.recipes.create.splashing([Item.of('gtceu:purified_cassiterite_ore'), Item.of('gtceu:tin_dust').withChance(0.07)], Item.of('gtceu:crushed_cassiterite_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_cassiterite_dust')], 'gtceu:purified_cassiterite_ore');
event.recipes.create.milling([Item.of('gtceu:pure_cassiterite_dust')], 'gtceu:purified_cassiterite_ore');
event.recipes.create.splashing([Item.of('gtceu:cassiterite_dust')], Item.of('gtceu:pure_cassiterite_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_cassiterite_dust')], 'gtceu:crushed_cassiterite_ore');
event.recipes.create.milling([Item.of('gtceu:impure_cassiterite_dust')], 'gtceu:crushed_cassiterite_ore');
event.recipes.create.splashing([Item.of('gtceu:cassiterite_dust')], Item.of('gtceu:impure_cassiterite_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_coal_ore').withChance(0.15), Item.of('2x gtceu:crushed_coal_ore')], 'gtceu:raw_coal');
event.recipes.create.milling([Item.of('gtceu:crushed_coal_ore').withChance(0.05), Item.of('2x gtceu:crushed_coal_ore')], 'gtceu:raw_coal');
event.recipes.create.splashing([Item.of('gtceu:purified_coal_ore'), Item.of('gtceu:coal_dust').withChance(0.07)], Item.of('gtceu:crushed_coal_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_coal_dust'), Item.of('gtceu:coal_dust').withChance(0.06)], 'gtceu:purified_coal_ore');
event.recipes.create.milling([Item.of('gtceu:pure_coal_dust'), Item.of('gtceu:coal_dust').withChance(0.11)], 'gtceu:purified_coal_ore');
event.recipes.create.splashing([Item.of('gtceu:coal_dust')], Item.of('gtceu:pure_coal_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_coal_dust')], 'gtceu:crushed_coal_ore');
event.recipes.create.milling([Item.of('gtceu:impure_coal_dust')], 'gtceu:crushed_coal_ore');
event.recipes.create.splashing([Item.of('gtceu:coal_dust')], Item.of('gtceu:impure_coal_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_diamond_ore').withChance(0.15), Item.of('gtceu:crushed_diamond_ore')], 'gtceu:raw_diamond');
event.recipes.create.milling([Item.of('gtceu:crushed_diamond_ore').withChance(0.05), Item.of('gtceu:crushed_diamond_ore')], 'gtceu:raw_diamond');
event.recipes.create.splashing([Item.of('gtceu:purified_diamond_ore'), Item.of('gtceu:graphite_dust').withChance(0.07)], Item.of('gtceu:crushed_diamond_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_diamond_dust'), Item.of('gtceu:graphite_dust').withChance(0.06)], 'gtceu:purified_diamond_ore');
event.recipes.create.milling([Item.of('gtceu:pure_diamond_dust'), Item.of('gtceu:graphite_dust').withChance(0.11)], 'gtceu:purified_diamond_ore');
event.recipes.create.splashing([Item.of('gtceu:diamond_dust')], Item.of('gtceu:pure_diamond_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_diamond_dust')], 'gtceu:crushed_diamond_ore');
event.recipes.create.milling([Item.of('gtceu:impure_diamond_dust')], 'gtceu:crushed_diamond_ore');
event.recipes.create.splashing([Item.of('gtceu:diamond_dust')], Item.of('gtceu:impure_diamond_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_lepidolite_ore').withChance(0.15), Item.of('2x gtceu:crushed_lepidolite_ore')], 'gtceu:raw_lepidolite');
event.recipes.create.milling([Item.of('gtceu:crushed_lepidolite_ore').withChance(0.05), Item.of('2x gtceu:crushed_lepidolite_ore')], 'gtceu:raw_lepidolite');
event.recipes.create.splashing([Item.of('gtceu:purified_lepidolite_ore')], Item.of('gtceu:crushed_lepidolite_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_lepidolite_dust')], 'gtceu:purified_lepidolite_ore');
event.recipes.create.milling([Item.of('gtceu:pure_lepidolite_dust')], 'gtceu:purified_lepidolite_ore');
event.recipes.create.splashing([Item.of('gtceu:lepidolite_dust')], Item.of('gtceu:pure_lepidolite_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_lepidolite_dust')], 'gtceu:crushed_lepidolite_ore');
event.recipes.create.milling([Item.of('gtceu:impure_lepidolite_dust')], 'gtceu:crushed_lepidolite_ore');
event.recipes.create.splashing([Item.of('gtceu:lepidolite_dust')], Item.of('gtceu:impure_lepidolite_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_glauconite_sand_ore').withChance(0.15), Item.of('3x gtceu:crushed_glauconite_sand_ore')], 'gtceu:raw_glauconite_sand');
event.recipes.create.milling([Item.of('gtceu:crushed_glauconite_sand_ore').withChance(0.05), Item.of('3x gtceu:crushed_glauconite_sand_ore')], 'gtceu:raw_glauconite_sand');
event.recipes.create.splashing([Item.of('gtceu:purified_glauconite_sand_ore')], Item.of('gtceu:crushed_glauconite_sand_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_glauconite_sand_dust')], 'gtceu:purified_glauconite_sand_ore');
event.recipes.create.milling([Item.of('gtceu:pure_glauconite_sand_dust')], 'gtceu:purified_glauconite_sand_ore');
event.recipes.create.splashing([Item.of('gtceu:glauconite_sand_dust')], Item.of('gtceu:pure_glauconite_sand_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_glauconite_sand_dust')], 'gtceu:crushed_glauconite_sand_ore');
event.recipes.create.milling([Item.of('gtceu:impure_glauconite_sand_dust')], 'gtceu:crushed_glauconite_sand_ore');
event.recipes.create.splashing([Item.of('gtceu:glauconite_sand_dust')], Item.of('gtceu:impure_glauconite_sand_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_talc_ore').withChance(0.15), Item.of('2x gtceu:crushed_talc_ore')], 'gtceu:raw_talc');
event.recipes.create.milling([Item.of('gtceu:crushed_talc_ore').withChance(0.05), Item.of('2x gtceu:crushed_talc_ore')], 'gtceu:raw_talc');
event.recipes.create.splashing([Item.of('gtceu:purified_talc_ore'), Item.of('gtceu:clay_dust').withChance(0.07)], Item.of('gtceu:crushed_talc_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_talc_dust')], 'gtceu:purified_talc_ore');
event.recipes.create.milling([Item.of('gtceu:pure_talc_dust')], 'gtceu:purified_talc_ore');
event.recipes.create.splashing([Item.of('gtceu:talc_dust')], Item.of('gtceu:pure_talc_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_talc_dust')], 'gtceu:crushed_talc_ore');
event.recipes.create.milling([Item.of('gtceu:impure_talc_dust')], 'gtceu:crushed_talc_ore');
event.recipes.create.splashing([Item.of('gtceu:talc_dust')], Item.of('gtceu:impure_talc_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_soapstone_ore').withChance(0.15), Item.of('3x gtceu:crushed_soapstone_ore')], 'gtceu:raw_soapstone');
event.recipes.create.milling([Item.of('gtceu:crushed_soapstone_ore').withChance(0.05), Item.of('3x gtceu:crushed_soapstone_ore')], 'gtceu:raw_soapstone');
event.recipes.create.splashing([Item.of('gtceu:purified_soapstone_ore')], Item.of('gtceu:crushed_soapstone_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_soapstone_dust')], 'gtceu:purified_soapstone_ore');
event.recipes.create.milling([Item.of('gtceu:pure_soapstone_dust')], 'gtceu:purified_soapstone_ore');
event.recipes.create.splashing([Item.of('gtceu:soapstone_dust')], Item.of('gtceu:pure_soapstone_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_soapstone_dust')], 'gtceu:crushed_soapstone_ore');
event.recipes.create.milling([Item.of('gtceu:impure_soapstone_dust')], 'gtceu:crushed_soapstone_ore');
event.recipes.create.splashing([Item.of('gtceu:soapstone_dust')], Item.of('gtceu:impure_soapstone_dust'));




//un output (1 output)
event.recipes.create.crushing([Item.of('gtceu:crushed_chalcopyrite_ore').withChance(0.15), Item.of('gtceu:crushed_chalcopyrite_ore')], 'gtceu:raw_chalcopyrite');
event.recipes.create.milling([Item.of('gtceu:crushed_chalcopyrite_ore').withChance(0.05), Item.of('gtceu:crushed_chalcopyrite_ore')], 'gtceu:raw_chalcopyrite');
event.recipes.create.splashing([Item.of('gtceu:purified_chalcopyrite_ore'), Item.of('gtceu:pyrite_dust').withChance(0.07)], Item.of('gtceu:crushed_chalcopyrite_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_chalcopyrite_dust')], 'gtceu:purified_chalcopyrite_ore');
event.recipes.create.milling([Item.of('gtceu:pure_chalcopyrite_dust')], 'gtceu:purified_chalcopyrite_ore');
event.recipes.create.splashing([Item.of('gtceu:chalcopyrite_dust')], Item.of('gtceu:pure_chalcopyrite_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_chalcopyrite_dust')], 'gtceu:crushed_chalcopyrite_ore');
event.recipes.create.milling([Item.of('gtceu:impure_chalcopyrite_dust')], 'gtceu:crushed_chalcopyrite_ore');
event.recipes.create.splashing([Item.of('gtceu:chalcopyrite_dust')], Item.of('gtceu:impure_chalcopyrite_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_hematite_ore').withChance(0.15), Item.of('gtceu:crushed_hematite_ore')], 'gtceu:raw_hematite');
event.recipes.create.milling([Item.of('gtceu:crushed_hematite_ore').withChance(0.05), Item.of('gtceu:crushed_hematite_ore')], 'gtceu:raw_hematite');
event.recipes.create.splashing([Item.of('gtceu:purified_hematite_ore'), Item.of('gtceu:diatomite_dust').withChance(0.07)], Item.of('gtceu:crushed_hematite_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_hematite_dust')], 'gtceu:purified_hematite_ore');
event.recipes.create.milling([Item.of('gtceu:pure_hematite_dust')], 'gtceu:purified_hematite_ore');
event.recipes.create.splashing([Item.of('gtceu:hematite_dust')], Item.of('gtceu:pure_hematite_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_hematite_dust')], 'gtceu:crushed_hematite_ore');
event.recipes.create.milling([Item.of('gtceu:impure_hematite_dust')], 'gtceu:crushed_hematite_ore');
event.recipes.create.splashing([Item.of('gtceu:hematite_dust')], Item.of('gtceu:impure_hematite_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_asbestos_ore').withChance(0.15), Item.of('3x gtceu:crushed_asbestos_ore')], 'gtceu:raw_asbestos');
event.recipes.create.milling([Item.of('gtceu:crushed_asbestos_ore').withChance(0.05), Item.of('3x gtceu:crushed_asbestos_ore')], 'gtceu:raw_asbestos');
event.recipes.create.splashing([Item.of('gtceu:purified_asbestos_ore'), Item.of('gtceu:diatomite_dust').withChance(0.07)], Item.of('gtceu:crushed_asbestos_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_asbestos_dust')], 'gtceu:purified_asbestos_ore');
event.recipes.create.milling([Item.of('gtceu:pure_asbestos_dust')], 'gtceu:purified_asbestos_ore');
event.recipes.create.splashing([Item.of('gtceu:asbestos_dust')], Item.of('gtceu:pure_asbestos_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_asbestos_dust')], 'gtceu:crushed_asbestos_ore');
event.recipes.create.milling([Item.of('gtceu:impure_asbestos_dust')], 'gtceu:crushed_asbestos_ore');
event.recipes.create.splashing([Item.of('gtceu:asbestos_dust')], Item.of('gtceu:impure_asbestos_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_pyrite_ore').withChance(0.15), Item.of('gtceu:crushed_pyrite_ore')], 'gtceu:raw_pyrite');
event.recipes.create.milling([Item.of('gtceu:crushed_pyrite_ore').withChance(0.05), Item.of('gtceu:crushed_pyrite_ore')], 'gtceu:raw_pyrite');
event.recipes.create.splashing([Item.of('gtceu:purified_pyrite_ore')], Item.of('gtceu:crushed_pyrite_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_pyrite_dust'), Item.of('gtceu:tricalcium_phosphate_dust').withChance(0.11)], 'gtceu:purified_pyrite_ore');
event.recipes.create.milling([Item.of('gtceu:pure_pyrite_dust'), Item.of('gtceu:tricalcium_phosphate_dust').withChance(0.04)], 'gtceu:purified_pyrite_ore');
event.recipes.create.splashing([Item.of('gtceu:pyrite_dust')], Item.of('gtceu:pure_pyrite_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_pyrite_dust')], 'gtceu:crushed_pyrite_ore');
event.recipes.create.milling([Item.of('gtceu:impure_pyrite_dust')], 'gtceu:crushed_pyrite_ore');
event.recipes.create.splashing([Item.of('gtceu:pyrite_dust')], Item.of('gtceu:impure_pyrite_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_tantalite_ore').withChance(0.15), Item.of('gtceu:crushed_tantalite_ore')], 'gtceu:raw_tantalite');
event.recipes.create.milling([Item.of('gtceu:crushed_tantalite_ore').withChance(0.05), Item.of('gtceu:crushed_tantalite_ore')], 'gtceu:raw_tantalite');
event.recipes.create.crushing([Item.of('gtceu:pure_tantalite_dust')], 'gtceu:purified_tantalite_ore');
event.recipes.create.milling([Item.of('gtceu:pure_tantalite_dust')], 'gtceu:purified_tantalite_ore');
event.recipes.create.splashing([Item.of('gtceu:tantalite_dust')], Item.of('gtceu:pure_tantalite_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_tantalite_dust')], 'gtceu:crushed_tantalite_ore');
event.recipes.create.milling([Item.of('gtceu:impure_tantalite_dust')], 'gtceu:crushed_tantalite_ore');
event.recipes.create.splashing([Item.of('gtceu:tantalite_dust')], Item.of('gtceu:impure_tantalite_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_yellow_limonite_ore').withChance(0.15), Item.of('gtceu:crushed_yellow_limonite_ore')], 'gtceu:raw_yellow_limonite');
event.recipes.create.milling([Item.of('gtceu:crushed_yellow_limonite_ore').withChance(0.05), Item.of('gtceu:crushed_yellow_limonite_ore')], 'gtceu:raw_yellow_limonite');
event.recipes.create.splashing([Item.of('gtceu:purified_yellow_limonite_ore')], Item.of('gtceu:crushed_yellow_limonite_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_yellow_limonite_dust'), Item.of('gtceu:goethite_dust').withChance(0.11)], 'gtceu:purified_yellow_limonite_ore');
event.recipes.create.milling([Item.of('gtceu:pure_yellow_limonite_dust'), Item.of('gtceu:goethite_dust').withChance(0.04)], 'gtceu:purified_yellow_limonite_ore');
event.recipes.create.splashing([Item.of('gtceu:yellow_limonite_dust')], Item.of('gtceu:pure_yellow_limonite_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_yellow_limonite_dust')], 'gtceu:crushed_yellow_limonite_ore');
event.recipes.create.milling([Item.of('gtceu:impure_yellow_limonite_dust')], 'gtceu:crushed_yellow_limonite_ore');
event.recipes.create.splashing([Item.of('gtceu:yellow_limonite_dust')], Item.of('gtceu:impure_yellow_limonite_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_tricalcium_phosphate_ore').withChance(0.15), Item.of('3x gtceu:crushed_tricalcium_phosphate_ore')], 'gtceu:raw_tricalcium_phosphate');
event.recipes.create.milling([Item.of('gtceu:crushed_tricalcium_phosphate_ore').withChance(0.05), Item.of('3x gtceu:crushed_tricalcium_phosphate_ore')], 'gtceu:raw_tricalcium_phosphate');
event.recipes.create.splashing([Item.of('gtceu:purified_tricalcium_phosphate_ore'), Item.of('gtceu:apatite_dust').withChance(0.07)], Item.of('gtceu:crushed_tricalcium_phosphate_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_tricalcium_phosphate_dust')], 'gtceu:purified_tricalcium_phosphate_ore');
event.recipes.create.milling([Item.of('gtceu:pure_tricalcium_phosphate_dust')], 'gtceu:purified_tricalcium_phosphate_ore');
event.recipes.create.splashing([Item.of('gtceu:tricalcium_phosphate_dust')], Item.of('gtceu:pure_tricalcium_phosphate_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_tricalcium_phosphate_dust')], 'gtceu:crushed_tricalcium_phosphate_ore');
event.recipes.create.milling([Item.of('gtceu:impure_tricalcium_phosphate_dust')], 'gtceu:crushed_tricalcium_phosphate_ore');
event.recipes.create.splashing([Item.of('gtceu:tricalcium_phosphate_dust')], Item.of('gtceu:impure_tricalcium_phosphate_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_redstone_ore').withChance(0.15), Item.of('5x gtceu:crushed_redstone_ore')], 'gtceu:raw_redstone');
event.recipes.create.milling([Item.of('gtceu:crushed_redstone_ore').withChance(0.05), Item.of('5x gtceu:crushed_redstone_ore')], 'gtceu:raw_redstone');
event.recipes.create.splashing([Item.of('gtceu:purified_redstone_ore'), Item.of('gtceu:cinnabar_dust').withChance(0.07)], Item.of('gtceu:crushed_redstone_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_redstone_dust')], 'gtceu:purified_redstone_ore');
event.recipes.create.milling([Item.of('gtceu:pure_redstone_dust')], 'gtceu:purified_redstone_ore');
event.recipes.create.splashing([Item.of('minecraft:redstone')], Item.of('gtceu:pure_redstone_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_redstone_dust')], 'gtceu:crushed_redstone_ore');
event.recipes.create.milling([Item.of('gtceu:impure_redstone_dust')], 'gtceu:crushed_redstone_ore');
event.recipes.create.splashing([Item.of('minecraft:redstone')], Item.of('gtceu:impure_redstone_dust'));



//fara output (no output)
event.recipes.create.crushing([Item.of('gtceu:crushed_magnesite_ore').withChance(0.15), Item.of('gtceu:crushed_magnesite_ore')], 'gtceu:raw_magnesite');
event.recipes.create.milling([Item.of('gtceu:crushed_magnesite_ore').withChance(0.05), Item.of('gtceu:crushed_magnesite_ore')], 'gtceu:raw_magnesite');
event.recipes.create.splashing([Item.of('gtceu:purified_magnesite_ore')], Item.of('gtceu:crushed_magnesite_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_magnesite_dust')], 'gtceu:purified_magnesite_ore');
event.recipes.create.milling([Item.of('gtceu:pure_magnesite_dust')], 'gtceu:purified_magnesite_ore');
event.recipes.create.splashing([Item.of('gtceu:magnesite_dust')], Item.of('gtceu:pure_magnesite_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_magnesite_dust')], 'gtceu:crushed_magnesite_ore');
event.recipes.create.milling([Item.of('gtceu:impure_magnesite_dust')], 'gtceu:crushed_magnesite_ore');
event.recipes.create.splashing([Item.of('gtceu:magnesite_dust')], Item.of('gtceu:impure_magnesite_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_graphite_ore').withChance(0.15), Item.of('gtceu:crushed_graphite_ore')], 'gtceu:raw_graphite');
event.recipes.create.milling([Item.of('gtceu:crushed_graphite_ore').withChance(0.05), Item.of('gtceu:crushed_graphite_ore')], 'gtceu:raw_graphite');
event.recipes.create.splashing([Item.of('gtceu:purified_graphite_ore')], Item.of('gtceu:crushed_graphite_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_graphite_dust')], 'gtceu:purified_graphite_ore');
event.recipes.create.milling([Item.of('gtceu:pure_graphite_dust')], 'gtceu:purified_graphite_ore');
event.recipes.create.splashing([Item.of('gtceu:graphite_dust')], Item.of('gtceu:pure_graphite_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_graphite_dust')], 'gtceu:crushed_graphite_ore');
event.recipes.create.milling([Item.of('gtceu:impure_graphite_dust')], 'gtceu:crushed_graphite_ore');
event.recipes.create.splashing([Item.of('gtceu:graphite_dust')], Item.of('gtceu:impure_graphite_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_spodumene_ore').withChance(0.15), Item.of('gtceu:crushed_spodumene_ore')], 'gtceu:raw_spodumene');
event.recipes.create.milling([Item.of('gtceu:crushed_spodumene_ore').withChance(0.05), Item.of('gtceu:crushed_spodumene_ore')], 'gtceu:raw_spodumene');
event.recipes.create.splashing([Item.of('gtceu:purified_spodumene_ore')], Item.of('gtceu:crushed_spodumene_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_spodumene_dust')], 'gtceu:purified_spodumene_ore');
event.recipes.create.milling([Item.of('gtceu:pure_spodumene_dust')], 'gtceu:purified_spodumene_ore');
event.recipes.create.splashing([Item.of('gtceu:spodumene_dust')], Item.of('gtceu:pure_spodumene_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_spodumene_dust')], 'gtceu:crushed_spodumene_ore');
event.recipes.create.milling([Item.of('gtceu:impure_spodumene_dust')], 'gtceu:crushed_spodumene_ore');
event.recipes.create.splashing([Item.of('gtceu:spodumene_dust')], Item.of('gtceu:impure_spodumene_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_bentonite_ore').withChance(0.15), Item.of('3x gtceu:crushed_bentonite_ore')], 'gtceu:raw_bentonite');
event.recipes.create.milling([Item.of('gtceu:crushed_bentonite_ore').withChance(0.05), Item.of('3x gtceu:crushed_bentonite_ore')], 'gtceu:raw_bentonite');
event.recipes.create.splashing([Item.of('gtceu:purified_bentonite_ore')], Item.of('gtceu:crushed_bentonite_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_bentonite_dust')], 'gtceu:purified_bentonite_ore');
event.recipes.create.milling([Item.of('gtceu:pure_bentonite_dust')], 'gtceu:purified_bentonite_ore');
event.recipes.create.splashing([Item.of('gtceu:bentonite_dust')], Item.of('gtceu:pure_bentonite_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_bentonite_dust')], 'gtceu:crushed_bentonite_ore');
event.recipes.create.milling([Item.of('gtceu:impure_bentonite_dust')], 'gtceu:crushed_bentonite_ore');
event.recipes.create.splashing([Item.of('gtceu:bentonite_dust')], Item.of('gtceu:impure_bentonite_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_fullers_earth_ore').withChance(0.15), Item.of('2x gtceu:crushed_fullers_earth_ore')], 'gtceu:raw_fullers_earth');
event.recipes.create.milling([Item.of('gtceu:crushed_fullers_earth_ore').withChance(0.05), Item.of('2x gtceu:crushed_fullers_earth_ore')], 'gtceu:raw_fullers_earth');
event.recipes.create.splashing([Item.of('gtceu:purified_fullers_earth_ore')], Item.of('gtceu:crushed_fullers_earth_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_fullers_earth_dust')], 'gtceu:purified_fullers_earth_ore');
event.recipes.create.milling([Item.of('gtceu:pure_fullers_earth_dust')], 'gtceu:purified_fullers_earth_ore');
event.recipes.create.splashing([Item.of('gtceu:fullers_earth_dust')], Item.of('gtceu:pure_fullers_earth_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_fullers_earth_dust')], 'gtceu:crushed_fullers_earth_ore');
event.recipes.create.milling([Item.of('gtceu:impure_fullers_earth_dust')], 'gtceu:crushed_fullers_earth_ore');
event.recipes.create.splashing([Item.of('gtceu:fullers_earth_dust')], Item.of('gtceu:impure_fullers_earth_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_zeolite_ore').withChance(0.15), Item.of('gtceu:crushed_zeolite_ore')], 'gtceu:raw_zeolite');
event.recipes.create.milling([Item.of('gtceu:crushed_zeolite_ore').withChance(0.05), Item.of('gtceu:crushed_zeolite_ore')], 'gtceu:raw_zeolite');
event.recipes.create.splashing([Item.of('gtceu:purified_zeolite_ore')], Item.of('gtceu:crushed_zeolite_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_zeolite_dust')], 'gtceu:purified_zeolite_ore');
event.recipes.create.milling([Item.of('gtceu:pure_zeolite_dust')], 'gtceu:purified_zeolite_ore');
event.recipes.create.splashing([Item.of('gtceu:zeolite_dust')], Item.of('gtceu:pure_zeolite_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_zeolite_dust')], 'gtceu:crushed_zeolite_ore');
event.recipes.create.milling([Item.of('gtceu:impure_zeolite_dust')], 'gtceu:crushed_zeolite_ore');
event.recipes.create.splashing([Item.of('gtceu:zeolite_dust')], Item.of('gtceu:impure_zeolite_dust'));




//2 outputuri (2 outputs)
event.recipes.create.crushing([Item.of('gtceu:crushed_goethite_ore').withChance(0.15), Item.of('gtceu:crushed_goethite_ore')], 'gtceu:raw_goethite');
event.recipes.create.milling([Item.of('gtceu:crushed_goethite_ore').withChance(0.05), Item.of('gtceu:crushed_goethite_ore')], 'gtceu:raw_goethite');
event.recipes.create.splashing([Item.of('gtceu:purified_goethite_ore'), Item.of('gtceu:malachite_dust').withChance(0.07)], Item.of('gtceu:crushed_goethite_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_goethite_dust'), Item.of('gtceu:yellow_limonite_dust').withChance(0.11)], 'gtceu:purified_goethite_ore');
event.recipes.create.milling([Item.of('gtceu:pure_goethite_dust'), Item.of('gtceu:yellow_limonite_dust').withChance(0.04)], 'gtceu:purified_goethite_ore');
event.recipes.create.splashing([Item.of('gtceu:goethite_dust')], Item.of('gtceu:pure_goethite_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_goethite_dust')], 'gtceu:crushed_goethite_ore');
event.recipes.create.milling([Item.of('gtceu:impure_goethite_dust')], 'gtceu:crushed_goethite_ore');
event.recipes.create.splashing([Item.of('gtceu:goethite_dust')], Item.of('gtceu:impure_goethite_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_tin_ore').withChance(0.15), Item.of('gtceu:crushed_tin_ore')], 'gtceu:raw_tin');
event.recipes.create.milling([Item.of('gtceu:crushed_tin_ore').withChance(0.05), Item.of('gtceu:crushed_tin_ore')], 'gtceu:raw_tin');
event.recipes.create.splashing([Item.of('gtceu:purified_tin_ore'), Item.of('gtceu:iron_dust').withChance(0.07)], Item.of('gtceu:crushed_tin_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_tin_dust'), Item.of('gtceu:zinc_dust').withChance(0.11)], 'gtceu:purified_tin_ore');
event.recipes.create.milling([Item.of('gtceu:pure_tin_dust'), Item.of('gtceu:zinc_dust').withChance(0.04)], 'gtceu:purified_tin_ore');
event.recipes.create.splashing([Item.of('gtceu:tin_dust')], Item.of('gtceu:pure_tin_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_tin_dust')], 'gtceu:crushed_tin_ore');
event.recipes.create.milling([Item.of('gtceu:impure_tin_dust')], 'gtceu:crushed_tin_ore');
event.recipes.create.splashing([Item.of('gtceu:tin_dust')], Item.of('gtceu:impure_tin_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_magnetite_ore').withChance(0.15), Item.of('gtceu:crushed_magnetite_ore')], 'gtceu:raw_magnetite');
event.recipes.create.milling([Item.of('gtceu:crushed_magnetite_ore').withChance(0.05), Item.of('gtceu:crushed_magnetite_ore')], 'gtceu:raw_magnetite');
event.recipes.create.splashing([Item.of('gtceu:purified_magnetite_ore'), Item.of('gtceu:iron_dust').withChance(0.07)], Item.of('gtceu:crushed_magnetite_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_magnetite_dust'), Item.of('gtceu:gold_dust').withChance(0.11)], 'gtceu:purified_magnetite_ore');
event.recipes.create.milling([Item.of('gtceu:pure_magnetite_dust'), Item.of('gtceu:gold_dust').withChance(0.04)], 'gtceu:purified_magnetite_ore');
event.recipes.create.splashing([Item.of('gtceu:magnetite_dust')], Item.of('gtceu:pure_magnetite_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_magnetite_dust')], 'gtceu:crushed_magnetite_ore');
event.recipes.create.milling([Item.of('gtceu:impure_magnetite_dust')], 'gtceu:crushed_magnetite_ore');
event.recipes.create.splashing([Item.of('gtceu:magnetite_dust')], Item.of('gtceu:impure_magnetite_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_pyrolusite_ore').withChance(0.15), Item.of('gtceu:crushed_pyrolusite_ore')], 'gtceu:raw_pyrolusite');
event.recipes.create.milling([Item.of('gtceu:crushed_pyrolusite_ore').withChance(0.05), Item.of('gtceu:crushed_pyrolusite_ore')], 'gtceu:raw_pyrolusite');
event.recipes.create.crushing([Item.of('gtceu:pure_pyrolusite_dust'), Item.of('gtceu:tantalite_dust').withChance(0.11)], 'gtceu:purified_pyrolusite_ore');
event.recipes.create.milling([Item.of('gtceu:pure_pyrolusite_dust'), Item.of('gtceu:tantalite_dust').withChance(0.04)], 'gtceu:purified_pyrolusite_ore');
event.recipes.create.splashing([Item.of('gtceu:pyrolusite_dust')], Item.of('gtceu:pure_pyrolusite_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_pyrolusite_dust')], 'gtceu:crushed_pyrolusite_ore');
event.recipes.create.milling([Item.of('gtceu:impure_pyrolusite_dust')], 'gtceu:crushed_pyrolusite_ore');
event.recipes.create.splashing([Item.of('gtceu:pyrolusite_dust')], Item.of('gtceu:impure_pyrolusite_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_pentlandite_ore').withChance(0.15), Item.of('gtceu:crushed_pentlandite_ore')], 'gtceu:raw_pentlandite');
event.recipes.create.milling([Item.of('gtceu:crushed_pentlandite_ore').withChance(0.05), Item.of('gtceu:crushed_pentlandite_ore')], 'gtceu:raw_pentlandite');
event.recipes.create.splashing([Item.of('gtceu:purified_pentlandite_ore'), Item.of('gtceu:iron_dust').withChance(0.07)], Item.of('gtceu:crushed_pentlandite_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_pentlandite_dust'), Item.of('gtceu:sulfur_dust').withChance(0.11)], 'gtceu:purified_pentlandite_ore');
event.recipes.create.milling([Item.of('gtceu:pure_pentlandite_dust'), Item.of('gtceu:sulfur_dust').withChance(0.04)], 'gtceu:purified_pentlandite_ore');
event.recipes.create.splashing([Item.of('gtceu:pentlandite_dust')], Item.of('gtceu:pure_pentlandite_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_pentlandite_dust')], 'gtceu:crushed_pentlandite_ore');
event.recipes.create.milling([Item.of('gtceu:impure_pentlandite_dust')], 'gtceu:crushed_pentlandite_ore');
event.recipes.create.splashing([Item.of('gtceu:pentlandite_dust')], Item.of('gtceu:impure_pentlandite_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_malachite_ore').withChance(0.15), Item.of('gtceu:crushed_malachite_ore')], 'gtceu:raw_malachite');
event.recipes.create.milling([Item.of('gtceu:crushed_malachite_ore').withChance(0.05), Item.of('gtceu:crushed_malachite_ore')], 'gtceu:raw_malachite');
event.recipes.create.splashing([Item.of('gtceu:purified_malachite_ore'), Item.of('gtceu:goethite_dust').withChance(0.07)], Item.of('gtceu:crushed_malachite_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_malachite_dust')], 'gtceu:purified_malachite_ore');
event.recipes.create.milling([Item.of('gtceu:pure_malachite_dust')], 'gtceu:purified_malachite_ore');
event.recipes.create.splashing([Item.of('gtceu:malachite_dust')], Item.of('gtceu:pure_malachite_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_malachite_dust')], 'gtceu:crushed_malachite_ore');
event.recipes.create.milling([Item.of('gtceu:impure_malachite_dust')], 'gtceu:crushed_malachite_ore');
event.recipes.create.splashing([Item.of('gtceu:malachite_dust')], Item.of('gtceu:impure_malachite_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_oilsands_ore').withChance(0.15), Item.of('gtceu:crushed_oilsands_ore')], 'gtceu:raw_oilsands');
event.recipes.create.milling([Item.of('gtceu:crushed_oilsands_ore').withChance(0.05), Item.of('gtceu:crushed_oilsands_ore')], 'gtceu:raw_oilsands');
event.recipes.create.splashing([Item.of('gtceu:purified_oilsands_ore'), Item.of('gtceu:oilsands_dust').withChance(0.07)], Item.of('gtceu:crushed_oilsands_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_oilsands_dust'), Item.of('gtceu:oilsands_dust').withChance(0.11)], 'gtceu:purified_oilsands_ore');
event.recipes.create.milling([Item.of('gtceu:pure_oilsands_dust'), Item.of('gtceu:oilsands_dust').withChance(0.04)], 'gtceu:purified_oilsands_ore');
event.recipes.create.splashing([Item.of('gtceu:oilsands_dust')], Item.of('gtceu:pure_oilsands_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_oilsands_dust')], 'gtceu:crushed_oilsands_ore');
event.recipes.create.milling([Item.of('gtceu:impure_oilsands_dust')], 'gtceu:crushed_oilsands_ore');
event.recipes.create.splashing([Item.of('gtceu:oilsands_dust')], Item.of('gtceu:impure_oilsands_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_vanadium_magnetite_ore').withChance(0.15), Item.of('gtceu:crushed_vanadium_magnetite_ore')], 'gtceu:raw_vanadium_magnetite');
event.recipes.create.milling([Item.of('gtceu:crushed_vanadium_magnetite_ore').withChance(0.05), Item.of('gtceu:crushed_vanadium_magnetite_ore')], 'gtceu:raw_vanadium_magnetite');
event.recipes.create.splashing([Item.of('gtceu:purified_vanadium_magnetite_ore'), Item.of('gtceu:magnetite_dust').withChance(0.07)], Item.of('gtceu:crushed_vanadium_magnetite_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_vanadium_magnetite_dust'), Item.of('gtceu:magnetite_dust').withChance(0.11)], 'gtceu:purified_vanadium_magnetite_ore');
event.recipes.create.milling([Item.of('gtceu:pure_vanadium_magnetite_dust'), Item.of('gtceu:magnetite_dust').withChance(0.04)], 'gtceu:purified_vanadium_magnetite_ore');
event.recipes.create.splashing([Item.of('gtceu:vanadium_magnetite_dust')], Item.of('gtceu:pure_vanadium_magnetite_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_vanadium_magnetite_dust')], 'gtceu:crushed_vanadium_magnetite_ore');
event.recipes.create.milling([Item.of('gtceu:impure_vanadium_magnetite_dust')], 'gtceu:crushed_vanadium_magnetite_ore');
event.recipes.create.splashing([Item.of('gtceu:vanadium_magnetite_dust')], Item.of('gtceu:impure_vanadium_magnetite_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_diatomite_ore').withChance(0.15), Item.of('gtceu:crushed_diatomite_ore')], 'gtceu:raw_diatomite');
event.recipes.create.milling([Item.of('gtceu:crushed_diatomite_ore').withChance(0.05), Item.of('gtceu:crushed_diatomite_ore')], 'gtceu:raw_diatomite');
event.recipes.create.splashing([Item.of('gtceu:purified_diatomite_ore'), Item.of('gtceu:hematite_dust').withChance(0.07)], Item.of('gtceu:crushed_diatomite_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_diatomite_dust'), Item.of('gtceu:sapphire_dust').withChance(0.11)], 'gtceu:purified_diatomite_ore');
event.recipes.create.milling([Item.of('gtceu:pure_diatomite_dust'), Item.of('gtceu:sapphire_dust').withChance(0.04)], 'gtceu:purified_diatomite_ore');
event.recipes.create.splashing([Item.of('gtceu:diatomite_dust')], Item.of('gtceu:pure_diatomite_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_diatomite_dust')], 'gtceu:crushed_diatomite_ore');
event.recipes.create.milling([Item.of('gtceu:impure_diatomite_dust')], 'gtceu:crushed_diatomite_ore');
event.recipes.create.splashing([Item.of('gtceu:diatomite_dust')], Item.of('gtceu:impure_diatomite_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_granitic_mineral_sand_ore').withChance(0.15), Item.of('gtceu:crushed_granitic_mineral_sand_ore')], 'gtceu:raw_granitic_mineral_sand');
event.recipes.create.milling([Item.of('gtceu:crushed_granitic_mineral_sand_ore').withChance(0.05), Item.of('gtceu:crushed_granitic_mineral_sand_ore')], 'gtceu:raw_granitic_mineral_sand');
event.recipes.create.splashing([Item.of('gtceu:purified_granitic_mineral_sand_ore'), Item.of('gtceu:deepslate_dust').withChance(0.07)], Item.of('gtceu:crushed_granitic_mineral_sand_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_granitic_mineral_sand_dust'), Item.of('gtceu:magnetite_dust').withChance(0.11)], 'gtceu:purified_granitic_mineral_sand_ore');
event.recipes.create.milling([Item.of('gtceu:pure_granitic_mineral_sand_dust'), Item.of('gtceu:magnetite_dust').withChance(0.04)], 'gtceu:purified_granitic_mineral_sand_ore');
event.recipes.create.splashing([Item.of('gtceu:granitic_mineral_sand_dust')], Item.of('gtceu:pure_granitic_mineral_sand_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_granitic_mineral_sand_dust')], 'gtceu:crushed_granitic_mineral_sand_ore');
event.recipes.create.milling([Item.of('gtceu:impure_granitic_mineral_sand_dust')], 'gtceu:crushed_granitic_mineral_sand_ore');
event.recipes.create.splashing([Item.of('gtceu:granitic_mineral_sand_dust')], Item.of('gtceu:impure_granitic_mineral_sand_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_red_garnet_ore').withChance(0.15), Item.of('gtceu:crushed_red_garnet_ore')], 'gtceu:raw_red_garnet');
event.recipes.create.milling([Item.of('gtceu:crushed_red_garnet_ore').withChance(0.05), Item.of('gtceu:crushed_red_garnet_ore')], 'gtceu:raw_red_garnet');
event.recipes.create.splashing([Item.of('gtceu:purified_red_garnet_ore'), Item.of('gtceu:red_garnet_dust').withChance(0.07)], Item.of('gtceu:crushed_red_garnet_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_red_garnet_dust'), Item.of('gtceu:yellow_garnet_dust').withChance(0.11)], 'gtceu:purified_red_garnet_ore');
event.recipes.create.milling([Item.of('gtceu:pure_red_garnet_dust'), Item.of('gtceu:yellow_garnet_dust').withChance(0.04)], 'gtceu:purified_red_garnet_ore');
event.recipes.create.splashing([Item.of('gtceu:red_garnet_dust')], Item.of('gtceu:pure_red_garnet_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_red_garnet_dust')], 'gtceu:crushed_red_garnet_ore');
event.recipes.create.milling([Item.of('gtceu:impure_red_garnet_dust')], 'gtceu:crushed_red_garnet_ore');
event.recipes.create.splashing([Item.of('gtceu:red_garnet_dust')], Item.of('gtceu:impure_red_garnet_dust'));
event.recipes.create.crushing([Item.of('gtceu:crushed_basaltic_mineral_sand_ore').withChance(0.15), Item.of('gtceu:crushed_basaltic_mineral_sand_ore')], 'gtceu:raw_basaltic_mineral_sand');
event.recipes.create.milling([Item.of('gtceu:crushed_basaltic_mineral_sand_ore').withChance(0.05), Item.of('gtceu:crushed_basaltic_mineral_sand_ore')], 'gtceu:raw_basaltic_mineral_sand');
event.recipes.create.splashing([Item.of('gtceu:purified_basaltic_mineral_sand_ore'), Item.of('gtceu:basalt_dust').withChance(0.07)], Item.of('gtceu:crushed_basaltic_mineral_sand_ore'));
event.recipes.create.crushing([Item.of('gtceu:pure_basaltic_mineral_sand_dust'), Item.of('gtceu:magnetite_dust').withChance(0.11)], 'gtceu:purified_basaltic_mineral_sand_ore');
event.recipes.create.milling([Item.of('gtceu:pure_basaltic_mineral_sand_dust'), Item.of('gtceu:magnetite_dust').withChance(0.04)], 'gtceu:purified_basaltic_mineral_sand_ore');
event.recipes.create.splashing([Item.of('gtceu:basaltic_mineral_sand_dust')], Item.of('gtceu:pure_basaltic_mineral_sand_dust'));
event.recipes.create.crushing([Item.of('gtceu:impure_basaltic_mineral_sand_dust')], 'gtceu:crushed_basaltic_mineral_sand_ore');
event.recipes.create.milling([Item.of('gtceu:impure_basaltic_mineral_sand_dust')], 'gtceu:crushed_basaltic_mineral_sand_ore');
event.recipes.create.splashing([Item.of('gtceu:basaltic_mineral_sand_dust')], Item.of('gtceu:impure_basaltic_mineral_sand_dust'));




















//chestii de sticla (glass stuff)
    event.shaped(
            Item.of('createframed:red_stained_framed_glass_door'),
            [
                    'AAB',
                    'AAC',
                    'AAD'
            ],
            {
                    B: '#forge:tools/screwdrivers',
                    A: 'createframed:red_stained_framed_glass',
                    D: '#forge:tools/files',
                    C: 'gtceu:iron_screw'
            }
    )
    event.shaped(
            Item.of('createframed:red_stained_framed_glass_trapdoor'),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    A: 'gtceu:iron_bolt',
                    B: 'createframed:red_stained_framed_glass',
                    C: 'gtceu:iron_rod'
            }
    )
    event.shaped(
            Item.of('createframed:red_stained_framed_glass_trapdoor', 2),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    B: 'createframed:red_stained_framed_glass',
                    C: 'gtceu:iron_rod',
                    A: 'gtceu:steel_bolt'
            }
    )
    event.shaped(
            Item.of('createframed:red_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:red_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:orange_stained_framed_glass_door'),
            [
                    'AAB',
                    'AAC',
                    'AAD'
            ],
            {
                    B: '#forge:tools/screwdrivers',
                    A: 'createframed:orange_stained_framed_glass',
                    D: '#forge:tools/files',
                    C: 'gtceu:iron_screw'
            }
    )
    event.shaped(
            Item.of('createframed:orange_stained_framed_glass_trapdoor'),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    A: 'gtceu:iron_bolt',
                    B: 'createframed:orange_stained_framed_glass',
                    C: 'gtceu:iron_rod'
            }
    )
    event.shaped(
            Item.of('createframed:orange_stained_framed_glass_trapdoor', 2),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    B: 'createframed:orange_stained_framed_glass',
                    C: 'gtceu:iron_rod',
                    A: 'gtceu:steel_bolt'
            }
    )
    event.shaped(
            Item.of('createframed:orange_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:orange_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:yellow_stained_framed_glass_door'),
            [
                    'AAB',
                    'AAC',
                    'AAD'
            ],
            {
                    B: '#forge:tools/screwdrivers',
                    A: 'createframed:yellow_stained_framed_glass',
                    D: '#forge:tools/files',
                    C: 'gtceu:iron_screw'
            }
    )
    event.shaped(
            Item.of('createframed:yellow_stained_framed_glass_trapdoor'),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    A: 'gtceu:iron_bolt',
                    B: 'createframed:yellow_stained_framed_glass',
                    C: 'gtceu:iron_rod'
            }
    )
    event.shaped(
            Item.of('createframed:yellow_stained_framed_glass_trapdoor', 2),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    B: 'createframed:yellow_stained_framed_glass',
                    C: 'gtceu:iron_rod',
                    A: 'gtceu:steel_bolt'
            }
    )
    event.shaped(
            Item.of('createframed:yellow_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:yellow_stained_framed_glass'
            }
    )
        event.shaped(
            Item.of('createframed:green_stained_framed_glass_door'),
            [
                    'AAB',
                    'AAC',
                    'AAD'
            ],
            {
                    B: '#forge:tools/screwdrivers',
                    A: 'createframed:green_stained_framed_glass',
                    D: '#forge:tools/files',
                    C: 'gtceu:iron_screw'
            }
    )
    event.shaped(
            Item.of('createframed:green_stained_framed_glass_trapdoor'),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    A: 'gtceu:iron_bolt',
                    B: 'createframed:green_stained_framed_glass',
                    C: 'gtceu:iron_rod'
            }
    )
    event.shaped(
            Item.of('createframed:green_stained_framed_glass_trapdoor', 2),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    B: 'createframed:green_stained_framed_glass',
                    C: 'gtceu:iron_rod',
                    A: 'gtceu:steel_bolt'
            }
    )
        event.shaped(
            Item.of('create:powered_latch'),
            [
                    'ABA',
                    'CDE',
                    'FEF'
            ],
            {
                    C: '#gtceu:circuits/lv',
                    D: 'minecraft:lever',
                    E: 'gtceu:red_alloy_single_cable',
                    B: 'minecraft:redstone_torch',
                    F: 'minecraft:stone_pressure_plate',
                    A: 'coregregation:andesite_alloy_screw'
            }
    )
    event.shaped(
            Item.of('create:powered_toggle_latch'),
            [
                    'ABA',
                    'CDE',
                    'FGF'
            ],
            {
                    C: '#gtceu:circuits/lv',
                    D: 'minecraft:lever',
                    G: 'gtceu:red_alloy_single_cable',
                    B: 'minecraft:redstone_torch',
                    F: 'minecraft:stone_pressure_plate',
                    E: 'coregregation:andesite_alloy_plate',
                    A: 'coregregation:andesite_alloy_screw'
            }
    )
    event.shaped(
            Item.of('createframed:green_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:green_stained_framed_glass'
            }
    )
        event.shaped(
            Item.of('createframed:lime_stained_framed_glass_door'),
            [
                    'AAB',
                    'AAC',
                    'AAD'
            ],
            {
                    B: '#forge:tools/screwdrivers',
                    A: 'createframed:lime_stained_framed_glass',
                    D: '#forge:tools/files',
                    C: 'gtceu:iron_screw'
            }
    )
    event.shaped(
            Item.of('createframed:lime_stained_framed_glass_trapdoor'),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    A: 'gtceu:iron_bolt',
                    B: 'createframed:lime_stained_framed_glass',
                    C: 'gtceu:iron_rod'
            }
    )
    event.shaped(
            Item.of('createframed:lime_stained_framed_glass_trapdoor', 2),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    B: 'createframed:lime_stained_framed_glass',
                    C: 'gtceu:iron_rod',
                    A: 'gtceu:steel_bolt'
            }
    )
    event.shaped(
            Item.of('createframed:lime_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:lime_stained_framed_glass'
            }
    )
        event.shaped(
            Item.of('createframed:blue_stained_framed_glass_door'),
            [
                    'AAB',
                    'AAC',
                    'AAD'
            ],
            {
                    B: '#forge:tools/screwdrivers',
                    A: 'createframed:blue_stained_framed_glass',
                    D: '#forge:tools/files',
                    C: 'gtceu:iron_screw'
            }
    )
    event.shaped(
            Item.of('createframed:blue_stained_framed_glass_trapdoor'),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    A: 'gtceu:iron_bolt',
                    B: 'createframed:blue_stained_framed_glass',
                    C: 'gtceu:iron_rod'
            }
    )
    event.shaped(
            Item.of('createframed:blue_stained_framed_glass_trapdoor', 2),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    B: 'createframed:blue_stained_framed_glass',
                    C: 'gtceu:iron_rod',
                    A: 'gtceu:steel_bolt'
            }
    )
    event.shaped(
            Item.of('createframed:blue_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:blue_stained_framed_glass'
            }
    )
        event.shaped(
            Item.of('createframed:light_blue_stained_framed_glass_door'),
            [
                    'AAB',
                    'AAC',
                    'AAD'
            ],
            {
                    B: '#forge:tools/screwdrivers',
                    A: 'createframed:light_blue_stained_framed_glass',
                    D: '#forge:tools/files',
                    C: 'gtceu:iron_screw'
            }
    )
    event.shaped(
            Item.of('createframed:light_blue_stained_framed_glass_trapdoor'),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    A: 'gtceu:iron_bolt',
                    B: 'createframed:light_blue_stained_framed_glass',
                    C: 'gtceu:iron_rod'
            }
    )
    event.shaped(
            Item.of('createframed:light_blue_stained_framed_glass_trapdoor', 2),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    B: 'createframed:light_blue_stained_framed_glass',
                    C: 'gtceu:iron_rod',
                    A: 'gtceu:steel_bolt'
            }
    )
    event.shaped(
            Item.of('createframed:light_blue_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:light_blue_stained_framed_glass'
            }
    )
        event.shaped(
            Item.of('createframed:cyan_stained_framed_glass_door'),
            [
                    'AAB',
                    'AAC',
                    'AAD'
            ],
            {
                    B: '#forge:tools/screwdrivers',
                    A: 'createframed:cyan_stained_framed_glass',
                    D: '#forge:tools/files',
                    C: 'gtceu:iron_screw'
            }
    )
    event.shaped(
            Item.of('createframed:cyan_stained_framed_glass_trapdoor'),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    A: 'gtceu:iron_bolt',
                    B: 'createframed:cyan_stained_framed_glass',
                    C: 'gtceu:iron_rod'
            }
    )
    event.shaped(
            Item.of('createframed:cyan_stained_framed_glass_trapdoor', 2),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    B: 'createframed:cyan_stained_framed_glass',
                    C: 'gtceu:iron_rod',
                    A: 'gtceu:steel_bolt'
            }
    )
    event.shaped(
            Item.of('createframed:cyan_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:cyan_stained_framed_glass'
            }
    )
        event.shaped(
            Item.of('createframed:purple_stained_framed_glass_door'),
            [
                    'AAB',
                    'AAC',
                    'AAD'
            ],
            {
                    B: '#forge:tools/screwdrivers',
                    A: 'createframed:purple_stained_framed_glass',
                    D: '#forge:tools/files',
                    C: 'gtceu:iron_screw'
            }
    )
    event.shaped(
            Item.of('createframed:purple_stained_framed_glass_trapdoor'),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    A: 'gtceu:iron_bolt',
                    B: 'createframed:purple_stained_framed_glass',
                    C: 'gtceu:iron_rod'
            }
    )
    event.shaped(
            Item.of('createframed:purple_stained_framed_glass_trapdoor', 2),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    B: 'createframed:purple_stained_framed_glass',
                    C: 'gtceu:iron_rod',
                    A: 'gtceu:steel_bolt'
            }
    )
    event.shaped(
            Item.of('createframed:purple_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:purple_stained_framed_glass'
            }
    )
        event.shaped(
            Item.of('createframed:magenta_stained_framed_glass_door'),
            [
                    'AAB',
                    'AAC',
                    'AAD'
            ],
            {
                    B: '#forge:tools/screwdrivers',
                    A: 'createframed:magenta_stained_framed_glass',
                    D: '#forge:tools/files',
                    C: 'gtceu:iron_screw'
            }
    )
    event.shaped(
            Item.of('createframed:magenta_stained_framed_glass_trapdoor'),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    A: 'gtceu:iron_bolt',
                    B: 'createframed:magenta_stained_framed_glass',
                    C: 'gtceu:iron_rod'
            }
    )
    event.shaped(
            Item.of('createframed:magenta_stained_framed_glass_trapdoor', 2),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    B: 'createframed:magenta_stained_framed_glass',
                    C: 'gtceu:iron_rod',
                    A: 'gtceu:steel_bolt'
            }
    )
    event.shaped(
            Item.of('createframed:magenta_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:magenta_stained_framed_glass'
            }
    )
        event.shaped(
            Item.of('createframed:pink_stained_framed_glass_door'),
            [
                    'AAB',
                    'AAC',
                    'AAD'
            ],
            {
                    B: '#forge:tools/screwdrivers',
                    A: 'createframed:pink_stained_framed_glass',
                    D: '#forge:tools/files',
                    C: 'gtceu:iron_screw'
            }
    )
    event.shaped(
            Item.of('createframed:pink_stained_framed_glass_trapdoor'),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    A: 'gtceu:iron_bolt',
                    B: 'createframed:pink_stained_framed_glass',
                    C: 'gtceu:iron_rod'
            }
    )
    event.shaped(
            Item.of('createframed:pink_stained_framed_glass_trapdoor', 2),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    B: 'createframed:pink_stained_framed_glass',
                    C: 'gtceu:iron_rod',
                    A: 'gtceu:steel_bolt'
            }
    )
    event.shaped(
            Item.of('createframed:pink_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:pink_stained_framed_glass'
            }
    )
        event.shaped(
            Item.of('createframed:black_stained_framed_glass_door'),
            [
                    'AAB',
                    'AAC',
                    'AAD'
            ],
            {
                    B: '#forge:tools/screwdrivers',
                    A: 'createframed:black_stained_framed_glass',
                    D: '#forge:tools/files',
                    C: 'gtceu:iron_screw'
            }
    )
    event.shaped(
            Item.of('createframed:black_stained_framed_glass_trapdoor'),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    A: 'gtceu:iron_bolt',
                    B: 'createframed:black_stained_framed_glass',
                    C: 'gtceu:iron_rod'
            }
    )
    event.shaped(
            Item.of('createframed:black_stained_framed_glass_trapdoor', 2),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    B: 'createframed:black_stained_framed_glass',
                    C: 'gtceu:iron_rod',
                    A: 'gtceu:steel_bolt'
            }
    )
    event.shaped(
            Item.of('createframed:black_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:black_stained_framed_glass'
            }
    )
        event.shaped(
            Item.of('createframed:gray_stained_framed_glass_door'),
            [
                    'AAB',
                    'AAC',
                    'AAD'
            ],
            {
                    B: '#forge:tools/screwdrivers',
                    A: 'createframed:gray_stained_framed_glass',
                    D: '#forge:tools/files',
                    C: 'gtceu:iron_screw'
            }
    )
    event.shaped(
            Item.of('createframed:gray_stained_framed_glass_trapdoor'),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    A: 'gtceu:iron_bolt',
                    B: 'createframed:gray_stained_framed_glass',
                    C: 'gtceu:iron_rod'
            }
    )
    event.shaped(
            Item.of('createframed:gray_stained_framed_glass_trapdoor', 2),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    B: 'createframed:gray_stained_framed_glass',
                    C: 'gtceu:iron_rod',
                    A: 'gtceu:steel_bolt'
            }
    )
    event.shaped(
            Item.of('createframed:gray_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:gray_stained_framed_glass'
            }
    )
        event.shaped(
            Item.of('createframed:light_gray_stained_framed_glass_door'),
            [
                    'AAB',
                    'AAC',
                    'AAD'
            ],
            {
                    B: '#forge:tools/screwdrivers',
                    A: 'createframed:light_gray_stained_framed_glass',
                    D: '#forge:tools/files',
                    C: 'gtceu:iron_screw'
            }
    )
    event.shaped(
            Item.of('createframed:light_gray_stained_framed_glass_trapdoor'),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    A: 'gtceu:iron_bolt',
                    B: 'createframed:light_gray_stained_framed_glass',
                    C: 'gtceu:iron_rod'
            }
    )
    event.shaped(
            Item.of('createframed:light_gray_stained_framed_glass_trapdoor', 2),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    B: 'createframed:light_gray_stained_framed_glass',
                    C: 'gtceu:iron_rod',
                    A: 'gtceu:steel_bolt'
            }
    )
    event.shaped(
            Item.of('createframed:light_gray_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:light_gray_stained_framed_glass'
            }
    )
        event.shaped(
            Item.of('createframed:white_stained_framed_glass_door'),
            [
                    'AAB',
                    'AAC',
                    'AAD'
            ],
            {
                    B: '#forge:tools/screwdrivers',
                    A: 'createframed:white_stained_framed_glass',
                    D: '#forge:tools/files',
                    C: 'gtceu:iron_screw'
            }
    )
    event.shaped(
            Item.of('createframed:white_stained_framed_glass_trapdoor'),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    A: 'gtceu:iron_bolt',
                    B: 'createframed:white_stained_framed_glass',
                    C: 'gtceu:iron_rod'
            }
    )
    event.shaped(
            Item.of('createframed:white_stained_framed_glass_trapdoor', 2),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    B: 'createframed:white_stained_framed_glass',
                    C: 'gtceu:iron_rod',
                    A: 'gtceu:steel_bolt'
            }
    )
    event.shaped(
            Item.of('createframed:white_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:white_stained_framed_glass'
            }
    )
        event.shaped(
            Item.of('createframed:brown_stained_framed_glass_door'),
            [
                    'AAB',
                    'AAC',
                    'AAD'
            ],
            {
                    B: '#forge:tools/screwdrivers',
                    A: 'createframed:brown_stained_framed_glass',
                    D: '#forge:tools/files',
                    C: 'gtceu:iron_screw'
            }
    )
    event.shaped(
            Item.of('createframed:brown_stained_framed_glass_trapdoor'),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    A: 'gtceu:iron_bolt',
                    B: 'createframed:brown_stained_framed_glass',
                    C: 'gtceu:iron_rod'
            }
    )
    event.shaped(
            Item.of('createframed:brown_stained_framed_glass_trapdoor', 2),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    B: 'createframed:brown_stained_framed_glass',
                    C: 'gtceu:iron_rod',
                    A: 'gtceu:steel_bolt'
            }
    )
    event.shaped(
            Item.of('createframed:brown_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:brown_stained_framed_glass'
            }
    )
        event.shaped(
            Item.of('createframed:tinted_framed_glass_door'),
            [
                    'AAB',
                    'AAC',
                    'AAD'
            ],
            {
                    B: '#forge:tools/screwdrivers',
                    A: 'createframed:tinted_framed_glass',
                    D: '#forge:tools/files',
                    C: 'gtceu:iron_screw'
            }
    )
    event.shaped(
            Item.of('createframed:tinted_framed_glass_trapdoor'),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    A: 'gtceu:iron_bolt',
                    B: 'createframed:tinted_framed_glass',
                    C: 'gtceu:iron_rod'
            }
    )
    event.shaped(
            Item.of('createframed:tinted_framed_glass_trapdoor', 2),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    B: 'createframed:tinted_framed_glass',
                    C: 'gtceu:iron_rod',
                    A: 'gtceu:steel_bolt'
            }
    )
    event.shaped(
            Item.of('createframed:tinted_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:tinted_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:red_stained_tiled_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:red_stained_tiled_glass'
            }
    )
    event.shaped(
            Item.of('createframed:horizontal_red_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:horizontal_red_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:vertical_red_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:vertical_red_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:yellow_stained_tiled_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:yellow_stained_tiled_glass'
            }
    )
    event.shaped(
            Item.of('createframed:horizontal_yellow_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:horizontal_yellow_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:vertical_yellow_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:vertical_yellow_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:orange_stained_tiled_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:orange_stained_tiled_glass'
            }
    )
    event.shaped(
            Item.of('createframed:horizontal_orange_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:horizontal_orange_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:vertical_orange_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:vertical_orange_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:green_stained_tiled_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:green_stained_tiled_glass'
            }
    )
    event.shaped(
            Item.of('createframed:horizontal_green_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:horizontal_green_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:vertical_green_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:vertical_green_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:lime_stained_tiled_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:lime_stained_tiled_glass'
            }
    )
    event.shaped(
            Item.of('createframed:horizontal_lime_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:horizontal_lime_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:vertical_lime_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:vertical_lime_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:blue_stained_tiled_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:blue_stained_tiled_glass'
            }
    )
    event.shaped(
            Item.of('createframed:horizontal_blue_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:horizontal_blue_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:vertical_blue_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:vertical_blue_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:light_blue_stained_tiled_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:light_blue_stained_tiled_glass'
            }
    )
    event.shaped(
            Item.of('createframed:horizontal_light_blue_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:horizontal_light_blue_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:vertical_light_blue_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:vertical_light_blue_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:cyan_stained_tiled_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:cyan_stained_tiled_glass'
            }
    )
    event.shaped(
            Item.of('createframed:horizontal_cyan_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:horizontal_cyan_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:vertical_cyan_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:vertical_cyan_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:purple_stained_tiled_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:purple_stained_tiled_glass'
            }
    )
    event.shaped(
            Item.of('createframed:horizontal_purple_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:horizontal_purple_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:vertical_purple_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:vertical_purple_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:magenta_stained_tiled_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:magenta_stained_tiled_glass'
            }
    )
    event.shaped(
            Item.of('createframed:horizontal_magenta_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:horizontal_magenta_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:vertical_magenta_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:vertical_magenta_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:pink_stained_tiled_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:pink_stained_tiled_glass'
            }
    )
    event.shaped(
            Item.of('createframed:horizontal_pink_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:horizontal_pink_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:vertical_pink_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:vertical_pink_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:black_stained_tiled_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:black_stained_tiled_glass'
            }
    )
    event.shaped(
            Item.of('createframed:horizontal_black_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:horizontal_black_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:vertical_black_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:vertical_black_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:gray_stained_tiled_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:gray_stained_tiled_glass'
            }
    )
    event.shaped(
            Item.of('createframed:horizontal_gray_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:horizontal_gray_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:vertical_gray_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:vertical_gray_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:light_gray_stained_tiled_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:light_gray_stained_tiled_glass'
            }
    )
    event.shaped(
            Item.of('createframed:horizontal_light_gray_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:horizontal_light_gray_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:vertical_light_gray_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:vertical_light_gray_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:brown_stained_tiled_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:brown_stained_tiled_glass'
            }
    )
    event.shaped(
            Item.of('createframed:horizontal_brown_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:horizontal_brown_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:vertical_brown_stained_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:vertical_brown_stained_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:tinted_tiled_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:tinted_tiled_glass'
            }
    )
    event.shaped(
            Item.of('createframed:horizontal_tinted_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:horizontal_tinted_framed_glass'
            }
    )
    event.shaped(
            Item.of('createframed:vertical_tinted_framed_glass_pane', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'createframed:vertical_tinted_framed_glass'
            }
    )




event.shaped('gtceu:primitive_blast_furnace', [
       
      'ABA',
      'BCB',
      'ABA'
 ],{
    A:'gtceu:firebricks',
    B:'ironfurnaces:iron_furnace',
    C:'#forge:tools/wrenches',
   
})
   event.shaped('gtceu:stone_gear', [
       
      'ABA',
      'BCB',
      'ABA'
 ],{
    A:'#chipped:stone',
    B:'#chipped:cobblestone',
    C:'#forge:tools/files'
   
})
 event.shaped('coregregation:double_andesite_alloy_sheet', [
       
      ' H ',
      ' S ',
      ' S '
 ],{
    S:'createdeco:andesite_sheet',
    H:'#forge:tools/hammers'
   
})
   event.shaped(
            Item.of('create:belt_connector'),
            [
                    'AAA',
                    'B B',
                    'AAA'
            ],
            {
                    B: '#forge:string',
                    A: 'minecraft:white_wool'
            }
    )
event.shaped('create_new_age:advanced_solar_heating_plate', [
       
  'ABA',
  'CDC',
  'EFE'
],{
A:'gtceu:steel_plate',
B:'#forge:glass_panes',
C:'gtceu:steel_rod',
D:'gtceu:hp_steam_solar_boiler',
E:'create_new_age:heat_pipe',
F:'#forge:tools/wrenches'
})

event.shaped('create_new_age:basic_solar_heating_plate', [
       
  'ABA',
  'CDC',
  'EFE'
],{
A:'gtceu:steel_plate',
B:'#forge:glass_panes',
C:'gtceu:copper_rod',
D:'gtceu:lp_steam_solar_boiler',
E:'create_new_age:heat_pipe',
F:'#forge:tools/wrenches'
})
event.shaped('create_new_age:stirling_engine', [
       
  'ABA',
  'CDE',
  'BFB'
],{
A:'gtceu:copper_bolt',
B:'gtceu:copper_plate',
C:'create:flywheel',
D:'create:gearbox',
E:'#forge:tools/hammers',
F:'create_new_age:heat_pipe'

})


  event.recipes.create.mechanical_crafting('create_new_age:carbon_brushes', [
    ' ABA ',
    'ACDCA',
    'BDEDB',
    'ACDCA',
    ' ABA '
  ], {
    A:'gtceu:rubber_rod',
    B:'gtceu:steel_plate',
    C:'gtceu:magnetic_iron_rod',
    D:'gtceu:copper_double_wire',
    E:'create:gearbox'
  })
  event.recipes.create.mechanical_crafting('create_new_age:generator_coil', [
    ' APA ',
    'ACBCA',
    'PBDBP',
    'ACBCA',
    ' APA '
  ], {
    A:'gtceu:iron_plate',
    B:'gtceu:steel_frame',
    C:'gtceu:copper_double_wire',
    D:'coregregation:andesite_alloy_rod',
    P:'gtceu:double_copper_plate'
  })
  event.recipes.create.mechanical_crafting('create:steam_engine', [
    'ABA',
    'CDE',
    'EFC',
    'GHG',
    'JKJ'
  ], {
    A:'coregregation:andesite_alloy_bolt',
    B:'gtceu:steel_plate',
    C:'gtceu:steel_screw',
    D:'coregregation:andesite_alloy_rod',
    E:'gtceu:steel_ring',
    F:'gtceu:bronze_plate',
    G:'coregregation:andesite_alloy_gear',
    H:'create:piston_extension_pole',
    J:'coregregation:andesite_alloy_screw',
    K:'gtceu:industrial_steam_casing'



  })
  event.recipes.create.mechanical_crafting('create:flywheel', [
    ' BBB ',
    'BRBRB',
    'BSCSB',
    'BRBRB',
    ' BBB '
  ], {
    B:'gtceu:brass_plate',
    R:'gtceu:long_steel_rod', 
    S:'gtceu:steel_plate',
    C:'coregregation:andesite_alloy_rod'
  })
  event.recipes.create.mechanical_crafting('create:large_water_wheel', [
    ' ABA ',
    'ACDCA',
    'BDEDB',
    'ACDCA',
    ' ABA '
  ], {
    A:'gtceu:treated_wood_plate',
    D:'gtceu:treated_wood_frame', 
    B:'coregregation:andesite_alloy_plate',
    C:'coregregation:andesite_alloy_bolt',
    E:'create:water_wheel'

  })
event.recipes.create.mechanical_crafting('create:crushing_wheel', [
    ' ABA ',
    'ACDCA',
    'BDEDB',
    'ACDCA',
    ' ABA '
  ], {
    A:'coregregation:andesite_alloy_plate',
    D:'gtceu:treated_wood_frame', 
    B:'coregregation:double_andesite_alloy_plate',
    C:'#forge:stone',
    E:'coregregation:andesite_alloy_rod'

  })
event.recipes.create.mechanical_crafting('create:smart_chute', [
    'ABA',
    'CDC',
    'AEA'
  ], {
    A:'gtceu:brass_screw',
    D:'create:chute', 
    B:'create:electron_tube',
    C:'gtceu:double_brass_plate',
    E:'gtceu:red_alloy_plate'

})
event.recipes.create.mechanical_crafting('create:content_observer', [
    'ABA',
    'CDC',
    'FEF'
  ], {
    A:'gtceu:brass_screw',
    B:'gtceu:double_brass_plate', 
    C:'gtceu:red_alloy_single_wire',
    D:'minecraft:observer',
    E:'create:electron_tube',
    F:'coregregation:andesite_alloy_plate'

})
event.recipes.create.mechanical_crafting('create:stockpile_switch', [
    'ABA',
    'CDE',
    'FBF'
  ], {
    A:'gtceu:double_brass_plate',
    B:'gtceu:red_alloy_plate', 
    C:'create:electron_tube',
    D:'create:brass_casing',
    E:'create:electron_tube',
    F:'gtceu:brass_screw'

})
  event.recipes.create.mechanical_crafting('create:clockwork_bearing', [
    'ABA',
    'CDE',
    'FGF',
    'HIH'
  ], {
    A:'coregregation:andesite_alloy_bolt',
    B:'coregregation:andesite_alloy_plate', 
    C:'create:precision_mechanism',
    D:'minecraft:observer',
    E:'gtceu:certus_quartz_gem',
    F:'coregregation:andesite_alloy_gear',
    G:'create:brass_casing',
    H:'gtceu:brass_screw',
    I:'create:gearbox'

  })

   event.recipes.create.mechanical_crafting('create:elevator_pulley', [
    'ABCD',
    'EFEG',
    'AHID'
  ], {
    A:'gtceu:red_alloy_plate',
    B:'create:rope_pulley', 
    C:'create:electron_tube',
    D:'gtceu:brass_screw',
    E:'coregregation:andesite_alloy_gear',
    F:'create:brass_casing',
    G:'coregregation:andesite_alloy_plate',
    H:'gtceu:steel_plate',
    I:'create:precision_mechanism'

    

  })

   event.recipes.create.mechanical_crafting('create:sequenced_gearshift', [
    ' ABC',
    'DFGF',
    'HABC'
  ], {
    A:'gtceu:double_brass_plate',
    B:'gtceu:red_alloy_single_wire', 
    C:'gtceu:brass_screw',
    D:'create:electron_tube',
    F:'coregregation:andesite_alloy_gear',
    G:'create:gearshift',
    H:'create:precision_mechanism'

    

  })
event.recipes.create.mechanical_crafting('create:rotation_speed_controller', [
    'A A',
    'BCJ',
    'EFG'
  ], {
    A:'gtceu:brass_screw',
    B:'coregregation:small_andesite_alloy_gear',
    C:'create:gearbox',
    E:'create:precision_mechanism',
    F:'gtceu:double_brass_plate',
    G:'create:electron_tube',
    J:'coregregation:andesite_alloy_gear'

  })
 event.recipes.create.mechanical_crafting('create:mechanical_arm', [
    ' ABC ',
    'DBEDC',
    'FGFHD'
  ], {
    A:'gtceu:steel_ring',
    B:'gtceu:long_brass_rod', 
    C:'gtceu:steel_plate',
    D:'gtceu:steel_screw',
    E:'create:precision_mechanism',
    F:'coregregation:andesite_alloy_gear',
    G:'create:gearshift',
    H:'create:electron_tube'
  })
event.recipes.create.mechanical_crafting('createbigcannons:he_shell', [
    'ABA',
    'CDC',
    'CDC',
    'AEA'
  ], {
    A:'gtceu:steel_bolt',
    B:'coregregation:flint_shard',
    C:'gtceu:steel_plate',
    D:'createbigcannons:packed_guncotton',
    E:'gtceu:wrought_iron_plate'
})
event.recipes.create.mechanical_crafting('createbigcannons:shrapnel_shell', [
    'ABA',
    'CFC',
    'CDC',
    'AEA'
  ], {
    A:'gtceu:steel_bolt',
    B:'coregregation:flint_shard',
    C:'gtceu:iron_plate',
    D:'createbigcannons:packed_guncotton',
    E:'gtceu:wrought_iron_plate',
    F:'createbigcannons:shot_balls'
})
event.recipes.create.mechanical_crafting('createbigcannons:fluid_shell', [
    'ABA',
    'CDC',
    'CDC',
    'AEA'
  ], {
    A:'gtceu:steel_bolt',
    B:'coregregation:flint_shard',
    C:'gtceu:steel_plate',
    D:'gtceu:bronze_normal_fluid_pipe',
    E:'gtceu:wrought_iron_plate'
})
event.recipes.create.mechanical_crafting('createbigcannons:ap_shell', [
    'IRI',
    'CEC',
    'CDC',
    'AEA'
  ], {
    A:'gtceu:steel_bolt',
    C:'gtceu:steel_plate',
    D:'createbigcannons:packed_guncotton',
    E:'gtceu:wrought_iron_plate',
    I:'gtceu:iron_plate',
    R:'gtceu:long_iron_rod',
}) 
  event.shaped('2x create_new_age:heat_pipe', [
       
    '   ',
    'ABA',
    'C D'
],{
  A:'gtceu:iron_plate',
  B:'gtceu:copper_small_fluid_pipe',
  C:'#forge:tools/hammers',
  D:'#forge:tools/wrenches'
 
})
event.shaped('create_new_age:redstone_magnet', [
       
  'SRS',
  'RFR',
  'SRS'
],{
R:'gtceu:magnetic_iron_rod',
F:'coregregation:andesite_alloy_frame',
S:'gtceu:red_alloy_screw'

})
event.shaped('create_new_age:layered_magnet', [
       
  'SRS',
  'RFR',
  'SRS'
],{
R:'gtceu:magnetic_iron_rod',
F:'gtceu:invar_frame',
S:'gtceu:electrum_screw'

})
event.shaped('create_new_age:netherite_magnet', [
       
  'SRS',
  'RFR',
  'SRS'
],{
R:'gtceu:dense_magnetic_steel_plate',
F:'gtceu:blue_steel_frame',
S:'gtceu:red_steel_screw'

})
event.shaped('create_new_age:fluxuated_magnetite', [
       
  'SRS',
  'RFR',
  'SRS'
],{
R:'gtceu:double_magnetic_steel_plate',
F:'gtceu:aluminium_frame',
S:'gtceu:blue_alloy_screw'

})
event.shaped('create_new_age:heat_pump', [
       
  'SRr',
  'GpG',
  'PWP'
],{
S:'gtceu:tin_screw',
R:'gtceu:tin_rotor',
r:'gtceu:tin_ring',
G:'coregregation:small_andesite_alloy_gear',
p:'create_new_age:heat_pipe',
P:'coregregation:andesite_alloy_plate',
W:'#forge:tools/wrenches',

})
event.shaped('create_new_age:heater', [
       
  'WWW',
  'pFp',
  'PwP'
],{
W:'gtceu:copper_quadruple_wire',
F:'coregregation:andesite_alloy_frame',
p:'create_new_age:heat_pipe',
P:'gtceu:steel_plate',
w:'#forge:tools/wrenches'


})
event.shaped('create:copper_backtank', [
       
  'HRW',
  'PBP',
  'bPb'
],{
b:'gtceu:copper_bolt',
B:'gtceu:wood_drum',
H:'#forge:tools/hammers',
P:'gtceu:double_copper_plate',
W:'#forge:tools/wrenches',
R:'coregregation:andesite_alloy_rod'


})
event.shaped('create:netherite_backtank', [
       
  'SBS',
  'PCP',
  'RPR'
],{
C:'minecraft:diamond_chestplate',
B:'create:copper_backtank',
S:'gtceu:diamond_screw',
P:'gtceu:double_black_steel_plate',
R:'gtceu:black_steel_rod'


})
event.shaped('create:wrench', [
       
  ' PP',
  ' GP',
  'HW '
],{
P:'gtceu:brass_plate',
G:'coregregation:small_andesite_alloy_gear',
H:'spartanweaponry:handle',
W:'#forge:tools/wrenches'

})
event.shaped('create:linked_controller', [
       
  'SLS',
  'BsB',
  '   '
],{
S:'coregregation:andesite_alloy_screw',
L:'create:redstone_link',
B:'#minecraft:wooden_buttons',
s:'#forge:tools/screwdrivers'

})
event.shaped('create:shaft', [
       
  'F  ',
  ' R ',
  '   '
],{
R:'coregregation:andesite_alloy_rod',
F:'#forge:tools/files'

})
event.shaped('create:cogwheel', [
       
  'BsB',
  'MGS',
  '   '
],{
B:'coregregation:andesite_alloy_bolt',
S:'#forge:tools/saws',
M:'#forge:tools/mallets',
G:'gtceu:small_treated_wood_gear',
s:'create:shaft'

})

event.shaped('create:large_cogwheel', [
       
  'BsB',
  'MGS',
  'B B'
],{
B:'coregregation:andesite_alloy_bolt',
S:'#forge:tools/saws',
M:'#forge:tools/mallets',
G:'gtceu:treated_wood_gear',
s:'create:shaft'

})
event.shaped('create:large_cogwheel', [
       
  'BMB',
  'PCP',
  '   '
],{
B:'coregregation:andesite_alloy_bolt',
C:'create:cogwheel',
M:'#forge:tools/mallets',
P:'gtceu:treated_wood_plate'


})
event.shaped('create:gearbox', [
       
  'SGS',
  'GCG',
  'WGs'
],{
C:'create:andesite_casing',
G:'create:cogwheel',
S:'coregregation:andesite_alloy_screw',
W:'#forge:tools/wrenches',
s:'#forge:tools/screwdrivers'

})
event.shaped(
    Item.of('create:clutch'),
    [
        'ABC',
        'DEF',
        'ABC'
    ],
    {
        E: 'create:gearbox',
        B: 'gtceu:red_alloy_single_wire',
        D: '#forge:tools/screwdrivers',
        C: 'coregregation:andesite_alloy_gear',
        A: 'coregregation:andesite_alloy_screw',
        F: 'coregregation:andesite_alloy_rod'
    }
)
event.shaped(
    Item.of('create:gearshift'),
    [
        'ABC',
        'DEF',
        'ABG'
    ],
    {
        E: 'create:gearbox',
        F: 'coregregation:small_andesite_alloy_gear',
        B: 'gtceu:red_alloy_single_wire',
        G: '#forge:tools/screwdrivers',
        C: 'coregregation:andesite_alloy_gear',
        A: 'coregregation:andesite_alloy_screw',
        D: 'coregregation:andesite_alloy_rod'
    }
)

event.shaped(
    Item.of('create:encased_chain_drive'),
    [
        'ABA',
        'CDC',
        '   '
    ],
    {
        B: '#forge:tools/screwdrivers',
        D: 'create:andesite_casing',
        A: 'coregregation:andesite_alloy_screw',
        C: 'coregregation:andesite_alloy_rod'
    }
)
event.shaped(
    Item.of('create:adjustable_chain_gearshift'),
    [
        'ABA',
        'CDE',
        'FBG'
    ],
    {
        B: 'gtceu:red_alloy_plate',
        C: 'create:electron_tube',
        G: '#forge:tools/screwdrivers',
        F: '#forge:tools/wrenches',
        D: 'create:encased_chain_drive',
        E: 'create:precision_mechanism',
        A: 'coregregation:andesite_alloy_screw'
    }
)
event.shaped(
    Item.of('create:chain_conveyor'),
    [
        'ABA',
        'CDC',
        'ABA'
    ],
    {
        B: 'gtceu:aluminium_gear',
        D: 'create:vertical_gearbox',
        C: 'coregregation:andesite_alloy_screw',
        A: 'gtceu:electrum_small_item_pipe'
    }
)
event.shaped(
    Item.of('create:water_wheel'),
    [
        'ABA',
        'CDC',
        'AEA'
    ],
    {
        D: 'create:gearbox',
        E: '#forge:tools/screwdrivers',
        A: 'gtceu:treated_wood_plate',
        B: '#forge:tools/saws',
        C: 'coregregation:andesite_alloy_screw'
    }
)
event.shaped(
    Item.of('create:encased_fan'),
    [
        'ABC',
        'DED',
        'FGF'
    ],
    {
        B: 'create:gearbox',
        A: '#forge:tools/screwdrivers',
        E: 'coregregation:andesite_alloy_rotor',
        G: '#chipped:iron_bars',
        C: '#forge:tools/hammers',
        D: 'coregregation:andesite_alloy_plate',
        F: 'coregregation:andesite_alloy_screw'
    }
)
event.shaped(
    Item.of('createaddition:rolling_mill'),
    [
        'ABA',
        'CBC',
        'DEF'
    ],
    {
        F: '#forge:tools/wrenches',
        D: '#forge:tools/screwdrivers',
        E: 'create:andesite_casing',
        C: 'gtceu:wrought_iron_plate',
        A: 'gtceu:wrought_iron_screw',
        B: 'gtceu:long_wrought_iron_rod'
    }
)
event.custom({
        type:"createaddition:rolling",
        input: {
            item: "coregregation:andesite_alloy_ingot"
        },
        result: {
            item: "createdeco:andesite_sheet",
            count: 1
        }
    })
event.custom({
        type:"createaddition:rolling",
        input: {
            item: "createdeco:andesite_sheet"
        },
        result: {
            item: "coregregation:andesite_alloy_rod",
            count: 1
        }
    })
    
event.shaped(
    Item.of('create:nozzle'),
    [
        'ABA',
        'C C',
        'DBE'
    ],
    {
        E: '#forge:tools/screwdrivers',
        D: '#forge:tools/wrenches',
        C: 'create:filter',
        B: 'coregregation:andesite_alloy_plate',
        A: 'coregregation:andesite_alloy_screw'
    }
)   
event.shaped(
    Item.of('create:turntable'),
    [
        'ABA',
        'CDE',
        '   '
    ],
    {
        E: '#forge:tools/screwdrivers',
        B: 'gtceu:wood_plate',
        C: '#forge:tools/saws',
        A: 'coregregation:andesite_alloy_screw',
        D: 'coregregation:andesite_alloy_rod'
    }
)
event.shaped(
    Item.of('create:hand_crank'),
    [
        'ABC',
        'DED',
        '  F'
    ],
    {
        C: '#forge:tools/mallets',
        E: 'gtceu:treated_wood_plate',
        B: '#forge:tools/screwdrivers',
        A: 'gtceu:wrought_iron_screw',
        D: 'gtceu:wrought_iron_bolt',
        F: 'gtceu:wrought_iron_rod'
    }
)
event.shaped(
    Item.of('create:cuckoo_clock'),
    [
        'ABA',
        'BCB',
        'DEF'
    ],
    {
        C: 'create:gearbox',
        A: 'gtceu:wood_bolt',
        B: 'gtceu:wood_plate',
        F: 'gtceu:gold_plate',
        D: 'gtceu:iron_spring',
        E: 'create:precision_mechanism'
    }
)
event.shaped(
    Item.of('create:millstone'),
    [
        'ABA',
        'CDC',
        'EFE'
    ],
    {
        F: 'create:gearbox',
        C: 'minecraft:stone_slab',
        B: '#forge:tools/wrenches',
        D: 'gtceu:stone_gear',
        A: 'gtceu:treated_wood_plate',
        E: 'coregregation:andesite_alloy_plate'
    }
)
event.shaped(
    Item.of('create:mechanical_press'),
    [
        'ABA',
        'CDC',
        'EFG'
    ],
    {
        C: 'gtceu:small_iron_gear',
        D: 'create:gearbox',
        B: 'create:piston_extension_pole',
        G: '#forge:tools/screwdrivers',
        E: '#forge:tools/wrenches',
        F: 'gtceu:double_wrought_iron_plate',
        A: 'coregregation:andesite_alloy_screw'
    }
)
event.shaped(
    Item.of('gtceu:small_treated_wood_gear'),
    [
        ' A ',
        ' B ',
        '   '
    ],
    {
        B: 'gtceu:treated_wood_plate',
        A: '#forge:tools/saws'
    }
)
event.shaped(
    Item.of('gtceu:treated_wood_gear'),
    [
        'ABA',
        'BCB',
        'ABA'
    ],
    {
        A: 'gtceu:wood_bolt',
        B: 'gtceu:treated_wood_plate',
        C: '#forge:tools/saws'
    }
)       
    event.shaped(
            Item.of('create:mechanical_mixer'),
            [
                    'ABA',
                    'CDC',
                    'EFG'
            ],
            {
                    D: 'create:gearbox',
                    B: 'create:piston_extension_pole',
                    G: '#forge:tools/screwdrivers',
                    F: 'create:whisk',
                    E: '#forge:tools/wrenches',
                    A: 'coregregation:andesite_alloy_screw',
                    C: 'create:cogwheel'
            }
    )
    event.shaped(
            Item.of('create:basin'),
            [
                    'A A',
                    'BCB',
                    'BDB'
            ],
            {
                    C: '#forge:tools/hammers',
                    B: 'coregregation:andesite_alloy_plate',
                    A: 'coregregation:andesite_alloy_bolt',
                    D: 'coregregation:double_andesite_alloy_plate'
            }
    )
    event.shaped(
            Item.of('create:depot'),
            [
                    'ABA',
                    'CDE',
                    '   '
            ],
            {
                    E: '#forge:tools/wrenches',
                    C: '#forge:tools/mallets',
                    D: 'create:andesite_casing',
                    B: 'coregregation:andesite_alloy_plate',
                    A: 'coregregation:andesite_alloy_bolt'
            }
    )
    event.shaped(
            Item.of('create:weighted_ejector'),
            [
                    'ABA',
                    'CDE',
                    'FGH'
            ],
            {
                    C: 'create:large_cogwheel',
                    H: '#forge:tools/screwdrivers',
                    F: '#forge:tools/wrenches',
                    B: '#forge:tools/mallets',
                    G: 'create:precision_mechanism',
                    E: 'gtceu:brass_plate',
                    A: 'gtceu:brass_screw',
                    D: 'create:depot'
            }
    )
    event.shaped(
            Item.of('create:chute', 2),
            [
                    'A A',
                    'ABA',
                    'CAC'
            ],
            {
                    C: 'gtceu:iron_bolt',
                    A: 'gtceu:iron_plate',
                    B: '#forge:tools/hammers'
            }
    )
    event.shaped(
            Item.of('create:speedometer'),
            [
                    'ABC',
                    'DEF',
                    'GHG'
            ],
            {
                    A: 'coregregation:small_andesite_alloy_gear',
                    B: 'create:gearbox',
                    D: '#forge:tools/screwdrivers',
                    F: '#forge:tools/wrenches',
                    H: 'minecraft:glass_pane',
                    C: 'coregregation:andesite_alloy_gear',
                    G: 'coregregation:andesite_alloy_screw',
                    E: 'coregregation:andesite_alloy_bolt'
            }
    )
    event.shaped(
            Item.of('create:stressometer'),
            [
                    'ABC',
                    'DEF',
                    'GHG'
            ],
            {
                    B: 'create:gearbox',
                    C: 'coregregation:small_andesite_alloy_gear',
                    D: '#forge:tools/screwdrivers',
                    F: '#forge:tools/wrenches',
                    H: 'minecraft:glass_pane',
                    A: 'coregregation:andesite_alloy_gear',
                    G: 'coregregation:andesite_alloy_screw',
                    E: 'coregregation:andesite_alloy_bolt'
            }
    )
    event.shaped(
            Item.of('create:wooden_bracket', 2),
            [
                    'ABA',
                    'CDC',
                    'BBB'
            ],
            {
                    D: 'gtceu:iron_ring',
                    A: 'gtceu:iron_bolt',
                    C: 'gtceu:iron_rod',
                    B: 'gtceu:wood_plate'
            }
    )
    event.shaped(
            Item.of('create:metal_bracket', 2),
            [
                    'ABA',
                    'CDC',
                    'BBB'
            ],
            {
                    D: 'gtceu:iron_ring',
                    A: 'gtceu:iron_bolt',
                    B: 'gtceu:iron_plate',
                    C: 'gtceu:iron_rod'
            }
    )
    event.shaped(
            Item.of('create:mechanical_pump'),
            [
                    'ABC',
                    'DEF',
                    'GBH'
            ],
            {
                    B: 'coregregation:small_andesite_alloy_gear',
                    E: 'gtceu:copper_normal_fluid_pipe',
                    G: 'coregregation:andesite_alloy_ring',
                    H: '#forge:tools/screwdrivers',
                    C: '#forge:tools/wrenches',
                    F: 'coregregation:andesite_alloy_plate',
                    A: 'coregregation:andesite_alloy_screw',
                    D: 'coregregation:andesite_alloy_rotor'
            }
    )
    event.shaped(
            Item.of('create:fluid_valve'),
            [
                    'ABA',
                    'CDC',
                    'EBE'
            ],
            {
                    D: 'gtceu:copper_normal_fluid_pipe',
                    E: 'coregregation:andesite_alloy_ring',
                    C: 'coregregation:andesite_alloy_gear',
                    A: 'coregregation:andesite_alloy_screw',
                    B: 'coregregation:andesite_alloy_rod'
            }
    )

    event.shaped(
            Item.of('create:copper_valve_handle'),
            [
                    'ABA',
                    'BCB',
                    'ABA'
            ],
            {
                    B: 'gtceu:copper_plate',
                    A: 'coregregation:andesite_alloy_screw',
                    C: 'coregregation:andesite_alloy_rod'
            }
    )
    event.shaped(
            Item.of('create:fluid_tank'),
            [
                    'ABA',
                    'CDC',
                    'ABA'
            ],
            {
                    A: 'gtceu:copper_plate',
                    C: 'minecraft:glass_pane',
                    D: 'create:copper_casing',
                    B: 'gtceu:copper_screw'
            }
    )
    event.shaped(
            Item.of('create:item_drain'),
            [
                    'ABA',
                    'CDE',
                    '   '
            ],
            {
                    E: '#forge:tools/screwdrivers',
                    B: 'chipped:woven_iron_bars',
                    D: 'create:copper_casing',
                    C: '#forge:tools/saws',
                    A: 'coregregation:andesite_alloy_screw'
            }
    )
    event.shaped(
            Item.of('create:spout'),
            [
                    'ABA',
                    'CDC',
                    'EFG'
            ],
            {
                    G: '#forge:tools/screwdrivers',
                    E: '#forge:tools/wrenches',
                    F: 'create:mechanical_pump',
                    B: 'minecraft:glass_pane',
                    D: 'create:copper_casing',
                    A: 'coregregation:andesite_alloy_screw',
                    C: 'coregregation:andesite_alloy_rod'
            }
    )
    event.shaped(
            Item.of('create:portable_fluid_interface'),
            [
                    'ABC',
                    'DEF',
                    'GBC'
            ],
            {
                    C: 'gtceu:copper_plate',
                    F: 'create:mechanical_pump',
                    G: '#forge:tools/wrenches',
                    D: 'create:fluid_tank',
                    B: 'gtceu:red_alloy_bolt',
                    A: '#forge:tools/hammers',
                    E: 'minecraft:piston'
            }
    )
    event.shaped(
            Item.of('minecraft:piston'),
            [
                    'ABA',
                    'CDC',
                    'EFE'
            ],
            {
                    A: 'gtceu:tin_bolt',
                    F: 'gtceu:red_alloy_plate',
                    D: 'create:piston_extension_pole',
                    B: "#minecraft:wooden_slabs",
                    E: 'minecraft:cobblestone',
                    C: 'gtceu:iron_gear'
            }
    )
    event.shaped(
            Item.of('create:mechanical_piston'),
            [
                    'ABA',
                    'CDC',
                    'EFE'
            ],
            {
                    C: 'coregregation:small_andesite_alloy_gear',
                    D: 'create:gearbox',
                    F: '#forge:tools/wrenches',
                    B: 'gtceu:treated_wood_plate',
                    E: 'coregregation:andesite_alloy_screw',
                    A: 'coregregation:andesite_alloy_bolt'
            }
    )
    event.shaped(
            Item.of('create:piston_extension_pole', 4),
            [
                    'ABA',
                    'CDE',
                    'ABA'
            ],
            {
                    B: 'coregregation:andesite_alloy_ring',
                    D: 'gtceu:long_wood_rod',
                    C: '#forge:tools/mallets',
                    A: 'coregregation:andesite_alloy_bolt',
                    E: '#forge:tools/files'
            }
    )
    event.shaped(
            Item.of('create:gantry_carriage'),
            [
                    'ABA',
                    'CDE',
                    'FGF'
            ],
            {
                    D: 'create:gearbox',
                    E: '#forge:tools/screwdrivers',
                    C: '#forge:tools/wrenches',
                    B: 'minecraft:slime_ball',
                    F: 'create:cogwheel',
                    G: 'coregregation:andesite_alloy_screw',
                    A: 'gtceu:steel_plate'
            }
    )
    event.shaped(
            Item.of('create:gantry_shaft', 2),
            [
                    'ABC',
                    'DED',
                    'FBA'
            ],
            {
                    B: 'gtceu:red_alloy_single_wire',
                    F: '#forge:tools/screwdrivers',
                    D: 'gtceu:wood_plate',
                    A: 'gtceu:steel_screw',
                    C: '#forge:tools/saws',
                    E: 'coregregation:andesite_alloy_rod'
            }
    )
    event.shaped(
            Item.of('create:windmill_bearing'),
            [
                    'ABA',
                    'CDE',
                    'FGF'
            ],
            {
                    D: 'coregregation:small_andesite_alloy_gear',
                    B: 'gtceu:iron_plate',
                    E: '#forge:tools/wrenches',
                    C: '#forge:tools/hammers',
                    F: 'coregregation:andesite_alloy_plate',
                    G: 'create:vertical_gearbox',
                    A: 'coregregation:andesite_alloy_bolt'
            }
    )
    event.shaped(
            Item.of('create:mechanical_bearing'),
            [
                    'ABA',
                    'CDC',
                    'EFG'
            ],
            {
                    C: 'coregregation:small_andesite_alloy_gear',
                    B: 'gtceu:iron_plate',
                    F: 'gtceu:treated_wood_plate',
                    E: '#forge:tools/hammers',
                    G: '#forge:tools/wrenches',
                    D: 'create:vertical_gearbox',
                    A: 'coregregation:andesite_alloy_bolt'
            }
    )
    event.shaped(
            Item.of('create:cart_assembler'),
            [
                    'ABA',
                    'CDC',
                    'BEB'
            ],
            {
                    C: 'gtceu:red_alloy_single_wire',
                    D: 'gtceu:treated_wood_plate',
                    E: '#forge:tools/hammers',
                    A: 'coregregation:andesite_alloy_bolt',
                    B: 'gtceu:steel_plate'
            }
    )
    event.shaped(
            Item.of('create:rope_pulley'),
            [
                    'ABA',
                    'CDC',
                    'EFG'
            ],
            {
                    B: 'create:gearbox',
                    C: 'coregregation:small_andesite_alloy_gear',
                    G: '#forge:tools/screwdrivers',
                    E: '#forge:tools/wrenches',
                    D: 'farmersdelight:rope',
                    F: 'coregregation:andesite_alloy_plate',
                    A: 'coregregation:andesite_alloy_screw'
            }
    )
    event.shaped(
            Item.of('create:controller_rail', 6),
            [
                    'ABA',
                    'CDC',
                    'E F'
            ],
            {
                    C: 'gtceu:red_alloy_single_wire',
                    B: 'create:electron_tube',
                    F: '#forge:tools/screwdrivers',
                    E: '#forge:tools/wrenches',
                    A: 'coregregation:andesite_alloy_screw',
                    D: 'minecraft:powered_rail'
            }
    )
    event.shaped(
            Item.of('create:linear_chassis', 3),
            [
                    'ABA',
                    'CDC',
                    'ABA'
            ],
            {
                    B: 'gtceu:wood_plate',
                    D: 'create:andesite_casing',
                    C: 'coregregation:andesite_alloy_screw',
                    A: 'coregregation:andesite_alloy_bolt'
            }
    )
    event.shaped(
            Item.of('create:radial_chassis', 3),
            [
                    'ABA',
                    'CDC',
                    'ABA'
            ],
            {
                    C: 'gtceu:wood_plate',
                    D: 'create:andesite_casing',
                    B: 'coregregation:andesite_alloy_screw',
                    A: 'coregregation:andesite_alloy_bolt'
            }
    )
    event.shaped(
            Item.of('create:sticker'),
            [
                    'ABA',
                    'CDC',
                    'EFE'
            ],
            {
                    D: 'gtceu:wood_plate',
                    B: 'minecraft:slime_ball',
                    E: 'coregregation:andesite_alloy_plate',
                    A: 'coregregation:andesite_alloy_screw',
                    C: 'create:andesite_bars',
                    F: 'coregregation:double_andesite_alloy_plate'
            }
    )
    event.shaped(
            Item.of('create:andesite_bars', 8),
            [
                    ' A ',
                    'BBB',
                    'BBB'
            ],
            {
                    A: '#forge:tools/hammers',
                    B: 'coregregation:andesite_alloy_rod'
            }
    )
    event.shaped(
            Item.of('create:contraption_controls'),
            [
                    'ABA',
                    'CDE',
                    '   '
            ],
            {
                    C: '#forge:tools/screwdrivers',
                    E: '#forge:tools/wrenches',
                    D: 'create:andesite_casing',
                    A: 'gtceu:red_alloy_screw',
                    B: 'coregregation:andesite_alloy_plate'
            }
    )
    event.shaped(
            Item.of('create:mechanical_drill'),
            [
                    'ABA',
                    'CDC',
                    'EFE'
            ],
            {
                    C: 'coregregation:small_andesite_alloy_gear',
                    D: 'create:gearbox',
                    B: '#forge:tools/wrenches',
                    F: 'gtceu:steel_drill_head',
                    E: 'gtceu:steel_screw',
                    A: 'gtceu:steel_plate'
            }
    )
    event.shaped(
            Item.of('create:andesite_funnel'),
            [
                    'ABA',
                    'CDC',
                    'EFG'
            ],
            {
                    G: '#forge:tools/screwdrivers',
                    E: '#forge:tools/wrenches',
                    F: 'minecraft:dried_kelp',
                    B: 'minecraft:redstone',
                    D: 'coregregation:andesite_alloy_plate',
                    A: 'coregregation:andesite_alloy_screw',
                    C: 'coregregation:andesite_alloy_rod'
            }
    )
    event.shaped(
            Item.of('create:mechanical_saw'),
            [
                    'ABA',
                    'CDC',
                    'EFG'
            ],
            {
                    C: 'coregregation:small_andesite_alloy_gear',
                    D: 'create:gearbox',
                    G: '#forge:tools/screwdrivers',
                    E: '#forge:tools/wrenches',
                    B: 'gtceu:wrought_iron_buzz_saw_blade',
                    A: 'coregregation:andesite_alloy_screw',
                    F: 'gtceu:steel_plate'
            }
    )
    event.shaped(
            Item.of('create:deployer'),
            [
                    'ABA',
                    'CDC',
                    'EFG'
            ],
            {
                    D: 'create:gearbox',
                    A: 'create:electron_tube',
                    B: 'create:piston_extension_pole',
                    G: '#forge:tools/screwdrivers',
                    E: '#forge:tools/wrenches',
                    F: 'create:brass_hand',
                    C: 'coregregation:small_andesite_alloy_gear'
            }
    )
    event.shaped(
            Item.of('create:portable_storage_interface'),
            [
                    'ABC',
                    'DEF',
                    'GBC'
            ],
            {
                    G: '#forge:tools/wrenches',
                    D: 'create:andesite_casing',
                    B: 'gtceu:red_alloy_bolt',
                    A: '#forge:tools/hammers',
                    C: 'gtceu:steel_screw',
                    F: 'gtceu:tin_large_item_pipe',
                    E: 'minecraft:piston'
            }
    )
    event.shaped(
            Item.of('create:redstone_contact'),
            [
                    'ABA',
                    'CDC',
                    'EFG'
            ],
            {
                    F: 'gtceu:red_alloy_rod',
                    G: '#forge:tools/screwdrivers',
                    D: 'coregregation:andesite_alloy_frame',
                    E: '#forge:tools/wrenches',
                    A: 'gtceu:steel_screw',
                    B: 'minecraft:stone_button',
                    C: 'gtceu:steel_plate'
            }
    )
    event.shaped(
            Item.of('create:mechanical_harvester'),
            [
                    'ABC',
                    'DEF',
                    'ABC'
            ],
            {
                    E: 'coregregation:small_andesite_alloy_gear',
                    D: 'create:andesite_casing',
                    A: 'coregregation:andesite_alloy_plate',
                    C: 'coregregation:andesite_alloy_screw',
                    F: 'gtceu:iron_scythe',
                    B: 'coregregation:andesite_alloy_rod'
            }
    ).damageIngredient('gtceu:iron_scythe', '99999')
        event.shaped(
            Item.of('create:mechanical_plough'),
            [
                    'ABC',
                    'DEE',
                    'ABC'
            ],
            {
                    D: 'create:andesite_casing',
                    A: 'coregregation:andesite_alloy_plate',
                    E: 'gtceu:wrought_iron_plate',
                    C: 'coregregation:andesite_alloy_screw',
                    B: 'coregregation:andesite_alloy_rod'
            }
    )
    event.shaped(
            Item.of('create:mechanical_roller'),
            [
                    'ABA',
                    'CDE',
                    'DEF'
            ],
            {
                    E: 'coregregation:andesite_alloy_ring',
                    B: 'create:electron_tube',
                    F: 'create:crushing_wheel',
                    C: 'create:andesite_casing',
                    A: 'coregregation:andesite_alloy_screw',
                    D: 'coregregation:andesite_alloy_rod'
            }
    )
    event.shaped(
            Item.of('create:sail_frame', 4),
            [
                    'ABA',
                    'BCB',
                    'ABA'
            ],
            {
                    B: 'gtceu:long_wood_rod',
                    A: 'gtceu:wood_bolt',
                    C: '#forge:tools/mallets'
            }
    )
    event.shapeless(
            Item.of('create:white_sail'),
            [
                    'create:sail_frame',
                    'minecraft:white_carpet'
            ]
    )
     event.shapeless(
            Item.of('3x coregregation:piece_of_chocolate'),
            [
                    'create:bar_of_chocolate',
                    '#forge:tools/knives'
            ]
    )
        event.shaped(
            Item.of('create:mechanical_crafter', 3),
            [
                    'ABA',
                    'CDE',
                    'FGH'
            ],
            {
                    G: 'minecraft:crafting_table',
                    E: 'create:electron_tube',
                    H: '#forge:tools/screwdrivers',
                    F: '#forge:tools/wrenches',
                    B: 'create:brass_casing',
                    C: 'create:precision_mechanism',
                    D: 'coregregation:andesite_alloy_gear',
                    A: 'coregregation:andesite_alloy_screw'
            }
    )
    event.shaped(
            Item.of('create:track_station'),
            [
                    'ABA',
                    'CDE',
                    'BFB'
            ],
            {
                    C: '#forge:tools/wrenches',
                    B: 'gtceu:wood_plate',
                    E: '#forge:tools/mallets',
                    F: 'minecraft:compass',
                    A: 'coregregation:andesite_alloy_screw',
                    D: 'create:railway_casing'
            }
    )
    event.shaped(
            Item.of('minecraft:compass'),
            [
                    'ABC',
                    'DED',
                    'FGA'
            ],
            {
                    C: 'gtceu:magnetic_iron_bolt',
                    D: 'gtceu:iron_ring',
                    G: '#forge:tools/screwdrivers',
                    E: 'gtceu:iron_plate',
                    F: 'gtceu:copper_bolt',
                    B: 'minecraft:glass_pane',
                    A: 'gtceu:iron_screw'
            }
    )
    event.shaped(
            Item.of('create:track_signal'),
            [
                    'ABA',
                    'EDE',
                    'CFC'
            ],
            {
                    B: 'gtceu:lv_emitter',
                    F: '#forge:tools/wrenches',
                    E: 'gtceu:red_alloy_bolt',
                    A: 'coregregation:andesite_alloy_screw',
                    D: 'create:railway_casing',
                    C: 'gtceu:steel_plate'
            }
    )
    event.shaped(
            Item.of('create:track_observer'),
            [
                    'ABA',
                    'CDC',
                    'EFG'
            ],
            {
                    C: 'gtceu:red_alloy_plate',
                    G: '#forge:tools/screwdrivers',
                    E: '#forge:tools/wrenches',
                    B: 'gtceu:treated_wood_plate',
                    F: 'minecraft:observer',
                    A: 'coregregation:andesite_alloy_screw',
                    D: 'create:railway_casing'
            }
    )
    event.shaped(
            Item.of('create:controls'),
            [
                    'ABA',
                    'CDC',
                    'EFG'
            ],
            {
                    B: 'minecraft:lever',
                    E: '#forge:tools/wrenches',
                    F: 'gtceu:treated_wood_plate',
                    G: '#forge:tools/mallets',
                    C: 'coregregation:andesite_alloy_gear',
                    D: 'create:railway_casing',
                    A: 'coregregation:andesite_alloy_bolt'
            }
    )
    event.shaped(
            Item.of('create:brass_funnel'),
            [
                    'ABA',
                    'CDC',
                    'EFG'
            ],
            {
                    B: 'create:electron_tube',
                    G: '#forge:tools/screwdrivers',
                    E: '#forge:tools/wrenches',
                    F: 'minecraft:dried_kelp',
                    D: 'create:andesite_funnel',
                    C: 'gtceu:double_brass_plate',
                    A: 'gtceu:brass_screw'
            }
    )
    event.shaped(
            Item.of('create:andesite_tunnel'),
            [
                    'ABA',
                    'C C',
                    'DBE'
            ],
            {
                    E: '#forge:tools/screwdrivers',
                    D: '#forge:tools/wrenches',
                    C: 'create:andesite_funnel',
                    B: 'coregregation:andesite_alloy_plate',
                    A: 'coregregation:andesite_alloy_screw'
            }
    )
    event.shaped(
            Item.of('create:brass_tunnel'),
            [
                    'ABA',
                    'C C',
                    'DBE'
            ],
            {
                    E: '#forge:tools/screwdrivers',
                    D: '#forge:tools/wrenches',
                    C: 'create:brass_funnel',
                    B: 'gtceu:brass_plate',
                    A: 'gtceu:brass_screw'
            }
    )
    event.shaped(
            Item.of('create:item_vault'),
            [
                    'ABA',
                    'CDC',
                    'ABA'
            ],
            {
                    B: 'coregregation:double_andesite_alloy_plate',
                    D: '#chipped:barrel',
                    A: 'coregregation:andesite_alloy_screw',
                    C: 'coregregation:andesite_alloy_rod'
            }
    )
    event.shaped(
            Item.of('create:item_hatch'),
            [
                    'ABA',
                    'CDC',
                    'EFG'
            ],
            {
                    C: 'coregregation:andesite_alloy_ring',
                    G: '#forge:tools/screwdrivers',
                    D: 'gtceu:iron_plate',
                    E: '#forge:tools/wrenches',
                    B: '#forge:tools/hammers',
                    A: 'coregregation:andesite_alloy_screw',
                    F: 'coregregation:double_andesite_alloy_plate'
            }
    )
    event.shaped(
            Item.of('create:packager'),
            [
                    'ABA',
                    'CDC',
                    'EBE'
            ],
            {
                    B: '#gtceu:circuits/lv',
                    E: 'gtceu:red_alloy_single_cable',
                    D: 'gtceu:aluminium_frame',
                    A: 'create:cardboard',
                    C: 'gtceu:lv_electric_piston'
            }
    )
    event.shaped(
            Item.of('create:package_frogport'),
            [
                    'ABA',
                    'CDC',
                    'EBE'
            ],
            {
                    B: '#gtceu:circuits/lv',
                    E: 'gtceu:red_alloy_single_cable',
                    D: 'gtceu:aluminium_frame',
                    C: 'gtceu:lv_conveyor_module',
                    A: 'coregregation:andesite_alloy_screw'
            }
    )
    event.shaped(
            Item.of('create:white_postbox'),
            [
                    'ABC',
                    'BDE',
                    'FBC'
            ],
            {
                    F: 'coregregation:andesite_alloy_ring',
                    B: 'gtceu:wood_plate',
                    E: '#forge:tools/mallets',
                    D: 'gtceu:wood_frame',
                    A: 'coregregation:andesite_alloy_screw',
                    C: 'coregregation:andesite_alloy_bolt'
            }
    )
    event.shaped(
            Item.of('create:stock_link'),
            [
                    'ABA',
                    'CDC',
                    'EBE'
            ],
            {
                    C: '#gtceu:circuits/lv',
                    E: 'gtceu:red_alloy_single_cable',
                    A: 'gtceu:lv_emitter',
                    D: 'create:andesite_casing',
                    B: 'gtceu:aluminium_screw'
            }
    )
    event.shaped(
            Item.of('create:stock_ticker'),
            [
                    'ABA',
                    'CDC',
                    'EBE'
            ],
            {
                    C: 'coregregation:small_andesite_alloy_gear',
                    A: 'gtceu:aluminium_screw',
                    E: 'gtceu:gold_spring',
                    D: 'create:stock_link',
                    B: 'gtceu:glass_plate'
            }
    )
    event.shaped(
            Item.of('create:redstone_requester'),
            [
                    'ABA',
                    'CDC',
                    'EBE'
            ],
            {
                    B: 'gtceu:aluminium_screw',
                    C: '#gtceu:circuits/lv',
                    E: 'gtceu:red_alloy_single_cable',
                    A: 'gtceu:lv_emitter',
                    D: 'create:item_vault'
            }
    )
    event.shaped(
            Item.of('create:factory_gauge'),
            [
                    'ABA',
                    'CDE',
                    '   '
            ],
            {
                    E: '#gtceu:circuits/lv',
                    B: '#forge:tools/screwdrivers',
                    C: 'gtceu:vacuum_tube',
                    D: 'gtceu:brass_plate',
                    A: 'coregregation:andesite_alloy_screw'
            }
    )
    event.shaped(
            Item.of('create:white_table_cloth'),
            [
                    'AAA',
                    'B B',
                    '   '
            ],
            {
                    B: 'minecraft:string',
                    A: 'minecraft:white_carpet'
            }
    )
    event.shapeless(
            Item.of('create:andesite_table_cloth'),
            [
                    'create:andesite_casing',
                    'create:white_table_cloth'
            ]
    )
    event.shapeless(
            Item.of('create:brass_table_cloth'),
            [
                    'create:brass_casing',
                    'create:white_table_cloth'
            ]
    )
    event.shapeless(
            Item.of('create:copper_table_cloth'),
            [
                    'create:white_table_cloth',
                    'create:copper_casing'
            ]
    )
    event.shaped(
            Item.of('create:display_link'),
            [
                    'ABA',
                    'CDE',
                    'FGF'
            ],
            {
                    E: '#gtceu:circuits/lv',
                    F: 'gtceu:red_alloy_single_cable',
                    B: '#forge:tools/screwdrivers',
                    C: 'gtceu:lv_emitter',
                    D: 'create:brass_casing',
                    G: 'gtceu:steel_screw',
                    A: 'gtceu:brass_screw'
            }
    )
    event.shaped(
            Item.of('create:display_board', 4),
            [
                    'ABA',
                    'CDE',
                    'ABA'
            ],
            {
                    D: 'coregregation:small_andesite_alloy_gear',
                    E: '#forge:tools/screwdrivers',
                    C: '#forge:tools/wrenches',
                    A: 'coregregation:andesite_alloy_plate',
                    B: 'coregregation:double_andesite_alloy_plate'
            }
    )
    event.shaped(
            Item.of('create:rose_quartz_lamp'),
            [
                    'ABA',
                    'CDC',
                    'EBF'
            ],
            {
                    B: 'gtceu:red_alloy_plate',
                    C: 'create:polished_rose_quartz',
                    F: '#forge:tools/screwdrivers',
                    D: 'coregregation:andesite_alloy_frame',
                    A: 'coregregation:andesite_alloy_screw',
                    E: '#forge:tools/files'
            }
    )
    event.shaped(
            Item.of('create:redstone_link'),
            [
                    'ABA',
                    'CDC',
                    '   '
            ],
            {
                    B: 'gtceu:lv_emitter',
                    C: 'create:filter',
                    D: 'create:andesite_casing',
                    A: 'gtceu:red_alloy_screw'
            }
    )
    event.shaped(
            Item.of('create:analog_lever'),
            [
                    ' A ',
                    'BCB',
                    'DED'
            ],
            {
                    B: 'coregregation:small_andesite_alloy_gear',
                    E: 'gtceu:red_alloy_single_wire',
                    A: 'minecraft:lever',
                    C: '#forge:tools/wrenches',
                    D: 'coregregation:andesite_alloy_plate'
            }
    )
    event.shaped(
            Item.of('gtceu:copper_normal_fluid_pipe'),
            [
                    '   ',
                    ' A ',
                    '   '
            ],
            {
                    A: 'create:fluid_pipe'
            }
    )
    event.shapeless(
            Item.of('gtceu:certus_quartz_gem'),
            [
                    'ae2:certus_quartz_crystal'
            ]
    )
    event.shapeless(
            Item.of('gtceu:certus_quartz_dust'),
            [
                    'ae2:certus_quartz_dust'
            ]
    )
    event.shaped(
            Item.of('create:whisk'),
            [
                    '   ',
                    'ABA',
                    'ACA'
            ],
            {
                    B: '#forge:tools/hammers',
                    C: 'coregregation:andesite_alloy_plate',
                    A: 'coregregation:andesite_alloy_rod'
            }
    )
    event.shaped(
            Item.of('create:brass_hand'),
            [
                    'ABC',
                    'DEB',
                    'FDG'
            ],
            {
                    C: 'gtceu:brass_rod',
                    F: 'coregregation:andesite_alloy_ring',
                    A: '#forge:tools/files',
                    D: 'coregregation:andesite_alloy_plate',
                    E: 'gtceu:brass_plate',
                    B: 'gtceu:brass_screw',
                    G: '#forge:tools/screwdrivers'
            }
    )
    event.shapeless(
            Item.of('create:crafter_slot_cover'),
            [
                    'gtceu:brass_plate'
            ]
    )
    event.shaped(
            Item.of('create:goggles'),
            [
                    'ABA',
                    'CDC',
                    'EFE'
            ],
            {
                    D: 'minecraft:leather',
                    F: '#forge:tools/screwdrivers',
                    C: '#forge:glass_panes',
                    E: 'gtceu:gold_plate',
                    B: 'minecraft:string',
                    A: 'gtceu:iron_screw'
            }
    )
    event.shaped(
            Item.of('create:super_glue'),
            [
                    ' AB',
                    ' CA',
                    '   '
            ],
            {
                    C: 'gtceu:iron_ring',
                    B: 'gtceu:wrought_iron_foil',
                    A: 'minecraft:slime_ball'
            }
    )
    event.shaped(
            Item.of('create:electron_tube'),
            [
                    'ABA',
                    'CCC',
                    '   '
            ],
            {
                    B: 'create:polished_rose_quartz',
                    C: 'gtceu:iron_single_wire',
                    A: 'coregregation:andesite_alloy_bolt'
            }
    )
    event.shaped(
            Item.of('create:pulse_repeater'),
            [
                    'ABA',
                    'CDE',
                    'FGF'
            ],
            {
                    B: 'gtceu:red_alloy_single_cable',
                    E: '#gtceu:circuits/lv',
                    C: 'minecraft:redstone_torch',
                    G: 'gtceu:gold_plate',
                    F: 'minecraft:stone_pressure_plate',
                    A: 'coregregation:andesite_alloy_screw',
                    D: '#forge:tools/screwdrivers'
            }
    )
    event.shaped(
            Item.of('create:pulse_extender'),
            [
                    'ABA',
                    'CDC',
                    'EFE'
            ],
            {
                    D: '#gtceu:circuits/lv',
                    F: 'gtceu:red_alloy_single_cable',
                    C: 'minecraft:redstone_torch',
                    E: 'minecraft:stone_pressure_plate',
                    A: 'gtceu:brass_screw',
                    B: '#forge:tools/screwdrivers'
            }
    )
    event.shaped(
            Item.of('create:pulse_timer'),
            [
                    'ABA',
                    'CDE',
                    'FGF'
            ],
            {
                    E: 'gtceu:red_alloy_single_cable',
                    G: '#gtceu:circuits/lv',
                    C: 'minecraft:redstone_torch',
                    D: 'gtceu:gold_plate',
                    F: 'minecraft:stone_pressure_plate',
                    A: 'gtceu:brass_screw',
                    B: '#forge:tools/screwdrivers'
            }
    )
    event.shaped(
            Item.of('create:desk_bell'),
            [
                    'ABA',
                    'CDC',
                    'EEE'
            ],
            {
                    E: 'gtceu:wood_plate',
                    C: 'gtceu:brass_plate',
                    A: 'gtceu:brass_screw',
                    B: '#forge:tools/screwdrivers',
                    D: 'coregregation:andesite_alloy_rod'
            }
    )
    event.shaped(
            Item.of('create:clipboard'),
            [
                    'ABA',
                    'CDC',
                    ' E '
            ],
            {
                    B: 'coregregation:andesite_alloy_ring',
                    C: 'gtceu:wood_plate',
                    D: 'minecraft:paper',
                    A: 'coregregation:andesite_alloy_screw',
                    E: '#forge:tools/screwdrivers'
            }
    )
    event.shaped(
            Item.of('create:brown_toolbox'),
            [
                    'ABA',
                    'BCB',
                    'DCE'
            ],
            {
                    B: 'minecraft:leather',
                    D: '#forge:tools/knives',
                    C: 'gtceu:brass_plate',
                    A: 'gtceu:brass_screw',
                    E: '#forge:tools/screwdrivers'
            }
    )
    event.shaped(
            Item.of('create:copper_diving_helmet'),
            [
                    'ABA',
                    'CDC',
                    'ECF'
            ],
            {
                    C: 'gtceu:copper_plate',
                    A: 'gtceu:copper_bolt',
                    D: 'minecraft:glass_pane',
                    E: '#forge:tools/hammers',
                    F: '#forge:tools/files',
                    B: 'gtceu:copper_helmet'
            }
    )
    event.shaped(
            Item.of('create:copper_diving_boots'),
            [
                    '   ',
                    'ABA',
                    'CDC'
            ],
            {
                    A: 'gtceu:iron_bolt',
                    B: 'gtceu:copper_boots',
                    C: 'gtceu:double_iron_plate',
                    D: '#forge:tools/hammers'
            }
    )
    event.shaped(
            Item.of('create:netherite_diving_helmet'),
            [
                    'ABA',
                    'CDC',
                    'ECF'
            ],
            {
                    C: 'gtceu:double_black_steel_plate',
                    A: 'gtceu:diamond_screw',
                    D: 'gtceu:glass_plate',
                    E: '#forge:tools/hammers',
                    B: 'minecraft:diamond_helmet',
                    F: '#forge:tools/screwdrivers'
            }
    )
    event.shaped(
            Item.of('create:netherite_diving_boots'),
            [
                    '   ',
                    'ABA',
                    'CDC'
            ],
            {
                    C: 'gtceu:double_black_steel_plate',
                    A: 'gtceu:diamond_screw',
                    D: '#forge:tools/screwdrivers',
                    B: 'minecraft:diamond_boots'
            }
    )
    event.shaped(
            Item.of('create:filter'),
            [
                    '   ',
                    'ABA',
                    '   '
            ],
            {
                    A: 'gtceu:iron_rod',
                    B: 'minecraft:white_carpet'
            }
    )
    event.shaped(
            Item.of('create:attribute_filter'),
            [
                    '   ',
                    'ABA',
                    '   '
            ],
            {
                    A: 'gtceu:brass_rod',
                    B: 'create:filter'
            }
    )
    event.shaped(
            Item.of('create:package_filter'),
            [
                    '   ',
                    'ABA',
                    '   '
            ],
            {
                    A: 'gtceu:zinc_rod',
                    B: 'minecraft:white_carpet'
            }
    )

event.shaped(
    Item.of('crusty_chunks:blast_furnace_bricks', 2),
    [
        'AAA',
        'ABA',
        'AAA'
    ],
    {
        B: 'coregregation:chisel_with_mortar',
        A: 'crusty_chunks:blast_furnace_brick'
    }
).replaceIngredient('coregregation:chisel_with_mortar', 'rechiseled:chisel')

event.recipes.create.item_application('create:andesite_casing', ['#forge:stripped_logs', 'coregregation:andesite_alloy_ingot']);
event.recipes.create.item_application('create:railway_casing', ['create:brass_casing', 'tconstruct:obsidian_pane']);

event.stonecutting('4x create:copycat_step', 'coregregation:andesite_alloy_frame');
event.stonecutting('4x create:copycat_panel', 'coregregation:andesite_alloy_frame');
event.stonecutting('createdeco:decal_warning', 'gtceu:iron_plate');
event.stonecutting('createdeco:decal_creeper', 'gtceu:iron_plate');
event.stonecutting('createdeco:decal_skull', 'gtceu:iron_plate');
event.stonecutting('createdeco:decal_flow', 'gtceu:iron_plate');
event.stonecutting('createdeco:decal_ice', 'gtceu:iron_plate');
event.stonecutting('createdeco:decal_radioactive', 'gtceu:iron_plate');
event.stonecutting('createdeco:decal_top_left', 'gtceu:iron_plate');
event.stonecutting('createdeco:decal_up', 'gtceu:iron_plate');
event.stonecutting('createdeco:decal_top_right', 'gtceu:iron_plate');
event.stonecutting('createdeco:decal_left', 'gtceu:iron_plate');
event.stonecutting('createdeco:decal_right', 'gtceu:iron_plate');
event.stonecutting('createdeco:decal_cross', 'gtceu:iron_plate');
event.stonecutting('createdeco:decal_down_left', 'gtceu:iron_plate');
event.stonecutting('createdeco:decal_down_right', 'gtceu:iron_plate');
event.stonecutting('createdeco:decal_down', 'gtceu:iron_plate');
event.stonecutting('createdeco:decal_fluid', 'gtceu:iron_plate');
event.stonecutting('createdeco:decal_fire', 'gtceu:iron_plate');
event.stonecutting('createdeco:decal_electrical', 'gtceu:iron_plate');
event.stonecutting('createdeco:decal_fire_diamond', 'gtceu:iron_plate');
event.stonecutting('createdeco:decal_no_entry', 'gtceu:iron_plate');


})












ServerEvents.recipes(event => {

event.recipes.createSequencedAssembly(['16x create:track'], '#create:sleepers',
   [
     event.recipes.create.deploying('create:incomplete_track', ['create:incomplete_track', 'gtceu:long_iron_rod']),
   event.recipes.create.deploying('create:incomplete_track', ['create:incomplete_track', 'gtceu:iron_bolt']),
   event.recipes.create.deploying('create:incomplete_track', ['create:incomplete_track', 'gtceu:iron_bolt']),
    event.recipes.create.pressing('create:incomplete_track', 'create:incomplete_track')
   ]
  ).transitionalItem('create:incomplete_track').loops(2);

event.recipes.createSequencedAssembly(['create:precision_mechanism'], 'gtceu:brass_plate',
   [
  event.recipes.create.deploying('create:incomplete_precision_mechanism', ['create:incomplete_precision_mechanism', 'coregregation:small_andesite_alloy_gear']),
  event.recipes.create.deploying('create:incomplete_precision_mechanism', ['create:incomplete_precision_mechanism', 'coregregation:andesite_alloy_gear']),
  event.recipes.create.deploying('create:incomplete_precision_mechanism', ['create:incomplete_precision_mechanism', 'gtceu:iron_spring']),
  event.recipes.create.deploying('create:incomplete_precision_mechanism', ['create:incomplete_precision_mechanism', 'create:electron_tube']),
  event.recipes.create.deploying('create:incomplete_precision_mechanism', ['create:incomplete_precision_mechanism', 'gtceu:iron_round'])

   ]
  ).transitionalItem('create:incomplete_precision_mechanism').loops(1);

event.recipes.createSequencedAssembly(['create:blaze_cake'], 'create:blaze_cake_base',
   [
     event.recipes.create.filling('create:blaze_cake_base', ['create:blaze_cake_base', Fluid.of('minecraft:lava', 250)]),
  event.recipes.create.deploying('create:blaze_cake_base', ['create:blaze_cake_base', 'gtceu:obsidian_dust']),
    event.recipes.create.deploying('create:blaze_cake_base', ['create:blaze_cake_base', 'gtceu:obsidian_dust']),
 event.recipes.create.pressing('create:blaze_cake_base', 'create:blaze_cake_base')
   ]
  ).transitionalItem('create:blaze_cake_base').loops(2);

event.recipes.createSequencedAssembly(['minecraft:cake'], 'createaddition:cake_base_baked',
   [
     event.recipes.create.filling('minecraft:cake', ['minecraft:cake', Fluid.of('kubejs:cake_frosting', 500)]),
     event.recipes.create.deploying('minecraft:cake', ['minecraft:cake', 'minecraft:sweet_berries'])
   ]
  ).transitionalItem('coregregation:unfinished_cake').loops(1);
  event.recipes.createSequencedAssembly(['minecraft:cake'], 'coregregation:unfinished_cake',
   [
     event.recipes.create.filling('coregregation:unfinished_cake', ['coregregation:unfinished_cake', Fluid.of('kubejs:cake_frosting', 50)]),
     event.recipes.create.deploying('coregregation:unfinished_cake', ['coregregation:unfinished_cake', 'minecraft:sweet_berries'])
   ]
  ).transitionalItem('coregregation:unfinished_cake').loops(1);

  event.recipes.createSequencedAssembly([Item.of('createbigcannons:big_cartridge', {Power:0})], 'kubejs:cartridge_case',
   [
     event.recipes.create.cutting('createbigcannons:partially_formed_big_cartridge', ['createbigcannons:partially_formed_big_cartridge']),
     event.recipes.create.deploying('createbigcannons:partially_formed_big_cartridge', ['createbigcannons:partially_formed_big_cartridge', 'superbwarfare:primer']),
     event.recipes.create.pressing('createbigcannons:partially_formed_big_cartridge', ['createbigcannons:partially_formed_big_cartridge'])
   ]
  ).transitionalItem('kubejs:cartridge_case').loops(1);



event.recipes.createSequencedAssembly(['gtceu:basic_electronic_circuit'], "gtceu:resin_printed_circuit_board",
   [
     event.recipes.create.deploying('gtceu:basic_electronic_circuit', ['gtceu:basic_electronic_circuit', "#gtceu:circuits/ulv"]),
     event.recipes.create.deploying('gtceu:basic_electronic_circuit', ['gtceu:basic_electronic_circuit', "#gtceu:circuits/ulv"]),
     event.recipes.create.deploying('gtceu:basic_electronic_circuit', ['gtceu:basic_electronic_circuit', "gtceu:resistor"]),
     event.recipes.create.deploying('gtceu:basic_electronic_circuit', ['gtceu:basic_electronic_circuit', "gtceu:resistor"]),
     event.recipes.create.deploying('gtceu:basic_electronic_circuit', ['gtceu:basic_electronic_circuit', "gtceu:red_alloy_single_cable"]),
     event.recipes.create.deploying('gtceu:basic_electronic_circuit', ['gtceu:basic_electronic_circuit', "gtceu:red_alloy_single_cable"]),
     event.recipes.create.deploying('gtceu:basic_electronic_circuit', ['gtceu:basic_electronic_circuit', "gtceu:red_alloy_single_cable"]),
     event.recipes.create.deploying('gtceu:basic_electronic_circuit', ['gtceu:basic_electronic_circuit', "gtceu:steel_plate"]),
   ]
  ).transitionalItem('coregregation:unfinished_basic_electronic_circuit').loops(1);

    

//45acp and 7.62x25
event.recipes.createSequencedAssembly(Item.of('tacz:ammo', {AmmoId:"tacz:45acp"}), "kubejs:45acp_casing",
   [
    event.recipes.create.deploying(Item.of('tacz:ammo', {AmmoId:"tacz:45acp"}), [Item.of('tacz:ammo', {AmmoId:"tacz:45acp"}), "coregregation:tiny_smokeless_powder_dust"]),
    event.recipes.create.deploying(Item.of('tacz:ammo', {AmmoId:"tacz:45acp"}), [Item.of('tacz:ammo', {AmmoId:"tacz:45acp"}), "coregregation:tiny_smokeless_powder_dust"]),
    event.recipes.create.deploying(Item.of('tacz:ammo', {AmmoId:"tacz:45acp"}), [Item.of('tacz:ammo', {AmmoId:"tacz:45acp"}), "kubejs:45acp_bullets"]),
    event.recipes.create.pressing(Item.of('tacz:ammo', {AmmoId:"tacz:45acp"}), Item.of('tacz:ammo', {AmmoId:"tacz:45acp"})),
   ]
  ).transitionalItem("kubejs:45acp_casing").loops(1);
event.recipes.createSequencedAssembly(Item.of('tacz:ammo', {AmmoId:"tacz:762x25"}), "kubejs:762x25_casing",
   [
    event.recipes.create.deploying(Item.of('tacz:ammo', {AmmoId:"tacz:762x25"}), [Item.of('tacz:ammo', {AmmoId:"tacz:762x25"}), "coregregation:tiny_smokeless_powder_dust"]),
    event.recipes.create.deploying(Item.of('tacz:ammo', {AmmoId:"tacz:45acp"}), [Item.of('tacz:ammo', {AmmoId:"tacz:45acp"}), "coregregation:tiny_smokeless_powder_dust"]),
    event.recipes.create.deploying(Item.of('tacz:ammo', {AmmoId:"tacz:762x25"}), [Item.of('tacz:ammo', {AmmoId:"tacz:762x25"}), "kubejs:762x25_bullets"]),
    event.recipes.create.pressing(Item.of('tacz:ammo', {AmmoId:"tacz:762x25"}), Item.of('tacz:ammo', {AmmoId:"tacz:762x25"})),
   ]
  ).transitionalItem("kubejs:762x25_casing").loops(1);




//gt parts
    event.recipes.createSequencedAssembly(["gtceu:lv_conveyor_module"], "coregregation:rubber_belt",
        [
            event.recipes.create.deploying("gtceu:lv_conveyor_module", ["gtceu:lv_conveyor_module", "gtceu:lv_electric_motor"]),
            event.recipes.create.deploying("gtceu:lv_conveyor_module", ["gtceu:lv_conveyor_module", "gtceu:lv_electric_motor"]),
            event.recipes.create.deploying("gtceu:lv_conveyor_module", ["gtceu:lv_conveyor_module", "gtceu:tin_single_cable"]),
        ]
    ).transitionalItem("coregregation:unfinished_lv_conveyor_module").loops(1);
    
    event.recipes.createSequencedAssembly(["gtceu:lv_electric_pump"], "gtceu:bronze_normal_fluid_pipe",
        [
            event.recipes.create.deploying("gtceu:lv_electric_pump", ["gtceu:lv_electric_pump", ["gtceu:rubber_ring", "gtceu:silicone_rubber_ring", "gtceu:styrene_butadiene_rubber_ring"]]),
            event.recipes.create.deploying("gtceu:lv_electric_pump", ["gtceu:lv_electric_pump", ["gtceu:rubber_ring", "gtceu:silicone_rubber_ring", "gtceu:styrene_butadiene_rubber_ring"]]),
            event.recipes.create.deploying("gtceu:lv_electric_pump", ["gtceu:lv_electric_pump", "gtceu:tin_rotor"]),
            event.recipes.create.deploying("gtceu:lv_electric_pump", ["gtceu:lv_electric_pump", "gtceu:tin_single_cable"]),
            event.recipes.create.deploying("gtceu:lv_electric_pump", ["gtceu:lv_electric_pump", "gtceu:tin_screw"]),
            event.recipes.create.deploying("gtceu:lv_electric_pump", ["gtceu:lv_electric_pump", "gtceu:lv_electric_motor"]),
        ]
    ).transitionalItem("coregregation:unfinished_lv_electric_pump").loops(1);

    event.recipes.createSequencedAssembly(["gtceu:lv_electric_piston"], "gtceu:small_steel_gear",
        [
            event.recipes.create.deploying("gtceu:lv_electric_piston", ["gtceu:lv_electric_piston", "gtceu:steel_plate"]),
            event.recipes.create.deploying("gtceu:lv_electric_piston", ["gtceu:lv_electric_piston", "gtceu:steel_plate"]),         
            event.recipes.create.deploying("gtceu:lv_electric_piston", ["gtceu:lv_electric_piston", "gtceu:steel_plate"]),
            event.recipes.create.deploying("gtceu:lv_electric_piston", ["gtceu:lv_electric_piston", "gtceu:steel_rod"]),
            event.recipes.create.deploying("gtceu:lv_electric_piston", ["gtceu:lv_electric_piston", "gtceu:steel_rod"]),
            event.recipes.create.deploying("gtceu:lv_electric_piston", ["gtceu:lv_electric_piston", "gtceu:tin_single_cable"]),
            event.recipes.create.deploying("gtceu:lv_electric_piston", ["gtceu:lv_electric_piston", "gtceu:tin_single_cable"]),
            event.recipes.create.deploying("gtceu:lv_electric_piston", ["gtceu:lv_electric_piston", "gtceu:lv_electric_motor"]),
        ]
    ).transitionalItem("coregregation:unfinished_lv_electric_piston").loops(1);

    event.recipes.createSequencedAssembly(["gtceu:lv_robot_arm"], "gtceu:lv_electric_piston",
        [
            event.recipes.create.deploying("gtceu:lv_robot_arm", ["gtceu:lv_robot_arm", "gtceu:tin_single_cable"]),
            event.recipes.create.deploying("gtceu:lv_robot_arm", ["gtceu:lv_robot_arm", "gtceu:tin_single_cable"]),
            event.recipes.create.deploying("gtceu:lv_robot_arm", ["gtceu:lv_robot_arm", "gtceu:tin_single_cable"]),
            event.recipes.create.deploying("gtceu:lv_robot_arm", ["gtceu:lv_robot_arm", "gtceu:lv_electric_motor"]),
            event.recipes.create.deploying("gtceu:lv_robot_arm", ["gtceu:lv_robot_arm", "gtceu:lv_electric_motor"]),
            event.recipes.create.deploying("gtceu:lv_robot_arm", ["gtceu:lv_robot_arm", "gtceu:steel_rod"]),
            event.recipes.create.deploying("gtceu:lv_robot_arm", ["gtceu:lv_robot_arm", "gtceu:steel_rod"]),
            event.recipes.create.deploying("gtceu:lv_robot_arm", ["gtceu:lv_robot_arm", "#gtceu:circuits/lv"]),
        ]
    ).transitionalItem("coregregation:unfinished_lv_robot_arm").loops(1);
    
    
    
    
    
    
//createbc
event.recipes.createSequencedAssembly(['createbigcannons:filled_autocannon_cartridge'], `createbigcannons:empty_autocannon_cartridge`,
   [
     event.recipes.create.deploying('createbigcannons:filled_autocannon_cartridge', ['createbigcannons:filled_autocannon_cartridge', 'minecraft:gunpowder']),
     event.recipes.create.deploying('createbigcannons:filled_autocannon_cartridge', ['createbigcannons:filled_autocannon_cartridge', 'minecraft:gunpowder']),
     event.recipes.create.deploying(Item.of('createbigcannons:filled_autocannon_cartridge'), ['createbigcannons:filled_autocannon_cartridge', 'superbwarfare:primer']),
     event.recipes.create.pressing(Item.of('createbigcannons:filled_autocannon_cartridge'), ['createbigcannons:filled_autocannon_cartridge']),
   ]
  ).transitionalItem('createbigcannons:empty_autocannon_cartridge').loops(1);




});











  

