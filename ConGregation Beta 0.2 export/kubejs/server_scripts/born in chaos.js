ServerEvents.recipes(event => {
  event.shaped(
    Item.of('born_in_chaos_v1:bone_handle'),
    [
      'ABC',
      'DED',
      ' F '
    ], {
      C: '#forge:tools/screwdrivers',
      D: 'coregregation:dark_metal_screw',
      E: 'coregregation:dark_metal_plate',
      A: '#forge:tools/hammers',
      B: 'born_in_chaos_v1:dark_rod',
      F: 'minecraft:bone'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:transformative_flower'),
    [
      ' A ',
      'BCB',
      ' D '
    ], {
      B: 'coregregation:dark_metal_plate',
      A: '#forge:tools/hammers',
      D: '#forge:tools/files',
      C: 'born_in_chaos_v1:seedof_chaos'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:armor_plate_from_dark_metal'),
    [
      'ABA',
      'CBC',
      'ABA'
    ], {
      A: 'coregregation:dark_metal_screw',
      B: 'coregregation:double_dark_metal_plate',
      C: 'coregregation:dark_metal_plate'
    }
  )
  event.shaped(
    Item.of('2x born_in_chaos_v1:dark_upgrade'),
    [
      'ABA',
      'ACA',
      'AAA'
    ], {
      C: 'coregregation:double_dark_metal_plate',
      B: 'born_in_chaos_v1:dark_upgrade',
      A: 'born_in_chaos_v1:seedof_chaos'
    }
  )
  event.shapeless(
    Item.of('born_in_chaos_v1:dark_metal_ingot'),
    [
      'coregregation:dark_metal_ingot'
    ]
  )
  event.shapeless(
    Item.of('coregregation:dark_metal_ingot'),
    [
      'born_in_chaos_v1:dark_metal_ingot'
    ]
  )
  event.shaped(
    Item.of('born_in_chaos_v1:hound_trap'),
    [
      'ABA',
      'ABA',
      'CDC'
    ], {
      B: 'gtceu:iron_rod',
      C: 'gtceu:iron_plate',
      A: 'born_in_chaos_v1:fangofthe_hound_leader',
      D: 'minecraft:heavy_weighted_pressure_plate'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:creepy_cookies_with_milk'),
    [
      '   ',
      ' AB',
      '   '
    ], {
      B: 'minecraft:cookie',
      A: 'farmersdelight:milk_bottle'
    }
  ).replaceIngredient('farmersdelight:milk_bottle',
    'minecraft:glass_bottle')
  event.shaped(
    Item.of('born_in_chaos_v1:evilometer'),
    [
      'ABC',
      'DED',
      'CFA'
    ], {
      F: '#forge:tools/screwdrivers',
      A: 'coregregation:dark_metal_screw',
      D: 'coregregation:dark_metal_rod',
      C: 'coregregation:dark_metal_bolt',
      E: 'coregregation:dark_metal_plate',
      B: 'born_in_chaos_v1:seedof_chaos'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:darkwarblade'),
    [
      ' AB',
      'CBD',
      'EC '
    ], {
      C: 'coregregation:dark_metal_plate',
      A: '#forge:tools/hammers',
      B: 'coregregation:dark_metal_block',
      D: '#forge:tools/files',
      E: 'born_in_chaos_v1:bone_handle'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:nightmare_scythe'),
    [
      'AAB',
      'CDE',
      'FED'
    ], {
      F: '#forge:tools/screwdrivers',
      D: 'coregregation:dark_metal_screw',
      A: 'born_in_chaos_v1:nightmare_claw',
      B: 'coregregation:dark_metal_plate',
      C: '#forge:tools/hammers',
      E: 'born_in_chaos_v1:bone_handle'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:great_reaper_axe'),
    [
      'AAB',
      'ACD',
      'DCE'
    ], {
      E: '#forge:tools/screwdrivers',
      D: 'coregregation:dark_metal_screw',
      B: 'coregregation:dark_metal_ingot',
      A: 'coregregation:dark_metal_plate',
      C: 'born_in_chaos_v1:bone_handle'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:dark_ritual_dagger'),
    [
      ' A ',
      'BCD',
      'EFE'
    ], {
      A: 'born_in_chaos_v1:nightmare_claw',
      E: 'coregregation:dark_metal_bolt',
      B: '#forge:tools/hammers',
      D: '#forge:tools/files',
      F: 'born_in_chaos_v1:bone_handle',
      C: 'born_in_chaos_v1:seedof_chaos'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:intoxicating_dagger'),
    [
      'AAA',
      'BCD',
      'EFE'
    ], {
      E: 'coregregation:dark_metal_bolt',
      C: 'coregregation:dark_metal_plate',
      B: '#forge:tools/hammers',
      D: '#forge:tools/files',
      A: 'born_in_chaos_v1:intoxicating_decoction',
      F: 'born_in_chaos_v1:bone_handle'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:soul_cutlass'),
    [
      'ABC',
      'BC ',
      'DE '
    ], {
      B: 'born_in_chaos_v1:nightmare_claw',
      C: 'coregregation:dark_metal_plate',
      A: '#forge:tools/hammers',
      E: '#forge:tools/files',
      D: 'born_in_chaos_v1:bone_handle'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:skullbreaker_hammer'),
    [
      'ABA',
      'CDC',
      'EDF'
    ], {
      A: 'coregregation:double_dark_metal_plate',
      C: 'coregregation:dark_metal_bolt',
      E: '#forge:tools/hammers',
      B: 'coregregation:dark_metal_block',
      F: '#forge:tools/files',
      D: 'born_in_chaos_v1:bone_handle'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:sharpened_dark_metal_sword'),
    [
      ' A ',
      'BAC',
      'DED'
    ], {
      D: 'coregregation:dark_metal_bolt',
      A: 'coregregation:dark_metal_plate',
      B: '#forge:tools/hammers',
      C: '#forge:tools/files',
      E: 'born_in_chaos_v1:bone_handle'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:spiritual_sword'),
    [
      'ABC',
      'BC ',
      'DE '
    ], {
      C: 'coregregation:dark_metal_plate',
      A: '#forge:tools/hammers',
      E: '#forge:tools/files',
      D: 'born_in_chaos_v1:bone_handle',
      B: 'born_in_chaos_v1:seedof_chaos'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:shell_mace'),
    [
      'ABB',
      'CDB',
      'DCE'
    ], {
      E: '#forge:tools/screwdrivers',
      C: 'coregregation:dark_metal_screw',
      B: 'born_in_chaos_v1:spiny_shell',
      A: '#forge:tools/hammers',
      D: 'born_in_chaos_v1:bone_handle'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:spiny_shell_trap'),
    [
      '   ',
      'AAA',
      '   '
    ], {
      A: 'born_in_chaos_v1:spiny_shell'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:spiny_shell_armor_chestplate'),
    [
      'ABA',
      'AAA',
      'AAA'
    ], {
      A: 'born_in_chaos_v1:spiny_shell',
      B: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of('born_in_chaos_v1:spiny_shell_armor_helmet'),
    [
      'AAA',
      'ABA',
      '   '
    ], {
      A: 'born_in_chaos_v1:spiny_shell',
      B: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of(
      'born_in_chaos_v1:nightmare_mantleofthe_night_helmet'),
    [
      'AAA',
      'ABA',
      'CDC'
    ], {
      A: 'born_in_chaos_v1:monster_skin',
      C: 'coregregation:dark_metal_plate',
      D: '#forge:tools/hammers',
      B: 'born_in_chaos_v1:nightmare_stalker_skull'
    }
  )
  event.shaped(
    Item.of(
      'born_in_chaos_v1:nightmare_mantleofthe_night_chestplate'
      ),
    [
      'ABA',
      'CCC',
      'CCC'
    ], {
      C: 'born_in_chaos_v1:monster_skin',
      A: 'coregregation:double_dark_metal_plate',
      B: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of(
      'born_in_chaos_v1:nightmare_mantleofthe_night_leggings'),
    [
      'ABA',
      'ACA',
      'A A'
    ], {
      A: 'born_in_chaos_v1:monster_skin',
      B: 'coregregation:double_dark_metal_plate',
      C: '#forge:tools/hammers'
    }
  )
  event.shaped(
    Item.of(
      'born_in_chaos_v1:nightmare_mantleofthe_night_boots'),
    [
      '   ',
      'ABA',
      'C C'
    ], {
      C: 'born_in_chaos_v1:monster_skin',
      A: 'coregregation:dark_metal_plate',
      B: '#forge:tools/hammers'
    }
  )
});