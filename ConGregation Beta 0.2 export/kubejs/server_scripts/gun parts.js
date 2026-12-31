ServerEvents.recipes(event => {

//machined parts



    event.recipes.gtceu.firearm_parts_assembler("rifle_RECEVIER")
    .itemInputs(['16x gtceu:steel_bolt', '4x gtceu:steel_rod', '2x crusty_chunks:steel_component', 'crusty_chunks:firing_mechanism', '2x gtceu:long_steel_rod', '8x gtceu:small_steel_spring', '12x gtceu:steel_plate', '8x gtceu:steel_screw', 'crusty_chunks:weapon_bolt', '4x gtceu:steel_spring'])
    .itemOutputs('crusty_chunks:automatic_rifle_receiver')
    .duration(1200)
    .EUt(24);

    event.recipes.gtceu.firearm_parts_assembler("automatic_rifle_RECEVIER")
    .itemInputs(['crusty_chunks:automatic_rifle_receiver', '2x gtceu:steel_spring', '4x gtceu:steel_bolt', '4x gtceu:steel_screw', '4x gtceu:steel_plate', '4x gtceu:long_aluminium_rod', '2x gtceu:small_aluminium_spring', "2x crusty_chunks:steel_component", '8x gtceu:aluminium_plate', '2x gtceu:aluminium_spring', '4x gtceu:aluminium_ring', '8x gtceu:aluminium_screw'])
    .itemOutputs('crusty_chunks:advanced_automatic_rifle_receiver')
    .duration(1200)
    .EUt(96);

    event.recipes.gtceu.firearm_parts_assembler("bolt_action_RECEVIER")
    .itemInputs(['crusty_chunks:firing_mechanism', '8x gtceu:steel_spring', 'crusty_chunks:weapon_bolt', '2x gtceu:long_steel_rod', '8x gtceu:steel_screw', '6x gtceu:steel_ring', '8x gtceu:steel_plate', '4x gtceu:small_steel_spring', '6x gtceu:steel_bolt', "4x crusty_chunks:steel_component", '4x gtceu:steel_rod'])
    .itemOutputs('crusty_chunks:bolt_action_receiver')
    .duration(1200)
    .EUt(24);

    event.recipes.gtceu.firearm_parts_assembler("smg_RECEVIER")
    .itemInputs(['crusty_chunks:firing_mechanism', 'crusty_chunks:pistol_receiver', '2x crusty_chunks:steel_component', '6x gtceu:small_steel_spring', 'crusty_chunks:weapon_bolt', '4x gtceu:steel_rod', '2x gtceu:steel_spring', '12x gtceu:steel_bolt', '10x gtceu:steel_plate', '8x gtceu:steel_screw'])
    .itemOutputs('crusty_chunks:smg_receiver')
    .duration(1200)
    .EUt(24);

    event.recipes.gtceu.firearm_parts_assembler("advanced_pistol_RECEVIER")
    .itemInputs(['crusty_chunks:pistol_receiver', 'gtceu:steel_spring', '2x gtceu:steel_bolt', '2x gtceu:steel_screw', '2x gtceu:steel_plate', '2x gtceu:aluminium_rod', '2x gtceu:small_aluminium_spring', 'gtceu:aluminium_spring', '4x gtceu:aluminium_ring', '4x gtceu:aluminium_screw', '4x gtceu:aluminium_plate'])
    .itemOutputs('crusty_chunks:advanced_pistol_receiver')
    .duration(1200)
    .EUt(96);




    //handmade parts




    //random parts
    
      event.shaped(
    Item.of('crusty_chunks:small_unbored_barrel'),
    [
      ' A ',
      'BCB',
      '   '
    ], {
      A: '#forge:tools/hammers',
      C: 'gtceu:long_steel_rod',
      B: 'gtceu:steel_plate'
    }
  )
  event.shaped(
    Item.of('crusty_chunks:firing_pin'),
    [
      'ABC',
      'DBE',
      'FGH'
    ], {
      C: 'gtceu:steel_spring',
      F: '#forge:tools/screwdrivers',
      E: 'gtceu:double_steel_plate',
      D: '#forge:tools/hammers',
      A: 'gtceu:steel_rod',
      G: 'gtceu:steel_bolt',
      H: '#forge:tools/files',
      B: 'gtceu:steel_plate'
    }
  )
  event.shaped(
    Item.of('crusty_chunks:weapon_bolt'),
    [
      'ABC',
      'DEF',
      'GHI'
    ], {
      E: 'gtceu:steel_spring',
      D: 'gtceu:steel_ring',
      A: '#forge:tools/hammers',
      F: 'gtceu:steel_rod',
      G: 'gtceu:steel_bolt',
      C: '#forge:tools/files',
      B: 'gtceu:steel_screw',
      H: 'gtceu:long_steel_rod',
      I: 'gtceu:steel_plate'
    }
  )
  event.shaped(
    Item.of('crusty_chunks:steel_component'),
    [
      'ABC',
      'DEF',
      'CBG'
    ], {
      G: '#forge:tools/screwdrivers',
      A: 'gtceu:small_steel_gear',
      C: 'gtceu:steel_bolt',
      D: 'gtceu:steel_rod',
      E: 'gtceu:iron_spring',
      F: 'gtceu:steel_screw',
      B: 'gtceu:steel_plate'
    }
  )
  event.shaped(
    Item.of('crusty_chunks:firing_mechanism'),
    [
      'ABA',
      'CDE',
      'FGF'
    ], {
      D: '#forge:tools/screwdrivers',
      C: 'gtceu:steel_ring',
      B: 'crusty_chunks:firing_pin',
      G: 'gtceu:steel_bolt',
      A: 'gtceu:steel_screw',
      E: 'crusty_chunks:steel_component',
      F: 'gtceu:steel_plate'
    }
  )

    //reCEIVERS FOR FUCK SAKES FUCK ENGLISH E RECEPTOR DE PISTOL RECEPTOR DACA II ZICE ricieverrrrrr PLM SE ZICE RECIEVER RECIEVERRRRRRRRRRRRRRRRRRRR NU RECEIVER DRQ



  event.shaped(
    Item.of('crusty_chunks:pistol_receiver'),
    [
      'ABA',
      'CDE',
      '   '
    ], {
      E: '#forge:tools/screwdrivers',
      C: '#forge:tools/hammers',
      A: 'gtceu:steel_bolt',
      D: 'crusty_chunks:firing_mechanism',
      B: 'crusty_chunks:steel_component'
    }
  )
    event.shaped(
    Item.of('crusty_chunks:basic_receiver'),
    [
      'ABC',
      'DED',
      'FGF'
    ], {
      C: '#forge:tools/screwdrivers',
      D: 'gtceu:double_steel_plate',
      E: 'crusty_chunks:firing_mechanism',
      A: '#forge:tools/hammers',
      F: 'gtceu:steel_screw',
      G: 'crusty_chunks:steel_component',
      B: '#forge:tools/wrenches'
    }
  )
    event.shaped(
            Item.of('crusty_chunks:revolver_receiver'),
            [
                    'ABC',
                    'DED',
                    'FGF'
            ],
            {
                    A: '#forge:tools/hammers',
                    C: '#forge:tools/files',
                    E: 'crusty_chunks:firing_mechanism',
                    G: 'gtceu:steel_bolt',
                    D: 'gtceu:steel_screw',
                    B: 'crusty_chunks:steel_component',
                    F: 'gtceu:steel_plate'
            }
    )
    event.shaped(
            Item.of('crusty_chunks:medium_unbored_barrel'),
            [
                    'ABA',
                    'CBD',
                    '   '
            ],
            {
                    C: '#forge:tools/hammers',
                    D: '#forge:tools/files',
                    B: 'gtceu:long_steel_rod',
                    A: 'gtceu:steel_plate'
            }
    )
    event.shaped(
            Item.of('crusty_chunks:large_unbored_barrel'),
            [
                    'ABC',
                    'DBD',
                    'DBD'
            ],
            {
                    A: '#forge:tools/hammers',
                    C: '#forge:tools/files',
                    B: 'gtceu:long_steel_rod',
                    D: 'gtceu:steel_plate'
            }
    )
})