ServerEvents.recipes(event => {
  event.shaped('gtceu:wheat_dust', [
    ' W ',
    ' M ',
    '   '
  ], {
    W: '#forge:grain',
    M: '#forge:tools/mortars'
  });

  event.shapeless(Item.of('coregregation:fresh_water'), [
    'thirst:terracotta_water_bowl'
  ]).replaceIngredient('thirst:terracotta_water_bowl', 'thirst:terracotta_bowl');

  event.shapeless(Item.of('2x coregregation:fresh_water'), [
    Item.of('ceramicbucket:ceramic_bucket', '{Fluid:{Amount:1000,FluidName:"minecraft:water"}}').weakNBT()
  ]);

  event.shapeless(Item.of('4x coregregation:fresh_water'), [
    'minecraft:water_bucket'
  ]);

  event.shaped('create:dough', [
    'FS ',
    'WM ',
    '   '
  ], {
    S: 'gtceu:tiny_salt_dust',
    F: 'gtceu:wheat_dust',
    W: 'thirst:terracotta_water_bowl',
    M: "#forge:tools/mortars"
  }).replaceIngredient("thirst:terracotta_water_bowl", "thirst:terracotta_bowl");
  event.shaped('create:dough', [
    'FS ',
    'fMf',
    '   '
  ], {
    f: "coregregation:fresh_water",
    M: '#forge:tools/mortars',
    S: 'gtceu:tiny_salt_dust',
    F: 'gtceu:wheat_dust'
  });
    event.shaped(
      Item.of(
        'farmersdelight:melon_juice'),
      [
        'AAA',
        'ABC',
        'D  '
      ], {
        B: 'minecraft:sugar',
        C: Item.of('minecraft:potion', '{Potion:"minecraft:water"}'),
        A: 'minecraft:melon_slice',
        D: '#forge:tools/soft_mallets'
      }
    ).replaceIngredient('minecraft:potion', 'minecraft:glass_bottle');
  event.shaped(Item.of('farmersdelight:mixed_salad'), [
    'ABC',
    'DEF',
    '   '
  ], {
    B: 'farmersdelight:tomato',
    E: 'minecraft:bowl',
    C: 'minecraft:beetroot',
    D: 'minecraft:carrot',
    F: '#forge:tools/knives',
    A: 'farmersdelight:cabbage'
  }).damageIngredient('#forge:tools/knives', '1');

  event.shaped(Item.of('farmersdelight:fruit_salad'), [
    'ABB',
    'CCD',
    'EFG'
  ], {
    C: 'minecraft:sweet_berries',
    A: 'minecraft:apple',
    F: 'minecraft:bowl',
    E: 'farmersdelight:pumpkin_slice',
    G: '#forge:tools/knives',
    D: 'minecraft:glow_berries',
    B: 'minecraft:melon_slice'
  }).damageIngredient('#forge:tools/knives', '1');

  event.shaped(Item.of('farmersdelight:nether_salad'), [
    'AAB',
    'BCD',
    '   '
  ], {
    A: 'minecraft:crimson_fungus',
    B: 'minecraft:warped_fungus',
    C: 'minecraft:bowl',
    D: '#forge:tools/knives'
  }).damageIngredient('#forge:tools/knives', '1');

  event.shaped(Item.of('farmersdelight:stuffed_potato'), [
    'ABC',
    'D  ',
    '   '
  ], {
    B: 'farmersdelight:beef_patty',
    C: 'tconstruct:cheese_ingot',
    D: '#forge:tools/knives',
    A: 'minecraft:baked_potato'
  }).damageIngredient('#forge:tools/knives', '1');

  event.shaped('farmersdelight:wheat_dough', [
    'FS ',
    'WMP',
    '   '
  ], {
    M: '#forge:tools/mortars',
    S: 'gtceu:tiny_salt_dust',
    F: 'gtceu:wheat_dust',
    P: 'gtceu:tiny_sugar_dust',
    W: 'thirst:terracotta_water_bowl'
  }).replaceIngredient("thirst:terracotta_water_bowl", "thirst:terracotta_bowl");

  event.shaped('farmersdelight:wheat_dough', [
    'FSP',
    'fMf',
    '   '
  ], {
    f: "coregregation:fresh_water",
    M: '#forge:tools/mortars',
    S: 'gtceu:tiny_salt_dust',
    F: 'gtceu:wheat_dust',
    P: 'gtceu:tiny_sugar_dust'
  });

  event.shaped('2x coregregation:cut_bread', [
    'KB ',
    '   ',
    '   '
  ], {
    K: '#forge:tools/knives',
    B: 'minecraft:bread'
  });

  event.shaped('farmersdelight:wheat_dough', [
    'DS ',
    '   ',
    '   '
  ], {
    D: 'create:dough',
    S: 'gtceu:tiny_sugar_dust'
  });

  // Sandwich recipes
  event.shaped('farmersdelight:egg_sandwich', [
    'B  ',
    'EE ',
    'B  '
  ], {
    E: 'farmersdelight:fried_egg',
    B: 'coregregation:cut_bread'
  });

  event.shaped('farmersdelight:chicken_sandwich', [
    ' B ',
    'LGG',
    'LBC'
  ], {
    L: 'farmersdelight:cabbage_leaf',
    B: 'coregregation:cut_bread',
    G: 'farmersdelight:cooked_chicken_cuts',
    C: 'minecraft:carrot'
  });

  event.shaped(Item.of('coregregation:unfinished_cake'), [
    '   ',
    ' A ',
    ' B '
  ], {
    B: 'createaddition:cake_base_baked',
    A: 'coregregation:cake_frosting_bucket'
  }).replaceIngredient('coregregation:cake_frosting_bucket', 'minecraft:bucket');

  event.shaped('farmersdelight:bacon_sandwich', [
    ' B ',
    'LML',
    'TB '
  ], {
    L: 'farmersdelight:cabbage_leaf',
    B: 'coregregation:toast',
    M: 'farmersdelight:cooked_bacon',
    T: 'farmersdelight:tomato'
  });

  event.shaped('farmersdelight:hamburger', [
    ' B ',
    'LPO',
    'TBL'
  ], {
    L: 'farmersdelight:cabbage_leaf',
    B: 'coregregation:bun',
    P: 'farmersdelight:beef_patty',
    T: 'farmersdelight:tomato',
    O: 'farmersdelight:onion'
  });

  event.shaped('farmersdelight:mutton_wrap', [
    'LL ',
    'TM ',
    'O  '
  ], {
    L: 'farmersdelight:cabbage_leaf',
    T: 'culturaldelights:tortilla',
    M: 'minecraft:cooked_mutton',
    O: 'farmersdelight:onion'
  });

  event.shaped('farmersdelight:pie_crust', [
    '   ',
    'DMD',
    ' D '
  ], {
    M: '#forge:tools/mallets',
    D: 'farmersdelight:wheat_dough'
  });

  event.smelting('gtceu:tiny_salt_dust', 'coregregation:fresh_water').id('coregregation:moisting_salt_from_water_manual_only');

  event.shaped(Item.of('delightfulburgers:bacon_burger'), [
    ' A ',
    'BCD',
    'EAB'
  ], {
    E: 'farmersdelight:onion',
    C: 'farmersdelight:cooked_bacon',
    A: 'coregregation:bun',
    B: 'farmersdelight:cabbage_leaf',
    D: 'farmersdelight:tomato'
  });

  event.shaped(Item.of('delightfulburgers:chicken_burger'), [
    ' A ',
    'BCD',
    'EAB'
  ], {
    E: 'farmersdelight:onion',
    A: 'coregregation:bun',
    B: 'farmersdelight:cabbage_leaf',
    D: 'farmersdelight:tomato',
    C: 'farmersdelight:cooked_chicken_cuts'
  });

  event.shaped(Item.of('delightfulburgers:basic_burger'), [
    ' A ',
    ' B ',
    ' A '
  ], {
    B: 'farmersdelight:beef_patty',
    A: 'coregregation:bun'
  });

  event.shapeless(Item.of('farm_and_charm:carrot_bag'), ['farmersdelight:carrot_crate']);
  event.shapeless(Item.of('farmersdelight:carrot_crate'), ['farm_and_charm:carrot_bag']);

  event.shapeless(Item.of('farm_and_charm:potato_bag'), ['farmersdelight:potato_crate']);
  event.shapeless(Item.of('farmersdelight:potato_crate'), ['farm_and_charm:potato_bag']);

  event.shapeless(Item.of('farm_and_charm:beetroot_bag'), ['farmersdelight:beetroot_crate']);
  event.shapeless(Item.of('farmersdelight:beetroot_crate'), ['farm_and_charm:beetroot_bag']);

  event.shapeless(Item.of('farm_and_charm:onion_bag'), ['farmersdelight:onion_crate']);
  event.shapeless(Item.of('farmersdelight:onion_crate'), ['farm_and_charm:onion_bag']);

  event.shapeless(Item.of('farm_and_charm:lettuce_bag'), ['farmersdelight:cabbage_crate']);
  event.shapeless(Item.of('farmersdelight:cabbage_crate'), ['farm_and_charm:lettuce_bag']);

  event.shapeless(Item.of('farm_and_charm:tomato_bag'), ['farmersdelight:tomato_crate']);
  event.shapeless(Item.of('farmersdelight:tomato_crate'), ['farm_and_charm:tomato_bag']);

  event.shaped(Item.of('farm_and_charm:butter', 2), [
    '   ',
    ' A ',
    ' B '
  ], {
    B: 'coregregation:sour_cream_bowl',
    A: 'gtceu:flint_mortar'
  }).replaceIngredient('coregregation:sour_cream_bowl', 'minecraft:bowl');

  event.shaped(Item.of('farm_and_charm:farmer_salad'), [
    'ABC',
    'DE ',
    '   '
  ], {
    D: 'farmersdelight:onion',
    B: 'farmersdelight:tomato',
    C: 'farm_and_charm:strawberry',
    E: '#forge:tools/knives',
    A: 'farmersdelight:cabbage'
  });

  event.shaped(Item.of('farm_and_charm:oatmeal_with_strawberries'), [
    ' A ',
    'BCD',
    ' E '
  ], {
    B: 'coregregation:sour_cream_bowl',
    D: 'farm_and_charm:oat',
    E: 'gtceu:small_sugar_dust',
    A: 'farm_and_charm:strawberry',
    C: 'gtceu:flint_mortar'
  }).replaceIngredient('coregregation:sour_cream_bowl', 'minecraft:bowl');

  event.shaped(Item.of('coregregation:corn_flour'), [
    '   ',
    ' A ',
    ' B '
  ], {
    A: 'culturaldelights:corn_cob',
    B: 'gtceu:flint_mortar'
  });

  event.shaped(Item.of('farm_and_charm:dog_food'), [
    ' A ',
    'ABA',
    ' A '
  ], {
    A: 'farmersdelight:beef_patty',
    B: 'gtceu:bronze_mortar'
  });

  event.shaped(Item.of('farm_and_charm:chicken_coop'), [
    'AAA',
    'BCB',
    'BDB'
  ], {
    C: '#forge:tools/screwdrivers',
    A: 'gtceu:iron_plate',
    B: 'gtceu:wood_plate',
    D: 'gtceu:iron_screw'
  });

  event.shaped(Item.of('culturaldelights:corn_dough'), [
    'AB ',
    'CD ',
    '   '
  ], {
    D: '#forge:tools/mortars',
    A: 'coregregation:corn_flour',
    B: 'gtceu:tiny_salt_dust',
    C: 'thirst:terracotta_water_bowl'
  }).replaceIngredient("thirst:terracotta_water_bowl", "thirst:terracotta_bowl");
  event.shaped(Item.of('culturaldelights:corn_dough'), [
    'AB ',
    'fDf',
    '   '
  ], {
    D: '#forge:tools/mortars',
    A: 'coregregation:corn_flour',
    B: 'gtceu:tiny_salt_dust',
    f: "coregregation:fresh_water"
  });


  event.shaped(Item.of('culturaldelights:hearty_salad'), [
    'ABB',
    'CDD',
    'EF '
  ], {
    A: 'farmersdelight:tomato',
    F: 'minecraft:bowl',
    E: '#forge:tools/knives',
    D: 'culturaldelights:corn_kernels',
    B: 'culturaldelights:cut_avocado',
    C: 'culturaldelights:cut_cucumber'
  });

  event.shaped(Item.of('culturaldelights:beef_burrito'), [
    'ABB',
    'CCD',
    '   '
  ], {
    B: 'farmersdelight:beef_patty',
    D: 'farmersdelight:cooked_rice',
    A: 'culturaldelights:tortilla',
    C: 'culturaldelights:cut_avocado'
  }).replaceIngredient('farmersdelight:cooked_rice', 'minecraft:bowl');

  event.shaped(Item.of('culturaldelights:mutton_sandwich'), [
    ' A ',
    'BCD',
    ' A '
  ], {
    C: 'minecraft:cooked_mutton',
    B: 'minecraft:beetroot',
    A: 'coregregation:toast',
    D: 'farmersdelight:fried_egg'
  });

  event.shaped(Item.of('culturaldelights:poached_eggplants'), [
    'AAA',
    'BBB',
    'CD '
  ], {
    C: 'minecraft:bowl',
    D: '#forge:tools/knives',
    A: 'culturaldelights:smoked_cut_eggplant',
    B: 'farmersdelight:fried_egg'
  });

  event.shaped(Item.of('culturaldelights:eggplant_burger'), [
    ' A ',
    'BCD',
    'EAB'
  ], {
    D: 'farmersdelight:onion',
    A: 'coregregation:bun',
    B: 'farmersdelight:cabbage_leaf',
    E: 'farmersdelight:tomato',
    C: 'culturaldelights:smoked_cut_eggplant'
  });

  event.shaped(Item.of('culturaldelights:avocado_toast'), [
    ' A ',
    ' B ',
    ' C '
  ], {
    C: '#forge:tools/knives',
    B: 'coregregation:toast',
    A: 'culturaldelights:cut_avocado'
  });

  event.shaped(Item.of('culturaldelights:creamed_corn'), [
    ' A ',
    'BCB',
    '   '
  ], {
    C: 'coregregation:sour_cream_bowl',
    A: 'farmersdelight:cabbage_leaf',
    B: 'culturaldelights:corn_kernels'
  }).replaceIngredient('coregregation:sour_cream_bowl', 'minecraft:bowl');

  event.shaped(Item.of('culturaldelights:chicken_taco'), [
    'ABC',
    'DED',
    'CFA'
  ], {
    B: 'farmersdelight:onion',
    E: 'culturaldelights:tortilla',
    C: 'culturaldelights:corn_kernels',
    D: 'farmersdelight:cooked_chicken_cuts',
    A: 'culturaldelights:cut_cucumber',
    F: 'farmersdelight:tomato_sauce'
  });

  event.shaped(Item.of('culturaldelights:pork_wrap'), [
    'AA ',
    'BC ',
    'DE '
  ], {
    C: 'minecraft:cooked_porkchop',
    A: 'farmersdelight:cabbage_leaf',
    D: 'minecraft:apple',
    E: '#forge:tools/knives',
    B: 'culturaldelights:tortilla'
  });

  event.shaped(Item.of('culturaldelights:fish_taco'), [
    'ABA',
    'BCB',
    'ADA'
  ], {
    B: 'farmersdelight:cooked_cod_slice',
    A: 'farmersdelight:cabbage_leaf',
    D: 'farmersdelight:tomato',
    C: 'culturaldelights:tortilla'
  });

  event.shaped(Item.of('culturaldelights:midori_roll'), [
    ' A ',
    'BCB',
    'DDD'
  ], {
    A: 'culturaldelights:cucumber',
    B: 'farmersdelight:cooked_rice',
    D: 'minecraft:dried_kelp',
    C: 'culturaldelights:cut_avocado'
  });

  event.shaped(Item.of('culturaldelights:pufferfish_roll', 4), [
    'ABC',
    'D  ',
    '   '
  ], {
    B: 'farmersdelight:cooked_rice',
    C: 'minecraft:pufferfish',
    A: 'minecraft:dried_kelp',
    D: '#forge:tools/knives'
  });

  event.shaped(Item.of('culturaldelights:tropical_roll', 4), [
    'ABC',
    'D  ',
    '   '
  ], {
    B: 'farmersdelight:cooked_rice',
    A: 'minecraft:dried_kelp',
    D: '#forge:tools/knives',
    C: 'minecraft:tropical_fish'
  });

  event.shapeless(Item.of('minecraft:jungle_log'), ['culturaldelights:avocado_log']);
  event.shapeless(Item.of('culturaldelights:avocado_log'), ['minecraft:jungle_log']);

  event.shapeless(Item.of('minecraft:jungle_wood'), ['culturaldelights:avocado_wood']);
  event.shapeless(Item.of('culturaldelights:avocado_wood'), ['minecraft:jungle_wood']);

  event.shaped(Item.of('delightfulsandwich:ham_sandwich'), [
    ' A ',
    ' BC',
    ' A '
  ], {
    C: '#forge:tools/knives',
    A: 'coregregation:toast',
    B: 'farmersdelight:smoked_ham'
  });

  event.shaped(Item.of('delightfulsandwich:bacon_and_egg_sandwich'), [
    ' A ',
    'BCB',
    ' A '
  ], {
    C: 'farmersdelight:cooked_bacon',
    A: 'coregregation:toast',
    B: 'farmersdelight:fried_egg'
  });

  event.shaped(Item.of('delightfulsandwich:cooked_salmon_sandwich'), [
    ' A ',
    'BBB',
    ' A '
  ], {
    B: 'farmersdelight:cooked_salmon_slice',
    A: 'coregregation:toast'
  });

  event.shaped(Item.of('delightfulsandwich:tomato_and_lettuce_sandwich'), [
    ' A ',
    'BCC',
    'DA '
  ], {
    B: 'farmersdelight:tomato',
    C: 'farmersdelight:cabbage_leaf',
    D: '#forge:tools/knives',
    A: 'coregregation:toast'
  });

  event.shaped(Item.of('delightfulsandwich:cooked_cod_sandwich'), [
    ' A ',
    'BBB',
    ' A '
  ], {
    B: 'farmersdelight:cooked_cod_slice',
    A: 'coregregation:toast'
  });

  event.shaped(Item.of('delightfulsandwich:mutton_sandwich'), [
    ' A ',
    ' B ',
    ' A '
  ], {
    B: 'minecraft:cooked_mutton',
    A: 'coregregation:toast'
  });

  event.shaped(Item.of('vinery:grapevine_pot'), [
    'A A',
    'BCB',
    'ADA'
  ], {
    A: 'gtceu:wood_plate',
    B: 'gtceu:long_iron_rod',
    C: '#forge:tools/hammers',
    D: 'minecraft:oak_slab'
  });

  event.shapeless(Item.of('farm_and_charm:farmers_breakfast'), [
    'farmersdelight:bacon_and_eggs',
    'farm_and_charm:barley_patties_with_potatoes',
    'coregregation:toast'
  ]).replaceIngredient('farmersdelight:bacon_and_eggs', 'minecraft:bowl').replaceIngredient('farm_and_charm:barley_patties_with_potatoes', 'minecraft:bowl');

  event.recipes.farmersdelight.cutting(
    'minecraft:bread',
    '#forge:tools/knives',
    ['4x coregregation:slice_of_bread']
  );

  event.recipes.farmersdelight.cutting(
    'culturaldelights:smoked_eggplant',
    '#forge:tools/knives',
    ['2x culturaldelights:smoked_cut_eggplant']
  );

  event.campfireCooking('coregregation:toast', 'coregregation:slice_of_bread', 0, 300);
});
