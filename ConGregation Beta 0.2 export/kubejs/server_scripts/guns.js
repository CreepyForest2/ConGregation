ServerEvents.recipes(event => {
  //steam age
  event.custom({
    type: 'tacz:gun_smith_table_crafting',
    materials: [
      { item: { item: 'crusty_chunks:pistol_receiver' } },
      { item: { item: 'gtceu:steel_plate' }, count: 8 },
      { item: { item: 'gtceu:steel_spring' } },
      { item: { item: 'crusty_chunks:small_unbored_barrel' } },
      { item: { item: 'gtceu:steel_screw' }, count: 4 },
      { item: { item: 'gtceu:steel_bolt' }, count: 4 },
      { item: { item: 'gtceu:treated_wood_plate' }, count: 12 }
    ],
    result: { type: 'gun', id: 'tacz:m1911' }
  });
  event.custom({
    type: 'tacz:gun_smith_table_crafting',
    materials: [
      { item: { item: 'crusty_chunks:pistol_receiver' } },
      { item: { item: 'gtceu:steel_plate' }, count: 16 },
      { item: { item: 'gtceu:steel_spring' } },
      { item: { item: 'crusty_chunks:small_unbored_barrel' } },
      { item: { item: 'gtceu:steel_screw' }, count: 4 },
      { item: { item: 'gtceu:steel_bolt' }, count: 4 },
    ],
    result: { type: 'gun', id: 'suffuse:webley1913' }
  });
  event.custom({
    type: 'tacz:gun_smith_table_crafting',
    materials: [
      { item: { item: 'crusty_chunks:pistol_receiver' } },
      { item: { item: 'gtceu:steel_plate' }, count: 10 },
      { item: { item: 'gtceu:steel_spring' } },
      { item: { item: 'crusty_chunks:small_unbored_barrel' } },
      { item: { item: 'gtceu:steel_screw' }, count: 4 },
      { item: { item: 'gtceu:steel_bolt' }, count: 4 }
    ],
    result: { type: 'gun', id: 'suffuse:tt33' }
  });
  event.custom({
    type: 'tacz:gun_smith_table_crafting',
    materials: [
      { item: { item: 'crusty_chunks:revolver_receiver' } },
      { item: { item: 'gtceu:steel_plate' }, count: 8 },
      { item: { item: 'gtceu:steel_spring' } },
      { item: { item: 'crusty_chunks:small_unbored_barrel' } },
      { item: { item: 'gtceu:steel_screw' }, count: 4 },
      { item: { item: 'gtceu:steel_bolt' }, count: 4 }
    ],
    result: { type: 'gun', id: 'tacz:taurus943' }
  });
  event.custom({
    type: 'tacz:gun_smith_table_crafting',
    materials: [
      { item: { item: 'crusty_chunks:firing_mechanism' } },
      { item: { item: 'gtceu:steel_plate' }, count: 4 },
      { item: { item: 'gtceu:gold_plate' }, count: 4 },
      { item: { item: 'gtceu:gold_ring' }, count: 4 },
      { item: { item: 'coregregation:flint_shard' } },
      { item: { item: 'crusty_chunks:large_unbored_barrel' } },
      { item: { item: 'gtceu:steel_screw' }, count: 6 },
      { item: { item: 'gtceu:steel_bolt' }, count: 4 }
    ],
    result: { type: 'gun', id: 'suffuse:trapper50cal' }
  });
event.custom({
    type: 'tacz:gun_smith_table_crafting',
    materials: [
      { item: { item: 'crusty_chunks:basic_receiver' } },
      { item: { item: 'gtceu:steel_plate' }, count: 12 },
      { item: { item: 'gtceu:invar_plate' }, count: 4 },
      { item: { item: 'gtceu:steel_spring' } },
      { item: { item: 'crusty_chunks:small_unbored_barrel' } },
      { item: { item: 'gtceu:steel_screw' }, count: 4 },
      { item: { item: 'gtceu:steel_bolt' }, count: 4 },
      { item: { item: 'gtceu:treated_wood_plate' }, count: 24 }
    ],
    result: { type: 'gun', id: 'tacz:db_long' }
  });


//lv

event.recipes.gtceu.firearm_assembler("suffuse:viper2011")
    .itemInputs(
        "8x gtceu:fine_red_alloy_wire",
        "8x gtceu:invar_screw",
        "crusty_chunks:pistol_receiver",
        "8x gtceu:steel_bolt",
        "12x gtceu:steel_plate",
        "8x gtceu:invar_ring",
        "16x gtceu:polyethylene_plate",
        "gtceu:glass_plate",
        "crusty_chunks:small_bored_barrel",
        "6x gtceu:steel_screw",
        "gtceu:small_steel_spring",
        "gtceu:steel_spring"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"suffuse:viper2011",HasBulletInBarrel:0b}'))
    .duration(2400).EUt(30).circuit(2);

event.recipes.gtceu.firearm_assembler("suffuse:lifecard")
    .itemInputs(
        "16x gtceu:polyethylene_plate",
        "crusty_chunks:firing_pin",
        "2x gtceu:steel_bolt",
        "4x gtceu:steel_screw",
        "gtceu:iron_rod"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"suffuse:lifecard",HasBulletInBarrel:0b}'))
    .duration(240).EUt(30).circuit(3);

event.recipes.gtceu.firearm_assembler("tacz:springfield1873")
    .itemInputs(
        "crusty_chunks:automatic_rifle_receiver",
        "8x gtceu:steel_bolt",
        "gtceu:steel_spring",
        "crusty_chunks:firing_pin",
        "8x gtceu:steel_plate",
        "6x gtceu:invar_screw",
        "4x gtceu:invar_ring",
        "crusty_chunks:large_bored_barrel",
        "8x gtceu:rubber_plate",
        "32x gtceu:treated_wood_plate"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"tacz:springfield1873",HasBulletInBarrel:0b}'))
    .duration(20000).EUt(30).circuit(4);

event.recipes.gtceu.firearm_assembler("suffuse:pp19")
    .itemInputs(
        "crusty_chunks:smg_receiver",
        "10x gtceu:polyethylene_plate",
        "20x gtceu:steel_plate",
        "8x gtceu:invar_screw",
        "2x gtceu:steel_spring",
        "4x gtceu:small_steel_spring",
        "10x gtceu:steel_bolt",
        "crusty_chunks:small_bored_barrel",
        "10x gtceu:steel_screw",
        "2x gtceu:rubber_plate",
        "6x gtceu:invar_ring"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"suffuse:pp19",HasBulletInBarrel:0b}'))
    .duration(6000).EUt(30).circuit(5);

event.recipes.gtceu.firearm_assembler("tacz:m9a4")
    .itemInputs(
        "crusty_chunks:small_bored_barrel",
        "8x gtceu:steel_bolt",
        "12x gtceu:polyethylene_plate",
        "gtceu:small_steel_spring",
        "crusty_chunks:pistol_receiver",
        "4x gtceu:invar_ring",
        "6x gtceu:steel_screw",
        "12x gtceu:steel_plate",
        "8x gtceu:invar_screw",
        "gtceu:steel_spring"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"tacz:m9a4",HasBulletInBarrel:0b}'))
    .duration(2400).EUt(30).circuit(6);

event.recipes.gtceu.firearm_assembler("suffuse:gepardpdw")
    .itemInputs(
        "crusty_chunks:small_bored_barrel",
        "4x gtceu:polyethylene_plate",
        "gtceu:steel_spring",
        "6x gtceu:steel_screw",
        "12x gtceu:steel_bolt",
        "18x gtceu:steel_plate",
        "18x gtceu:treated_wood_plate",
        "10x gtceu:invar_screw",
        "4x gtceu:invar_ring",
        "gtceu:small_steel_spring",
        "crusty_chunks:smg_receiver"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"suffuse:gepardpdw",HasBulletInBarrel:0b}'))
    .duration(6000).EUt(30).circuit(7);

event.recipes.gtceu.firearm_assembler("tacz:glock_17")
    .itemInputs(
        "2x gtceu:invar_ring",
        "10x gtceu:steel_bolt",
        "6x gtceu:steel_screw",
        "2x gtceu:rubber_plate",
        "24x gtceu:polyethylene_plate",
        "gtceu:steel_spring",
        "6x gtceu:invar_screw",
        "crusty_chunks:pistol_receiver",
        "8x gtceu:steel_plate",
        "gtceu:small_steel_spring",
        "crusty_chunks:small_bored_barrel"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"tacz:glock_17",HasBulletInBarrel:0b}'))
    .duration(2400).EUt(30).circuit(8);

event.recipes.gtceu.firearm_assembler("suffuse:mas38")
    .itemInputs(
        "crusty_chunks:smg_receiver",
        "4x gtceu:steel_spring",
        "16x gtceu:steel_plate",
        "12x gtceu:steel_bolt",
        "2x gtceu:small_steel_spring",
        "10x gtceu:invar_ring",
        "16x gtceu:treated_wood_plate",
        "8x gtceu:invar_screw",
        "crusty_chunks:small_bored_barrel"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"suffuse:mas38",HasBulletInBarrel:0b}'))
    .duration(6000).EUt(30).circuit(9);

event.recipes.gtceu.firearm_assembler("tacz:uzi")
    .itemInputs(
        "crusty_chunks:small_bored_barrel",
        "8x gtceu:invar_ring",
        "2x gtceu:steel_spring",
        "4x gtceu:steel_screw",
        "4x gtceu:polyethylene_plate",
        "crusty_chunks:smg_receiver",
        "6x gtceu:invar_screw",
        "8x gtceu:steel_plate",
        "8x gtceu:steel_bolt",
        "2x gtceu:small_steel_spring"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"tacz:uzi",HasBulletInBarrel:0b}'))
    .duration(6000).EUt(30).circuit(10);

event.recipes.gtceu.firearm_assembler("suffuse:np762")
    .itemInputs(
        "crusty_chunks:pistol_receiver",
        "8x gtceu:polyethylene_plate",
        "8x gtceu:steel_screw",
        "4x gtceu:invar_ring",
        "12x gtceu:steel_bolt",
        "gtceu:steel_spring",
        "10x gtceu:steel_plate",
        "8x gtceu:invar_screw",
        "crusty_chunks:small_bored_barrel",
        "gtceu:small_steel_spring"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"suffuse:np762",HasBulletInBarrel:0b}'))
    .duration(2400).EUt(30).circuit(11);

event.recipes.gtceu.firearm_assembler("tacz:m870")
    .itemInputs(
        "crusty_chunks:basic_receiver",
        "6x gtceu:steel_spring",
        "2x gtceu:small_steel_spring",
        "6x gtceu:steel_bolt",
        "4x gtceu:steel_screw",
        "12x gtceu:invar_screw",
        "16x gtceu:invar_plate",
        "28x gtceu:treated_wood_plate",
        "12x gtceu:steel_plate",
        "10x gtceu:invar_ring",
        "crusty_chunks:medium_bored_barrel"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"tacz:m870",HasBulletInBarrel:0b}'))
    .duration(20000).EUt(30).circuit(12);

event.recipes.gtceu.firearm_assembler("tacz:sks_tactical")
    .itemInputs(
        "32x gtceu:polyethylene_plate",
        "4x gtceu:small_steel_spring",
        "10x gtceu:invar_screw",
        "6x gtceu:steel_spring",
        "14x gtceu:steel_bolt",
        "crusty_chunks:medium_bored_barrel",
        "12x gtceu:invar_plate",
        "crusty_chunks:automatic_rifle_receiver",
        "6x gtceu:invar_bolt",
        "16x gtceu:steel_screw",
        "18x gtceu:steel_plate"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"tacz:sks_tactical",HasBulletInBarrel:0b}'))
    .duration(20000).EUt(30).circuit(13);

event.recipes.gtceu.firearm_assembler("tacz:m16a4")
    .itemInputs(
        "crusty_chunks:medium_bored_barrel",
        "20x gtceu:polyethylene_plate",
        "26x gtceu:steel_plate",
        "8x gtceu:steel_spring",
        "6x gtceu:small_steel_spring",
        "18x gtceu:invar_plate",
        "16x gtceu:invar_screw",
        "12x gtceu:steel_bolt",
        "10x gtceu:invar_bolt",
        "crusty_chunks:automatic_rifle_receiver",
        "18x gtceu:steel_screw",
        "8x gtceu:rubber_plate"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"tacz:m16a4",HasBulletInBarrel:0b}'))
    .duration(20000).EUt(30).circuit(14);

event.recipes.gtceu.firearm_assembler("suffuse:tti2011")
    .itemInputs(
        "crusty_chunks:pistol_receiver",
        "8x gtceu:steel_plate",
        "8x gtceu:invar_ring",
        "6x gtceu:invar_screw",
        "6x gtceu:steel_screw",
        "6x gtceu:steel_bolt",
        "crusty_chunks:small_bored_barrel",
        "14x gtceu:polyethylene_plate"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"suffuse:tti2011",HasBulletInBarrel:0b}'))
    .duration(2400).EUt(30).circuit(15);


//mv
  
event.recipes.gtceu.firearm_assembler("tacz:b93r")
    .itemInputs(
        "crusty_chunks:pistol_receiver",
        "4x gtceu:rubber_plate",
        "2x gtceu:small_aluminium_spring",
        "6x gtceu:treated_wood_plate",
        "4x gtceu:aluminium_ring",
        "6x gtceu:steel_screw",
        "2x gtceu:aluminium_spring",
        "8x gtceu:steel_bolt",
        "4x gtceu:polyethylene_plate",
        "crusty_chunks:small_bored_barrel",
        "6x gtceu:steel_plate",
        "4x gtceu:aluminium_screw",
        "4x gtceu:aluminium_bolt",
        "10x gtceu:aluminium_plate"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"tacz:b93r",HasBulletInBarrel:0b}'))
    .duration(2600).EUt(120).circuit(1);

event.recipes.gtceu.firearm_assembler("suffuse:usp45")
    .itemInputs(
        "12x gtceu:aluminium_plate",
        "4x gtceu:rubber_plate",
        "2x gtceu:aluminium_spring",
        "8x gtceu:steel_screw",
        "4x gtceu:aluminium_screw",
        "crusty_chunks:advanced_pistol_receiver",
        "6x gtceu:aluminium_bolt",
        "crusty_chunks:small_bored_barrel",
        "8x gtceu:steel_plate",
        "10x gtceu:steel_bolt",
        "8x gtceu:aluminium_ring",
        "8x gtceu:polyethylene_plate",
        "3x gtceu:small_aluminium_spring"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"suffuse:usp45",HasBulletInBarrel:0b}'))
    .duration(2600).EUt(120).circuit(2);

event.recipes.gtceu.firearm_assembler("suffuse:usp45_black")
    .itemInputs(
        "12x gtceu:aluminium_plate",
        "4x gtceu:rubber_plate",
        "2x gtceu:aluminium_spring",
        "8x gtceu:steel_screw",
        "4x gtceu:aluminium_screw",
        "crusty_chunks:advanced_pistol_receiver",
        "6x gtceu:aluminium_bolt",
        "crusty_chunks:small_bored_barrel",
        "8x gtceu:steel_plate",
        "10x gtceu:steel_bolt",
        "8x gtceu:aluminium_ring",
        "8x gtceu:polyethylene_plate",
        "3x gtceu:small_aluminium_spring"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"suffuse:usp45_black",HasBulletInBarrel:0b}'))
    .duration(2600).EUt(120).circuit(3);

event.recipes.gtceu.firearm_assembler("tacz:p320")
    .itemInputs(
        "crusty_chunks:advanced_pistol_receiver",
        "18x gtceu:polyethylene_plate",
        "8x gtceu:steel_plate",
        "8x gtceu:aluminium_bolt",
        "3x gtceu:small_aluminium_spring",
        "10x gtceu:aluminium_plate",
        "4x gtceu:aluminium_screw",
        "crusty_chunks:small_bored_barrel",
        "8x gtceu:steel_screw",
        "6x gtceu:aluminium_ring",
        "10x gtceu:steel_bolt",
        "2x gtceu:aluminium_spring"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"tacz:p320",HasBulletInBarrel:0b}'))
    .duration(2600).EUt(120).circuit(4);

event.recipes.gtceu.firearm_assembler("tacz:rhino357")
    .itemInputs(
        "8x gtceu:aluminium_bolt",
        "12x gtceu:aluminium_plate",
        "8x gtceu:aluminium_ring",
        "2x gtceu:aluminium_spring",
        "crusty_chunks:revolver_receiver",
        "crusty_chunks:small_bored_barrel",
        "10x gtceu:steel_plate",
        "4x gtceu:aluminium_screw",
        "3x gtceu:small_aluminium_spring",
        "8x gtceu:steel_screw",
        "8x gtceu:steel_bolt",
        "18x gtceu:polyethylene_plate"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"tacz:rhino357",HasBulletInBarrel:0b}'))
    .duration(2600).EUt(120).circuit(5);

event.recipes.gtceu.firearm_assembler("tacz:kar98")
    .itemInputs(
        "8x gtceu:aluminium_bolt",
        "10x gtceu:steel_bolt",
        "8x gtceu:rubber_plate",
        "10x gtceu:steel_screw",
        "16x gtceu:steel_plate",
        "30x gtceu:treated_wood_plate",
        "crusty_chunks:large_bored_barrel",
        "4x gtceu:small_aluminium_spring",
        "crusty_chunks:bolt_action_receiver",
        "16x gtceu:aluminium_plate",
        "8x gtceu:aluminium_screw",
        "8x gtceu:aluminium_ring",
        "6x gtceu:aluminium_spring"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"tacz:kar98",HasBulletInBarrel:0b}'))
    .duration(20200).EUt(120).circuit(6);

event.recipes.gtceu.firearm_assembler("tacz:m16a1")
    .itemInputs(
        "14x gtceu:aluminium_bolt",
        "24x gtceu:aluminium_plate",
        "10x gtceu:aluminium_ring",
        "6x gtceu:aluminium_spring",
        "crusty_chunks:medium_bored_barrel",
        "24x gtceu:polyethylene_plate",
        "4x gtceu:small_aluminium_spring",
        "18x gtceu:steel_plate",
        "16x gtceu:steel_screw",
        "8x gtceu:rubber_plate",
        "14x gtceu:steel_bolt",
        "crusty_chunks:advanced_automatic_rifle_receiver",
        "10x gtceu:aluminium_screw"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"tacz:m16a1",HasBulletInBarrel:0b}'))
    .duration(20200).EUt(120).circuit(7);

event.recipes.gtceu.firearm_assembler("tacz:type_81")
    .itemInputs(
        "24x gtceu:aluminium_plate",
        "20x gtceu:steel_plate",
        "10x gtceu:aluminium_screw",
        "12x gtceu:treated_wood_plate",
        "2x gtceu:long_steel_rod",
        "gtceu:steel_rod",
        "6x gtceu:polyethylene_plate",
        "crusty_chunks:medium_bored_barrel",
        "16x gtceu:steel_bolt",
        "12x gtceu:aluminium_ring",
        "16x gtceu:steel_screw",
        "4x gtceu:small_aluminium_spring",
        "16x gtceu:aluminium_bolt",
        "6x gtceu:aluminium_spring",
        "crusty_chunks:advanced_automatic_rifle_receiver"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"tacz:type_81",HasBulletInBarrel:0b}'))
    .duration(20200).EUt(120).circuit(8);

event.recipes.gtceu.firearm_assembler("suffuse:mpdr")
    .itemInputs(
        "crusty_chunks:advanced_automatic_rifle_receiver",
        "12x gtceu:steel_bolt",
        "crusty_chunks:medium_bored_barrel",
        "8x gtceu:rubber_plate",
        "12x gtceu:aluminium_bolt",
        "10x gtceu:aluminium_screw",
        "2x gtceu:small_aluminium_spring",
        "14x gtceu:steel_screw",
        "8x gtceu:polyethylene_plate",
        "10x gtceu:aluminium_ring",
        "6x gtceu:aluminium_spring",
        "26x gtceu:aluminium_plate",
        "16x gtceu:steel_plate"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"suffuse:mpdr",HasBulletInBarrel:0b}'))
    .duration(20200).EUt(120).circuit(9);

event.recipes.gtceu.firearm_assembler("tacz:aug")
    .itemInputs(
        "12x gtceu:aluminium_ring",
        "6x gtceu:aluminium_spring",
        "crusty_chunks:medium_bored_barrel",
        "20x gtceu:polyethylene_plate",
        "16x gtceu:steel_plate",
        "12x gtceu:steel_screw",
        "4x gtceu:glass_plate",
        "8x gtceu:rubber_plate",
        "14x gtceu:aluminium_bolt",
        "28x gtceu:aluminium_plate",
        "10x gtceu:aluminium_screw",
        "crusty_chunks:advanced_automatic_rifle_receiver",
        "4x gtceu:small_aluminium_spring",
        "14x gtceu:steel_bolt"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"tacz:aug",HasBulletInBarrel:0b}'))
    .duration(20200).EUt(120).circuit(10);

event.recipes.gtceu.firearm_assembler("suffuse:aks74u")
    .itemInputs(
        "crusty_chunks:advanced_automatic_rifle_receiver",
        "10x gtceu:steel_bolt",
        "14x gtceu:steel_screw",
        "10x gtceu:aluminium_screw",
        "20x gtceu:aluminium_plate",
        "4x gtceu:long_steel_rod",
        "crusty_chunks:medium_bored_barrel",
        "4x gtceu:rubber_plate",
        "16x gtceu:treated_wood_plate",
        "10x gtceu:aluminium_ring",
        "12x gtceu:aluminium_bolt",
        "20x gtceu:steel_plate",
        "4x gtceu:aluminium_spring",
        "4x gtceu:small_aluminium_spring"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"suffuse:aks74u",HasBulletInBarrel:0b}'))
    .duration(6200).EUt(120).circuit(11);

event.recipes.gtceu.firearm_assembler("tacz:ak47")
    .itemInputs(
        "8x gtceu:aluminium_screw",
        "28x gtceu:steel_plate",
        "14x gtceu:aluminium_bolt",
        "4x gtceu:small_aluminium_spring",
        "6x gtceu:aluminium_spring",
        "crusty_chunks:medium_bored_barrel",
        "16x gtceu:steel_screw",
        "12x gtceu:aluminium_ring",
        "32x gtceu:treated_wood_plate",
        "12x gtceu:steel_bolt",
        "8x gtceu:rubber_plate",
        "24x gtceu:aluminium_plate",
        "crusty_chunks:advanced_automatic_rifle_receiver"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"tacz:ak47",HasBulletInBarrel:0b}'))
    .duration(20200).EUt(120).circuit(12);

event.recipes.gtceu.firearm_assembler("suffuse:saddam_golden_ak")
    .itemInputs(
        "4x gtceu:polyethylene_plate",
        "20x gtceu:gold_bolt",
        "crusty_chunks:advanced_automatic_rifle_receiver",
        "32x gtceu:gold_plate",
        "20x gtceu:gold_screw",
        "crusty_chunks:medium_bored_barrel",
        "18x gtceu:gold_ring",
        "4x gtceu:gold_spring",
        "2x gtceu:long_gold_rod",
        "4x gtceu:small_gold_spring",
        "16x gtceu:treated_wood_plate"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"suffuse:saddam_golden_ak",HasBulletInBarrel:0b}'))
    .duration(20200).EUt(120).circuit(13);

event.recipes.gtceu.firearm_assembler("suffuse:ks23m")
    .itemInputs(
        "crusty_chunks:bolt_action_receiver",
        "crusty_chunks:huge_bored_barrel",
        "18x gtceu:steel_plate",
        "4x gtceu:small_aluminium_spring",
        "18x gtceu:aluminium_plate",
        "16x gtceu:aluminium_ring",
        "16x gtceu:aluminium_screw",
        "24x gtceu:aluminium_bolt",
        "6x gtceu:aluminium_spring",
        "8x gtceu:steel_bolt",
        "36x gtceu:treated_wood_plate",
        "10x gtceu:steel_screw"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"suffuse:ks23m",HasBulletInBarrel:0b}'))
    .duration(20200).EUt(120).circuit(14);

event.recipes.gtceu.firearm_assembler("suffuse:ump45")
    .itemInputs(
        "12x gtceu:aluminium_bolt",
        "16x gtceu:steel_plate",
        "8x gtceu:aluminium_ring",
        "4x gtceu:aluminium_spring",
        "2x gtceu:long_steel_rod",
        "20x gtceu:aluminium_plate",
        "crusty_chunks:small_bored_barrel",
        "crusty_chunks:smg_receiver",
        "16x gtceu:steel_screw",
        "4x gtceu:rubber_plate",
        "10x gtceu:polyethylene_plate",
        "16x gtceu:steel_bolt"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"suffuse:ump45",HasBulletInBarrel:0b}'))
    .duration(6200).EUt(120).circuit(15);

event.recipes.gtceu.firearm_assembler("tacz:mp5a5")
    .itemInputs(
        "16x gtceu:steel_screw",
        "18x gtceu:steel_plate",
        "4x gtceu:rubber_plate",
        "12x gtceu:polyethylene_plate",
        "18x gtceu:aluminium_plate",
        "4x gtceu:aluminium_spring",
        "crusty_chunks:smg_receiver",
        "2x gtceu:small_aluminium_spring",
        "14x gtceu:aluminium_bolt",
        "crusty_chunks:small_bored_barrel",
        "8x gtceu:aluminium_ring",
        "10x gtceu:aluminium_screw",
        "14x gtceu:steel_bolt"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"tacz:hk_mp5a5",HasBulletInBarrel:0b}'))
    .duration(6200).EUt(120).circuit(16);

event.recipes.gtceu.firearm_assembler("tacz:vector45")
    .itemInputs(
        "8x gtceu:aluminium_spring",
        "12x gtceu:aluminium_ring",
        "crusty_chunks:small_bored_barrel",
        "16x gtceu:steel_screw",
        "4x gtceu:steel_rod",
        "18x gtceu:aluminium_bolt",
        "16x gtceu:steel_bolt",
        "4x gtceu:rubber_plate",
        "20x gtceu:polyethylene_plate",
        "10x gtceu:aluminium_screw",
        "20x gtceu:steel_plate",
        "22x gtceu:aluminium_plate",
        "crusty_chunks:smg_receiver",
        "8x gtceu:small_aluminium_spring"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"tacz:vector45",HasBulletInBarrel:0b}'))
    .duration(6200).EUt(120).circuit(17);

event.recipes.gtceu.firearm_assembler("tacz:p90")
    .itemInputs(
        "26x gtceu:aluminium_plate",
        "6x gtceu:aluminium_spring",
        "8x gtceu:fine_red_alloy_wire",
        "gtceu:glass_plate",
        "4x gtceu:rubber_plate",
        "crusty_chunks:medium_bored_barrel",
        "crusty_chunks:smg_receiver",
        "22x gtceu:steel_plate",
        "18x gtceu:steel_screw",
        "2x gtceu:small_aluminium_spring",
        "18x gtceu:steel_bolt",
        "16x gtceu:aluminium_bolt",
        "18x gtceu:polyethylene_plate",
        "12x gtceu:aluminium_ring",
        "10x gtceu:aluminium_screw"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"tacz:p90",HasBulletInBarrel:0b}'))
    .duration(6200).EUt(120).circuit(18);

event.recipes.gtceu.firearm_assembler("suffuse:ar57")
    .itemInputs(
        "26x gtceu:aluminium_plate",
        "12x gtceu:aluminium_ring",
        "crusty_chunks:advanced_automatic_rifle_receiver",
        "crusty_chunks:medium_bored_barrel",
        "8x gtceu:polyethylene_plate",
        "24x gtceu:steel_plate",
        "8x gtceu:rubber_plate",
        "16x gtceu:aluminium_bolt",
        "16x gtceu:steel_screw",
        "4x gtceu:small_aluminium_spring",
        "10x gtceu:aluminium_screw",
        "6x gtceu:aluminium_spring",
        "16x gtceu:steel_bolt"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"suffuse:ar57",HasBulletInBarrel:0b}'))
    .duration(20200).EUt(120).circuit(19);

event.recipes.gtceu.firearm_assembler("tacz:rpk")
    .itemInputs(
        "16x gtceu:aluminium_bolt",
        "28x gtceu:aluminium_plate",
        "12x gtceu:aluminium_ring",
        "8x gtceu:aluminium_spring",
        "crusty_chunks:medium_bored_barrel",
        "20x gtceu:treated_wood_plate",
        "16x gtceu:steel_bolt",
        "30x gtceu:steel_plate",
        "16x gtceu:steel_screw",
        "8x gtceu:rubber_plate",
        "10x gtceu:aluminium_screw",
        "crusty_chunks:advanced_automatic_rifle_receiver",
        "4x gtceu:small_aluminium_spring"
    )
    .itemOutputs(Item.of('tacz:modern_kinetic_gun', '{GunCurrentAmmoCount:0,GunFireMode:"UNKNOWN",GunId:"tacz:rpk",HasBulletInBarrel:0b}'))
    .duration(20200).EUt(120).circuit(20);


  event.shaped(
    Item.of('tacz:gun_smith_table'),
    [
      'ABA',
      'CBD',
      'EFE'
    ], {
    D: '#forge:tools/screwdrivers',
    E: 'gtceu:double_steel_plate',
    F: 'craftingstation:crafting_station',
    C: '#forge:tools/hammers',
    A: 'gtceu:steel_screw',
    B: 'gtceu:steel_plate'
  }
  );
});