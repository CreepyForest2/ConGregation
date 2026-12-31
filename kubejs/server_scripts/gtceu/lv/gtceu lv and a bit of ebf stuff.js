ServerEvents.recipes((event) => {
  //more convenient crafting
  event.recipes.gtceu
    .assembler("lv_circuits_in_assembler")
    .itemInputs(
      "gtceu:resin_printed_circuit_board",
      "2x gtceu:resistor",
      "3x gtceu:red_alloy_single_cable",
      "gtceu:steel_plate",
      "2x #gtceu:circuits/ulv",
    )
    .itemOutputs("gtceu:basic_electronic_circuit")
    .circuit(1)
    .EUt(16)
    .duration(200);

  //stuff
  event.recipes.gtceu
    .assembler("phenolic_circuit_boards_with_phenol")
    .itemInputs("gtceu:resin_circuit_board")
    .inputFluids(Fluid.of("gtceu:phenol", 100))
    .itemOutputs("gtceu:phenolic_circuit_board")
    .circuit(1)
    .EUt(30)
    .duration(150);
  event.recipes.gtceu
    .assembler("natures_compass")
    .itemInputs(
      "minecraft:compass",
      "4x #minecraft:saplings",
      "4x #minecraft:logs",
    )
    .itemOutputs("naturescompass:naturescompass")
    .EUt(30)
    .duration(210);
  event.recipes.gtceu
    .assembler("cupronickel_coil_mica")
    .itemInputs(
      "8x gtceu:cupronickel_double_wire",
      "8x coregregation:mica_insulator_foil",
    )
    .inputFluids(Fluid.of("gtceu:tin_alloy", 144))
    .itemOutputs("gtceu:cupronickel_coil_block")
    .EUt(7)
    .duration(100);
  event.recipes.gtceu
    .assembler("nether_portal_activator")
    .itemInputs(
      "gtceu:certus_quartz_plate",
      "2x cataclysm:amethyst_crab_shell",
      "4x gtceu:invar_bolt",
    )
    .inputFluids(Fluid.of("gtceu:phosphoric_acid", 576))
    .itemOutputs("coregregation:nether_portal_activator")
    .EUt(30)
    .duration(600);

  //generators
  event.recipes.gtceu
    .assembler("lv_comb_gen")
    .itemInputs(
      "gtceu:lv_machine_hull",
      "2x gtceu:lv_electric_piston",
      "2x gtceu:lv_electric_motor",
      "#gtceu:circuits/lv",
      "gtceu:tin_single_cable",
      "2x gtceu:steel_gear",
    )
    .itemOutputs("gtceu:lv_combustion")
    .EUt(30)
    .duration(20 * 5);
  event.recipes.gtceu
    .assembler("mv_comb_gen")
    .itemInputs(
      "gtceu:mv_machine_hull",
      "2x gtceu:mv_electric_piston",
      "2x gtceu:mv_electric_motor",
      "#gtceu:circuits/mv",
      "gtceu:copper_single_cable",
      "2x gtceu:aluminium_gear",
    )
    .itemOutputs("gtceu:mv_combustion")
    .EUt(30)
    .duration(20 * 5);
  event.recipes.gtceu
    .assembler("hv_comb_gen")
    .itemInputs(
      "gtceu:hv_machine_hull",
      "2x gtceu:hv_electric_piston",
      "2x gtceu:hv_electric_motor",
      "#gtceu:circuits/hv",
      "gtceu:gold_single_cable",
      "2x gtceu:stainless_steel_gear",
    )
    .itemOutputs("gtceu:hv_combustion")
    .EUt(30)
    .duration(20 * 5);

  event.recipes.gtceu
    .assembler("lv_gas_turbine")
    .itemInputs(
      "gtceu:lv_machine_hull",
      "2x gtceu:lv_electric_motor",
      "3x gtceu:tin_rotor",
      "2x #gtceu:circuits/lv",
      "gtceu:tin_single_cable",
    )
    .itemOutputs("gtceu:lv_gas_turbine")
    .EUt(30)
    .duration(20 * 5);

  event.recipes.gtceu
    .assembler("mv_gas_turbine")
    .itemInputs(
      "gtceu:mv_machine_hull",
      "2x gtceu:mv_electric_motor",
      "3x gtceu:bronze_rotor",
      "2x #gtceu:circuits/mv",
      "gtceu:copper_single_cable",
    )
    .itemOutputs("gtceu:mv_gas_turbine")
    .EUt(30)
    .duration(20 * 5);
  event.recipes.gtceu
    .assembler("hv_gas_turbine")
    .itemInputs(
      "gtceu:hv_machine_hull",
      "2x gtceu:hv_electric_motor",
      "3x gtceu:steel_rotor",
      "2x #gtceu:circuits/hv",
      "gtceu:gold_single_cable",
    )
    .itemOutputs("gtceu:hv_gas_turbine")
    .EUt(30)
    .duration(20 * 5);
  event.recipes.gtceu
    .assembler("steam_turbinelvcmon")
    .itemInputs(
      "2x gtceu:bronze_normal_fluid_pipe",
      "2x #gtceu:circuits/lv",
      "gtceu:lv_machine_hull",
      "2x gtceu:tin_rotor",
      "2x gtceu:lv_electric_motor",
      "gtceu:tin_single_cable",
    )
    .itemOutputs("gtceu:lv_steam_turbine")
    .duration(600)
    .EUt(20);
  event.recipes.gtceu
    .assembler("mv_steam_turbine")
    .itemInputs(
      "gtceu:mv_machine_hull",
      "2x gtceu:mv_electric_motor",
      "2x gtceu:bronze_rotor",
      "2x gtceu:steel_normal_fluid_pipe",
      "#gtceu:circuits/mv",
      "gtceu:copper_single_cable",
    )
    .itemOutputs("gtceu:mv_steam_turbine")
    .EUt(30)
    .duration(20 * 5);

  event.recipes.gtceu
    .assembler("hv_steam_turbine")
    .itemInputs(
      "gtceu:hv_machine_hull",
      "2x gtceu:hv_electric_motor",
      "2x gtceu:steel_rotor",
      "2x gtceu:stainless_steel_normal_fluid_pipe",
      "#gtceu:circuits/hv",
      "gtceu:gold_single_cable",
    )
    .itemOutputs("gtceu:hv_steam_turbine")
    .EUt(30)
    .duration(20 * 5);

  //mech crafting
  event.recipes.gtceu
    .assembler("carbon_brushes")
    .itemInputs([
      "8x gtceu:rubber_rod",
      "4x gtceu:steel_plate",
      "4x gtceu:magnetic_iron_rod",
      "4x gtceu:copper_double_wire",
      "create:gearbox",
    ])
    .itemOutputs("create_new_age:carbon_brushes")
    .duration(20 * 15)
    .EUt(30);

  event.recipes.gtceu
    .assembler("generator_coil")
    .itemInputs([
      "8x gtceu:iron_plate",
      "4x gtceu:steel_frame",
      "4x gtceu:copper_double_wire",
      "coregregation:andesite_alloy_rod",
      "6x gtceu:double_copper_plate",
    ])
    .itemOutputs("create_new_age:generator_coil")
    .duration(20 * 15)
    .EUt(30);

  event.recipes.gtceu
    .assembler("steam_engine")
    .itemInputs([
      "2x coregregation:andesite_alloy_bolt",
      "gtceu:steel_plate",
      "2x gtceu:steel_screw",
      "coregregation:andesite_alloy_rod",
      "2x gtceu:steel_ring",
      "gtceu:bronze_plate",
      "2x coregregation:andesite_alloy_gear",
      "create:piston_extension_pole",
      "2x coregregation:andesite_alloy_screw",
      "gtceu:industrial_steam_casing",
    ])
    .itemOutputs("create:steam_engine")
    .duration(20 * 20)
    .EUt(30);

  event.recipes.gtceu
    .assembler("flywheel")
    .itemInputs([
      "14x gtceu:brass_plate",
      "4x gtceu:long_steel_rod",
      "2x gtceu:steel_plate",
      "coregregation:andesite_alloy_rod",
    ])
    .itemOutputs("create:flywheel")
    .duration(20 * 13.5)
    .EUt(30);

  event.recipes.gtceu
    .assembler("large_water_wheel")
    .itemInputs([
      "8x gtceu:treated_wood_plate",
      "4x coregregation:andesite_alloy_plate",
      "4x coregregation:andesite_alloy_bolt",
      "4x gtceu:treated_wood_frame",
      "create:water_wheel",
    ])
    .itemOutputs("create:large_water_wheel")
    .duration(20 * 10)
    .EUt(30);

  event.recipes.gtceu
    .assembler("crushing_wheel")
    .itemInputs([
      "8x coregregation:andesite_alloy_plate",
      "4x coregregation:double_andesite_alloy_plate",
      "4x #forge:stone",
      "4x gtceu:treated_wood_frame",
      "coregregation:andesite_alloy_rod",
    ])
    .itemOutputs("create:crushing_wheel")
    .duration(20 * 14)
    .EUt(30);

  event.recipes.gtceu
    .assembler("smart_chute")
    .itemInputs([
      "4x gtceu:brass_screw",
      "create:electron_tube",
      "2x gtceu:double_brass_plate",
      "create:chute",
      "gtceu:red_alloy_plate",
    ])
    .itemOutputs("create:smart_chute")
    .duration(20 * 7)
    .EUt(30);

  event.recipes.gtceu
    .assembler("content_observer")
    .itemInputs([
      "2x gtceu:brass_screw",
      "gtceu:double_brass_plate",
      "2x gtceu:red_alloy_single_wire",
      "minecraft:observer",
      "create:electron_tube",
      "2x coregregation:andesite_alloy_plate",
    ])
    .itemOutputs("create:content_observer")
    .duration(20 * 9)
    .EUt(30);

  event.recipes.gtceu
    .assembler("stockpile_switch")
    .itemInputs([
      "2x gtceu:double_brass_plate",
      "2x gtceu:red_alloy_plate",
      "2x create:electron_tube",
      "create:brass_casing",
      "2x gtceu:brass_screw",
    ])
    .itemOutputs("create:stockpile_switch")
    .duration(20 * 9)
    .EUt(30);

  event.recipes.gtceu
    .assembler("clockwork_bearing")
    .itemInputs([
      "2x coregregation:andesite_alloy_bolt",
      "coregregation:andesite_alloy_plate",
      "create:precision_mechanism",
      "minecraft:observer",
      "gtceu:certus_quartz_gem",
      "2x coregregation:andesite_alloy_gear",
      "create:brass_casing",
      "2x gtceu:brass_screw",
      "create:gearbox",
    ])
    .itemOutputs("create:clockwork_bearing")
    .duration(20 * 9)
    .EUt(30);

  event.recipes.gtceu
    .assembler("elevator_pulley")
    .itemInputs([
      "2x gtceu:red_alloy_plate",
      "create:rope_pulley",
      "create:electron_tube",
      "2x gtceu:brass_screw",
      "2x coregregation:andesite_alloy_gear",
      "create:brass_casing",
      "coregregation:andesite_alloy_plate",
      "gtceu:steel_plate",
      "create:precision_mechanism",
    ])
    .itemOutputs("create:elevator_pulley")
    .duration(20 * 10)
    .EUt(30);

  event.recipes.gtceu
    .assembler("sequenced_gearshift")
    .itemInputs([
      "2x gtceu:double_brass_plate",
      "2x gtceu:red_alloy_single_wire",
      "2x gtceu:brass_screw",
      "create:electron_tube",
      "2x coregregation:andesite_alloy_gear",
      "create:gearshift",
      "create:precision_mechanism",
    ])
    .itemOutputs("create:sequenced_gearshift")
    .duration(20 * 6)
    .EUt(30);

  event.recipes.gtceu
    .assembler("rotation_speed_controller")
    .itemInputs([
      "2x gtceu:brass_screw",
      "coregregation:small_andesite_alloy_gear",
      "create:gearbox",
      "create:precision_mechanism",
      "gtceu:double_brass_plate",
      "create:electron_tube",
      "coregregation:andesite_alloy_gear",
    ])
    .itemOutputs("create:rotation_speed_controller")
    .duration(20 * 8)
    .EUt(30);

  event.recipes.gtceu
    .assembler("mechanical_arm")
    .itemInputs([
      "gtceu:steel_ring",
      "2x gtceu:long_brass_rod",
      "2x gtceu:steel_plate",
      "3x gtceu:steel_screw",
      "create:precision_mechanism",
      "2x coregregation:andesite_alloy_gear",
      "create:gearshift",
      "create:electron_tube",
    ])
    .itemOutputs("create:mechanical_arm")
    .duration(20 * 10)
    .EUt(30);

  event.recipes.gtceu
    .assembler("he_shell")
    .itemInputs([
      "4x gtceu:steel_bolt",
      "coregregation:flint_shard",
      "4x gtceu:steel_plate",
      "2x createbigcannons:packed_guncotton",
      "gtceu:wrought_iron_plate",
    ])
    .itemOutputs("createbigcannons:he_shell")
    .duration(20 * 8)
    .EUt(30);

  event.recipes.gtceu
    .assembler("shrapnel_shell")
    .itemInputs([
      "4x gtceu:steel_bolt",
      "coregregation:flint_shard",
      "4x gtceu:iron_plate",
      "createbigcannons:packed_guncotton",
      "gtceu:wrought_iron_plate",
      "createbigcannons:shot_balls",
    ])
    .itemOutputs("createbigcannons:shrapnel_shell")
    .duration(20 * 8)
    .EUt(30);

  event.recipes.gtceu
    .assembler("fluid_shell")
    .itemInputs([
      "4x gtceu:steel_bolt",
      "coregregation:flint_shard",
      "4x gtceu:steel_plate",
      "2x gtceu:bronze_normal_fluid_pipe",
      "gtceu:wrought_iron_plate",
    ])
    .itemOutputs("createbigcannons:fluid_shell")
    .duration(20 * 8)
    .EUt(30);

  event.recipes.gtceu
    .assembler("ap_shell")
    .itemInputs([
      "2x gtceu:steel_bolt",
      "4x gtceu:steel_plate",
      "createbigcannons:packed_guncotton",
      "2x gtceu:wrought_iron_plate",
      "2x gtceu:iron_plate",
      "gtceu:long_iron_rod",
    ])
    .itemOutputs("createbigcannons:ap_shell")
    .duration(20 * 8)
    .EUt(30);

  event.recipes.gtceu
    .assembler("firebricks")
    .itemInputs("6x gtceu:firebrick", "2x gtceu:gypsum_dust")
    .inputFluids(Fluid.of("gtceu:concrete", 864))
    .itemOutputs("gtceu:firebricks")
    .duration(400)
    .EUt(18);

  //sequenced assembly
  event.recipes.gtceu
    .assembler("track_assembly")
    .itemInputs(
      "#create:sleepers",
      "2x gtceu:long_iron_rod",
      "4x gtceu:iron_bolt",
    )
    .itemOutputs("16x create:track")
    .duration(200)
    .EUt(30);

  event.recipes.gtceu
    .assembler("precision_mechanism_assembly")
    .itemInputs(
      "gtceu:brass_plate",
      "coregregation:small_andesite_alloy_gear",
      "coregregation:andesite_alloy_gear",
      "gtceu:iron_spring",
      "create:electron_tube",
      "gtceu:iron_round",
    )
    .itemOutputs("create:precision_mechanism")
    .duration(200)
    .EUt(30);

  event.recipes.gtceu
    .assembler("blaze_cake_assembly")
    .itemInputs("create:blaze_cake_base", "4x gtceu:obsidian_dust")
    .inputFluids(Fluid.of("minecraft:lava", 500))
    .itemOutputs("create:blaze_cake")
    .duration(200)
    .EUt(30);

  event.recipes.gtceu
    .assembler("cake_assembly")
    .itemInputs("coregregation:unfinished_cake", "2x minecraft:sweet_berries")
    .inputFluids(Fluid.of("kubejs:cake_frosting", 50))
    .itemOutputs("minecraft:cake")
    .duration(200)
    .EUt(30);

  event.recipes.gtceu
    .assembler("big_cartridge_assembly")
    .itemInputs("kubejs:cartridge_case", "superbwarfare:primer")
    .itemOutputs(Item.of("createbigcannons:big_cartridge", { Power: 0 }))
    .duration(200)
    .EUt(30);

  const stones = [
    ["dean", "ochrum"],
    ["dusk", "scorchia"],
    ["scarlet", "crimsite"],
    ["verdant", "veridium"],
    ["umber", "scoria"],
    ["blue", "asurine"],
    ["pearl", "limestone"],
  ];

  stones.forEach(([brick, stone]) => {
    event.recipes.gtceu
      .assembler(`${brick}_bricks`)
      .itemInputs("8x minecraft:brick", `create:${stone}`)
      .inputFluids(Fluid.of("coregregation:mortar", 288))
      .itemOutputs(`4x createdeco:${brick}_bricks`)
      .duration(200)
      .EUt(8);
  });

  stones.forEach(([_, stone]) => {
    event.recipes.gtceu
      .macerator(`${stone}_maceration`)
      .itemInputs(`create:${stone}`)
      .itemOutputs(`coregregation:${stone}_dust`)
      .duration(200)
      .EUt(2)
      .category(GTRecipeCategories.MACERATOR_RECYCLING);
  });

  event.recipes.gtceu
    .forge_hammer("flint_shard")
    .itemInputs("minecraft:flint")
    .itemOutputs("2x coregregation:flint_shard")
    .EUt(2)
    .duration(10);

  event.recipes.gtceu
    .mixer("mixer/mortar")
    .itemInputs("#forge:sand", "2x gtceu:andesite_dust", "2x gtceu:clay_dust")
    .inputFluids(Fluid.of("minecraft:water", 1000))
    .outputFluids(Fluid.of("coregregation:mortar", 1152))
    .circuit(2)
    .EUt(16)
    .duration(35);
  event.recipes.gtceu
    .mixer("mixer/mica_paste")
    .itemInputs("2x gtceu:mica_dust", "gtceu:sticky_resin")
    .inputFluids(Fluid.of("minecraft:water", 100))
    .outputFluids(Fluid.of("coregregation:mica_paste", 144))
    .circuit(1)
    .EUt(30)
    .duration(180);
  event.recipes.gtceu
    .mixer("mixer/grout")
    .itemInputs(
      "gtceu:clay_dust",
      "gtceu:andesite_dust",
      "#forge:sand",
      "#forge:gravel",
    )
    .inputFluids(Fluid.of("minecraft:water", 1000))
    .itemOutputs("tconstruct:grout")
    .circuit(3)
    .EUt(30)
    .duration(180);
  event.recipes.gtceu
    .mixer("mixer/dough")
    .itemInputs("gtceu:wheat_dust", "gtceu:tiny_salt_dust")
    .inputFluids(Fluid.of("minecraft:water", 250))
    .itemOutputs("create:dough")
    .EUt(10)
    .duration(39);
  event.recipes.gtceu
    .mixer("mixer/corn_dough")
    .itemInputs("coregregation:corn_flour", "gtceu:tiny_salt_dust")
    .inputFluids(Fluid.of("minecraft:water", 250))
    .itemOutputs("culturaldelights:corn_dough")
    .EUt(10)
    .duration(39);
  event.recipes.gtceu
    .mixer("mixer/sweet_dough_from_dough")
    .itemInputs("create:dough", "gtceu:tiny_sugar_dust")
    .itemOutputs("farmersdelight:wheat_dough")
    .EUt(3)
    .duration(9);
  event.recipes.gtceu
    .mixer("mixer/sweet_dough")
    .itemInputs("gtceu:wheat_dust", "gtceu:tiny_sugar_dust")
    .inputFluids(Fluid.of("minecraft:water", 250))
    .itemOutputs("farmersdelight:wheat_dough")
    .EUt(10)
    .duration(39);

  event.recipes.gtceu
    .mixer("mixer/enamel_paste")
    .itemInputs(
      "3x gtceu:silicon_dioxide_dust",
      "2x gtceu:borax_dust",
      "gtceu:soda_ash_dust",
    )
    .inputFluids(Fluid.of("minecraft:water", 1000))
    .outputFluids(Fluid.of("coregregation:enamel_slurry", 1152))
    .EUt(29)
    .duration(163);

  event.recipes.gtceu
    .mixer("mixer/nether_grout")
    .itemInputs(
      "2x minecraft:soul_sand",
      "2x gtceu:netherrack_dust",
      "2x minecraft:magma_cream",
    )
    .inputFluids(Fluid.of("minecraft:lava", 1000))
    .itemOutputs("tconstruct:nether_grout")
    .EUt(10)
    .duration(39);

  event.recipes.gtceu
    .forming_press("mica_sheet")
    .itemInputs(
      "coregregation:weak_mica_insulator_sheet",
      "2x gtceu:silicon_dioxide_dust",
    )
    .itemOutputs("coregregation:mica_insulator_sheet")
    .EUt(30)
    .duration(165);

  event.recipes.gtceu
    .chemical_reactor("guncotton_with_hard_acids")
    .itemInputs("9x minecraft:paper")
    .inputFluids(
      Fluid.of("gtceu:nitric_acid", 1000),
      Fluid.of("gtceu:sulfuric_acid", 500),
    )
    .itemOutputs("9x createbigcannons:guncotton")
    .EUt(30)
    .duration(200);
  event.recipes.gtceu
    .chemical_reactor("smokeless_powder_chemreactor")
    .itemInputs("createbigcannons:guncotton")
    .inputFluids(Fluid.of("coregregation:nitroglycerin", 100))
    .itemOutputs("coregregation:smokeless_powder_dust")
    .EUt(20)
    .duration(80);
  event.recipes.gtceu
    .chemical_reactor("nitroglycerin")
    .itemInputs("36x gtceu:ice_dust")
    .inputFluids(
      Fluid.of("gtceu:nitric_acid", 1000),
      Fluid.of("gtceu:sulfuric_acid", 1000),
      Fluid.of("gtceu:glycerol", 500),
    )
    .outputFluids(
      Fluid.of("coregregation:nitroglycerin", 1000),
      Fluid.of("minecraft:water", 5184),
    )
    .EUt(30)
    .duration(95);

  event.recipes.gtceu
    .fluid_solidifier("mud_bricks")
    .itemInputs("4x coregregation:mud_brick")
    .inputFluids(Fluid.of("coregregation:mortar", 144))
    .itemOutputs("minecraft:mud_bricks")
    .duration(200)
    .EUt(8);
  event.recipes.gtceu
    .fluid_solidifier("nether")
    .itemInputs("4x minecraft:nether_brick")
    .inputFluids(Fluid.of("coregregation:mortar", 144))
    .itemOutputs("minecraft:nether_bricks")
    .duration(200)
    .EUt(8);
  event.recipes.gtceu
    .fluid_solidifier("bricks")
    .itemInputs("4x minecraft:brick")
    .inputFluids(Fluid.of("coregregation:mortar", 144))
    .itemOutputs("minecraft:bricks")
    .duration(200)
    .EUt(8);
  event.recipes.gtceu
    .fluid_solidifier("coke_oven_bricks")
    .itemInputs("4x gtceu:coke_oven_brick")
    .inputFluids(Fluid.of("coregregation:mortar", 144))
    .itemOutputs("gtceu:coke_oven_bricks")
    .duration(200)
    .EUt(8);
  event.recipes.gtceu
    .fluid_solidifier("blast_bricks")
    .itemInputs("4x crusty_chunks:blast_furnace_brick")
    .inputFluids(Fluid.of("coregregation:mortar", 144))
    .itemOutputs("crusty_chunks:blast_furnace_bricks")
    .duration(200)
    .EUt(8);
  event.recipes.gtceu
    .fluid_solidifier("scorched_bricks")
    .itemInputs("4x tconstruct:scorched_brick")
    .inputFluids(Fluid.of("minecraft:lava", 500))
    .itemOutputs("tconstruct:scorched_bricks")
    .duration(200)
    .EUt(8);

  event.recipes.gtceu
    .fluid_solidifier("weak_mica_sheet")
    .inputFluids(Fluid.of("coregregation:mica_paste", 144))
    .itemOutputs("coregregation:weak_mica_insulator_sheet")
    .notConsumable("gtceu:plate_casting_mold")
    .EUt(30)
    .duration(150);

  event.recipes.gtceu
    .bender("mica_foil")
    .itemInputs("coregregation:mica_insulator_sheet")
    .itemOutputs("4x coregregation:mica_insulator_foil")
    .EUt(24)
    .duration(150);

  event.recipes.gtceu
    .electric_blast_furnace("porcelain_enameled_steel_asing")
    .inputFluids(Fluid.of("coregregation:enamel_slurry", 1152))
    .itemInputs("gtceu:solid_machine_casing")
    .itemOutputs("coregregation:porcelain_enameled_steel_casing")
    .blastFurnaceTemp(1700)
    .EUt(100)
    .duration(210);





event.shaped(
            Item.of('coregregation:casing_production_line'),
            [
                    'ABA',
                    'BCB',
                    'DED'
            ],
            {
                    A: '#gtceu:circuits/lv',
                    B: 'gtceu:lv_electric_piston',
                    D: 'gtceu:tin_single_cable',
                    E: 'gtceu:long_steel_rod',
                    C: 'gtceu:lv_machine_hull'
            }
    )
    event.shaped(
            Item.of('coregregation:firearm_assembler'),
            [
                    'ABA',
                    'CDC',
                    'EFE'
            ],
            {
                    A: '#gtceu:circuits/lv',
                    C: 'gtceu:lv_robot_arm',
                    B: 'gtceu:lv_electric_motor',
                    F: 'gtceu:lv_electric_piston',
                    E: 'gtceu:tin_single_cable',
                    D: 'gtceu:lv_machine_hull'
            }
    )
    event.shaped(
            Item.of('gtceu:mv_machine_hull'),
            [
                    'ABA',
                    'CDC',
                    '   '
            ],
            {
                    A: 'gtceu:polyethylene_plate',
                    D: 'gtceu:mv_machine_casing',
                    B: 'gtceu:aluminium_plate',
                    C: 'gtceu:copper_single_cable'
            }
    )
    event.shaped(
            Item.of('coregregation:rubber_belt'),
            [
                    'AAA',
                    ' B ',
                    'AAA'
            ],
            {
                    A: 'gtceu:rubber_plate',
                    B: '#forge:tools/knives'
            }
    )
    event.shaped(
            Item.of('coregregation:rubber_belt'),
            [
                    'AAA',
                    ' B ',
                    'AAA'
            ],
            {
                    A: 'gtceu:styrene_butadiene_rubber_plate',
                    B: '#forge:tools/knives'
            }
    )
    event.shaped(
            Item.of('coregregation:rubber_belt'),
            [
                    'AAA',
                    ' B ',
                    'AAA'
            ],
            {
                    B: '#forge:tools/knives',
                    A: 'gtceu:silicone_rubber_plate'
            }
    )
    event.shaped(
            Item.of('gtceu:pyrolyse_oven'),
            [
                    'ABC',
                    'BDB',
                    'AEC'
            ],
            {
                    B: '#gtceu:circuits/lv',
                    C: 'gtceu:cupronickel_quadruple_wire',
                    D: 'gtceu:mv_machine_hull',
                    E: 'gtceu:mv_electric_pump',
                    A: 'gtceu:mv_electric_piston'
            }
    )
});
