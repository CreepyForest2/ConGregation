ServerEvents.recipes(event => {

  event.shapeless(
    Item.of('gtceu:wood_frame'),
    [
      'framedblocks:framed_cube'
    ]
  )
  event.shapeless(
    Item.of('framedblocks:framed_cube'),
    [
      'gtceu:wood_frame'
    ]
  )
  event.shaped(
    Item.of(
      'framedblocks:framing_saw'),
    [
      'A B',
      'CDC',
      'EFE'
    ], {
      E: 'minecraft:stone_slab',
      D: 'gtceu:iron_buzz_saw_blade',
      A: '#forge:tools/files',
      F: 'gtceu:wood_frame',
      B: '#forge:tools/screwdrivers',
      C: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_fence_gate',
      2),
    [
      'ABA',
      'CDC',
      'CDC'
    ], {
      B: '#forge:tools/screwdrivers',
      D: 'framedblocks:framed_cube',
      C: '#forge:rods/wooden',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_door'),
    [
      'ABC',
      'ADE',
      'AAF'
    ], {
      C: '#forge:tools/screwdrivers',
      D: 'gtceu:iron_ring',
      F: '#forge:tools/saws',
      A: 'framedblocks:framed_cube',
      B: 'framedblocks:framed_trapdoor',
      E: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_iron_door'
      ),
    [
      'ABC',
      'ADE',
      'AAF'
    ], {
      F: '#forge:tools/screwdrivers',
      D: 'gtceu:steel_ring',
      A: 'gtceu:iron_plate',
      B: 'framedblocks:framed_cube',
      C: '#forge:tools/hammers',
      E: 'gtceu:steel_screw'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_trapdoor'
      ),
    [
      'ABC',
      'BDB',
      'CBA'
    ], {
      D: '#forge:tools/screwdrivers',
      A: 'gtceu:iron_bolt',
      B: 'framedblocks:framed_cube',
      C: '#forge:rods/wooden'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_trapdoor',
      2),
    [
      'ABC',
      'BDB',
      'CBA'
    ], {
      D: '#forge:tools/screwdrivers',
      B: 'framedblocks:framed_cube',
      A: 'gtceu:steel_bolt',
      C: '#forge:rods/wooden'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_iron_trapdoor'
      ),
    [
      'ABC',
      'BDB',
      'CBA'
    ], {
      A: 'gtceu:iron_bolt',
      B: 'gtceu:iron_plate',
      C: 'gtceu:iron_rod',
      D: 'framedblocks:framed_cube'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_iron_trapdoor',
      2),
    [
      'ABC',
      'BDB',
      'CBA'
    ], {
      B: 'gtceu:iron_plate',
      C: 'gtceu:iron_rod',
      D: 'framedblocks:framed_cube',
      A: 'gtceu:steel_bolt'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_pressure_plate',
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
      C: 'framedblocks:framed_slab'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_stone_pressure_plate',
      2),
    [
      'ABA',
      'CDC',
      'ABA'
    ], {
      C: 'minecraft:stone_slab',
      B: 'framedblocks:framed_cube',
      D: 'gtceu:iron_spring',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_gold_pressure_plate',
      2),
    [
      'ABA',
      'CDC',
      'ABA'
    ], {
      D: 'gtceu:steel_spring',
      B: 'framedblocks:framed_cube',
      C: 'gtceu:gold_plate',
      A: 'gtceu:steel_screw'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_iron_pressure_plate',
      2),
    [
      'ABA',
      'CDC',
      'ABA'
    ], {
      D: 'gtceu:steel_spring',
      C: 'gtceu:iron_plate',
      B: 'framedblocks:framed_cube',
      A: 'gtceu:steel_screw'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_ladder',
      2),
    [
      'ABA',
      'ACA',
      'ADA'
    ], {
      B: '#forge:tools/mallets',
      C: 'gtceu:wood_bolt',
      D: 'framedblocks:framed_cube',
      A: '#forge:rods/wooden'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_button',
      6),
    [
      '   ',
      'AB ',
      '   '
    ], {
      B: 'framedblocks:framed_pressure_plate',
      A: '#forge:tools/saws'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_stone_button',
      6),
    [
      '   ',
      'AB ',
      '   '
    ], {
      A: '#forge:tools/saws',
      B: 'framedblocks:framed_stone_pressure_plate'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_lever'
      ),
    [
      ' A ',
      ' B ',
      ' C '
    ], {
      C: 'framedblocks:framed_cube',
      B: '#forge:rods/wooden',
      A: 'minecraft:stone_button'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_sign'),
    [
      'AAA',
      'BCB',
      'DEF'
    ], {
      F: '#forge:tools/screwdrivers',
      D: '#forge:tools/saws',
      C: 'framedblocks:framed_cube',
      A: 'framedblocks:framed_slab',
      E: '#forge:rods/wooden',
      B: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_sign',
      2),
    [
      'AAA',
      'BCB',
      'DEF'
    ], {
      F: '#forge:tools/screwdrivers',
      D: '#forge:tools/saws',
      C: 'framedblocks:framed_cube',
      A: 'framedblocks:framed_slab',
      E: '#forge:rods/wooden',
      B: 'gtceu:steel_screw'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_hanging_sign'
      ),
    [
      'AAA',
      'B B',
      'CDC'
    ], {
      C: 'gtceu:iron_ring',
      B: 'minecraft:chain',
      D: 'framedblocks:framed_sign',
      A: 'framedblocks:framed_slab'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_hanging_sign',
      2),
    [
      'AAA',
      'B B',
      'CDC'
    ], {
      C: 'gtceu:steel_ring',
      B: 'minecraft:chain',
      D: 'framedblocks:framed_sign',
      A: 'framedblocks:framed_slab'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_chest'
      ),
    [
      'ABA',
      'BCB',
      'DBE'
    ], {
      E: '#forge:tools/screwdrivers',
      C: 'gtceu:iron_plate',
      B: 'framedblocks:framed_cube',
      D: '#forge:tools/hammers',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_secret_storage'
      ),
    [
      'ABA',
      'CDE',
      'ABA'
    ], {
      D: 'framedblocks:framed_chest',
      E: '#forge:tools/saws',
      C: '#forge:tools/mallets',
      B: 'framedblocks:framed_cube',
      A: 'gtceu:steel_screw'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_bars',
      8),
    [
      'AB ',
      'CCC',
      'CCC'
    ], {
      A: '#forge:tools/hammers',
      B: 'framedblocks:framed_cube',
      C: '#forge:rods/wooden'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_redstone_block'
      ),
    [
      ' A ',
      ' B ',
      '   '
    ], {
      B: 'minecraft:redstone_block',
      A: 'framedblocks:framed_cube'
    }
  )
  event.shapeless(
    Item.of(
      'framedblocks:framed_gate'),
    [
      'framedblocks:framed_fence_gate'
    ]
  )
  event.shapeless(
    Item.of(
      'framedblocks:framed_fence_gate'
      ),
    [
      'framedblocks:framed_gate'
    ]
  )
  event.shapeless(
    Item.of(
      'framedblocks:framed_fancy_rail',
      8),
    [
      'gtceu:iron_screw',
      '#forge:tools/hammers',
      'gtceu:iron_screw',
      'gtceu:iron_rod',
      '#forge:rods/wooden',
      'gtceu:iron_rod',
      'gtceu:iron_rod',
      'framedblocks:framed_cube',
      'gtceu:iron_rod'
    ]
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_fancy_powered_rail',
      6),
    [
      'ABA',
      'CDC',
      'EFE'
    ], {
      B: 'gtceu:red_alloy_plate',
      F: '#forge:tools/screwdrivers',
      C: 'gtceu:iron_rod',
      D: 'framedblocks:framed_cube',
      A: 'gtceu:steel_screw',
      E: 'gtceu:gold_rod'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_fancy_detector_rail',
      6),
    [
      'ABA',
      'CDC',
      'CEC'
    ], {
      C: 'gtceu:iron_rod',
      E: 'framedblocks:framed_cube',
      D: '#forge:rods/wooden',
      A: 'gtceu:iron_screw',
      B: 'minecraft:heavy_weighted_pressure_plate'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_fancy_activator_rail',
      6),
    [
      'ABA',
      'CDC',
      'CEC'
    ], {
      B: 'minecraft:redstone_torch',
      C: 'gtceu:iron_rod',
      E: 'framedblocks:framed_cube',
      D: '#forge:rods/wooden',
      A: 'gtceu:iron_screw'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_fence'
      ),
    [
      'ABA',
      'ABA',
      'ABA'
    ], {
      A: 'framedblocks:framed_cube',
      B: '#forge:rods/wooden'
    }
  )
  event.shaped(
    Item.of(
      'framedblocks:framed_fence_gate'
      ),
    [
      'A A',
      'BCB',
      'BCB'
    ], {
      A: 'minecraft:flint',
      C: 'framedblocks:framed_cube',
      B: '#forge:rods/wooden'
    }
  )
});