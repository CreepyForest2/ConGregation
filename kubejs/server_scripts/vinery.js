 ServerEvents.recipes(event => {
    event.shaped(
            Item.of('vinery:fermentation_barrel'),
            [
                    'ABA',
                    'CDC',
                    'EBE'
            ],
            {
                    E: 'minecraft:oak_fence',
                    B: 'gtceu:wood_plate',
                    D: '#chipped:barrel',
                    C: 'gtceu:long_iron_rod',
                    A: 'gtceu:iron_screw'
            }
    )
    event.shaped(
            Item.of('vinery:wine_bottle'),
            [
                    ' A ',
                    ' B ',
                    ' B '
            ],
            {
                    A: '#forge:tools/files',
                    B: 'minecraft:glass_bottle'
            }
    )
    event.shaped(
            Item.of('vinery:grapevine_stem', 4),
            [
                    'ABA',
                    'CDE',
                    'ABA'
            ],
            {
                    C: '#forge:tools/screwdrivers',
                    A: 'gtceu:wood_screw',
                    D: 'minecraft:oak_log',
                    E: '#forge:tools/mallets',
                    B: 'gtceu:wood_plate'
            }
    )
    event.shaped(
            Item.of('vinery:straw_hat'),
            [
                    'AAA',
                    'ABA',
                    '   '
            ],
            {
                    A: 'minecraft:wheat',
                    B: 'minecraft:red_wool'
            }
    )
    event.shaped(
            Item.of('vinery:winemaker_apron'),
            [
                    'ABA',
                    'CCC',
                    'DCD'
            ],
            {
                    D: 'minecraft:leather',
                    B: '#forge:tools/knives',
                    A: 'minecraft:string',
                    C: 'minecraft:red_wool'
            }
    )
    event.shaped(
            Item.of('vinery:winemaker_leggings'),
            [
                    'ABA',
                    'CDC',
                    'E E'
            ],
            {
                    A: 'minecraft:leather',
                    D: '#forge:tools/knives',
                    B: 'gtceu:gold_plate',
                    C: 'minecraft:blue_wool',
                    E: 'minecraft:white_wool'
            }
    )
    event.shaped(
            Item.of('vinery:winemaker_boots'),
            [
                    '   ',
                    'ABA',
                    'CDC'
            ],
            {
                    A: 'minecraft:rabbit_hide',
                    C: 'minecraft:leather',
                    D: '#forge:tools/knives',
                    B: 'minecraft:string'
            }
    )

    event.shaped(
            Item.of('vinery:dark_cherry_chair'),
            [
                    'ABC',
                    'DBE',
                    'FFC'
            ],
            {
                    A: '#forge:tools/saws',
                    E: '#forge:tools/mallets',
                    C: 'gtceu:wood_bolt',
                    D: 'gtceu:wood_plate',
                    F: 'vinery:dark_cherry_fence',
                    B: 'vinery:dark_cherry_log'
            }
    )
    event.shaped(
            Item.of('vinery:dark_cherry_table', 2),
            [
                    'ABA',
                    'CDC',
                    '   '
            ],
            {
                    D: '#forge:tools/saws',
                    A: 'gtceu:wood_plate',
                    C: 'vinery:dark_cherry_fence',
                    B: 'vinery:dark_cherry_log'
            }
    )
    event.shaped(
            Item.of('vinery:dark_cherry_boat'),
            [
                    'A A',
                    'BCB',
                    'DDD'
            ],
            {
                    C: '#forge:tools/saws',
                    A: 'gtceu:long_wood_rod',
                    D: 'vinery:dark_cherry_slab',
                    B: 'vinery:dark_cherry_planks'
            }
    )
    event.shaped(
            Item.of('gtceu:rubber_boat'),
            [
                    'A A',
                    'BCB',
                    'DDD'
            ],
            {
                    C: '#forge:tools/saws',
                    A: 'gtceu:long_wood_rod',
                    D: 'gtceu:rubber_slab',
                    B: 'gtceu:rubber_planks'
            }
    )
    event.shaped(
            Item.of('gtceu:treated_wood_boat'),
            [
                    'A A',
                    'BCB',
                    'DDD'
            ],
            {
                    C: '#forge:tools/saws',
                    A: 'gtceu:long_wood_rod',
                    B: 'gtceu:treated_wood_planks',
                    D: 'gtceu:treated_wood_slab'
            }
    )
    event.shaped(
            Item.of('vinery:dark_cherry_barrel'),
            [
                    'ABA',
                    'CSC',
                    'ABA'
            ],
            {
                    C: 'minecraft:flint',
                    A: 'vinery:dark_cherry_log',
                    B: 'vinery:dark_cherry_planks',
                    S: "#forge:tools/saws"
            }
    )
    event.shaped(
            Item.of('vinery:dark_cherry_trapdoor', 2),
            [
                    'ABC',
                    'BDB',
                    'CBA'
            ],
            {
                    D: '#forge:tools/screwdrivers',
                    A: 'gtceu:steel_bolt',
                    C: '#forge:rods/wooden',
                    B: 'vinery:dark_cherry_planks'
            }
    )
    event.shaped(
            Item.of('vinery:window_block'),
            [
                    'A  ',
                    '   ',
                    ' B '
            ],
            {
                    A: 'minecraft:glass',
                    B: 'rechiseled:chisel'
            }
    ).keepIngredient('rechiseled:chisel')
    event.shaped(
            Item.of('minecraft:glass'),
            [
                    'A  ',
                    '   ',
                    ' B '
            ],
            {
                    B: 'rechiseled:chisel',
                    A: 'vinery:window_block'
            }
    ).keepIngredient('rechiseled:chisel')
    event.shaped(
            Item.of('vinery:window', 2),
            [
                    '   ',
                    'AB ',
                    '   '
            ],
            {
                    A: '#forge:tools/saws',
                    B: 'vinery:window_block'
            }
    )
    event.shaped(
            Item.of('vinery:window'),
            [
                    'A  ',
                    '   ',
                    ' B '
            ],
            {
                    A: 'minecraft:glass_pane',
                    B: 'rechiseled:chisel'
            }
    ).keepIngredient('rechiseled:chisel')
    event.shaped(
            Item.of('minecraft:glass_pane'),
            [
                    'A  ',
                    '   ',
                    ' B '
            ],
            {
                    A: 'vinery:window',
                    B: 'rechiseled:chisel'
            }
    ).keepIngredient('rechiseled:chisel')
    event.shaped(
            Item.of('vinery:flower_box', 2),
            [
                    'ABA',
                    'CCC',
                    '   '
            ],
            {
                    A: 'gtceu:wood_screw',
                    C: 'gtceu:wood_plate',
                    B: 'minecraft:dirt'
            }
    )
    event.shaped(
            Item.of('vinery:flower_pot_big'),
            [
                    'ABA',
                    'AAA',
                    '   '
            ],
            {
                    B: '#forge:tools/files',
                    A: 'minecraft:brick'
            }
    )
    event.shaped(
            Item.of('vinery:wine_box'),
            [
                    'ABC',
                    'BDE',
                    'FBG'
            ],
            {
                    E: '#forge:tools/screwdrivers',
                    F: 'gtceu:iron_ring',
                    G: '#forge:tools/saws',
                    C: '#forge:tools/mallets',
                    B: 'gtceu:wood_plate',
                    D: 'minecraft:glass_pane',
                    A: 'gtceu:iron_screw'
            }
    )
    event.shaped(
            Item.of('vinery:dark_cherry_shelf', 2),
            [
                    '   ',
                    'AAA',
                    'BCB'
            ],
            {
                    B: 'gtceu:iron_plate',
                    C: '#forge:tools/hammers',
                    A: 'vinery:dark_cherry_slab'
            }
    )
    event.shaped(
            Item.of('vinery:basket'),
            [
                    ' A ',
                    'A A',
                    'BAB'
            ],
            {
                    A: 'farmersdelight:straw',
                    B: 'farmersdelight:canvas'
            }
    )
 });