ServerEvents.recipes((event) => {


//gtceu
  event.recipes.gtceu
    .chemical_bath("redsteeldistilledgoashashhashahash")
    .itemInputs("gtceu:hot_blue_steel_ingot")
    .inputFluids(Fluid.of("gtceu:distilled_water", 100))
    .itemOutputs("gtceu:blue_steel_ingot")
    .duration(250)
    .EUt(480);
  event.recipes.gtceu
    .chemical_bath("bluesteeldistilledgoashashhashahash")
    .itemInputs("gtceu:hot_red_steel_ingot")
    .inputFluids(Fluid.of("gtceu:distilled_water", 100))
    .itemOutputs("gtceu:red_steel_ingot")
    .duration(250)
    .EUt(480);


  event.recipes.gtceu.alloy_smelter("tombac_ingot_1")
    .itemInputs("4x minecraft:copper_ingot", "gtceu:zinc_ingot")
    .itemOutputs("5x coregregation:tombac_ingot")
    .duration(200)
    .EUt(16)
  event.recipes.gtceu.alloy_smelter("tombac_ingot_2")
    .itemInputs("4x minecraft:copper_ingot", "gtceu:zinc_dust")
    .itemOutputs("5x coregregation:tombac_ingot")
    .duration(200)
    .EUt(16)
  event.recipes.gtceu.alloy_smelter("tombac_ingot_3")
    .itemInputs("4x gtceu:copper_dust", "gtceu:zinc_ingot")
    .itemOutputs("5x coregregation:tombac_ingot")
    .duration(200)
    .EUt(16)
  event.recipes.gtceu.alloy_smelter("tombac_ingot_4")
    .itemInputs("4x gtceu:copper_dust", "gtceu:zinc_dust")
    .itemOutputs("5x coregregation:tombac_ingot")
    .duration(200)
    .EUt(16)
  event.recipes.gtceu.alloy_smelter("tombac_ingot_5")
    .itemInputs("4x minecraft:copper_ingot", "gtceu:zinc_dust")
    .itemOutputs("5x coregregation:tombac_ingot")
    .duration(200)
    .EUt(16)

  event.recipes.gtceu.mixer("tombac_dust")
    .itemInputs("4x gtceu:copper_dust", "gtceu:zinc_dust")
    .itemOutputs("5x coregregation:tombac_dust")
    .duration(400)
    .EUt(7)



//tcon


	Color.DYE.forEach(color => {

    event.shaped(
        Item.of(`tconstruct:${color}_clear_stained_glass_pane`, 2),
            [
            '   ',
            'SG ',
            '   '
            ], {
        S: "#forge:tools/saws",
        G: `tconstruct:${color}_clear_stained_glass`
    })


  
    

    event.recipes.gtceu.chemical_bath(`clear_${color}_glass`)
        .itemInputs("tconstruct:clear_glass")
        .inputFluids(Fluid.of(`gtceu:${color}_dye`, 18))
        .itemOutputs(`tconstruct:${color}_clear_stained_glass`)
        .duration(20)
        .EUt(7)
        .category(GTRecipeCategories.CHEM_DYES)

    event.recipes.gtceu.chemical_bath(`clear_${color}_glass_pane`)
        .itemInputs("tconstruct:clear_glass_pane")
        .inputFluids(Fluid.of(`gtceu:${color}_dye`, 18))
        .itemOutputs(`tconstruct:${color}_clear_stained_glass_pane`)
        .duration(20)
        .EUt(7)
        .category(GTRecipeCategories.CHEM_DYES)

    event.recipes.gtceu.cutter(`more_clear_${color}_glass_pane_water`)
        .itemInputs(`3x tconstruct:${color}_clear_stained_glass_pane`)
        .inputFluids(Fluid.of("minecraft:water", 4))
        .itemOutputs(`8x tconstruct:${color}_clear_stained_glass_pane`)
        .duration(40)
        .EUt(7)
    event.recipes.gtceu.cutter(`more_clear_${color}_glass_pane_dwater`)
        .itemInputs(`3x tconstruct:${color}_clear_stained_glass_pane`)
        .inputFluids(Fluid.of("gtceu:distilled_water", 3))
        .itemOutputs(`8x tconstruct:${color}_clear_stained_glass_pane`)
        .duration(30)
        .EUt(7)
    event.recipes.gtceu.cutter(`more_clear_${color}_glass_pane_lubricant`)
        .itemInputs(`3x tconstruct:${color}_clear_stained_glass_pane`)
        .inputFluids(Fluid.of("gtceu:lubricant", 1))
        .itemOutputs(`8x tconstruct:${color}_clear_stained_glass_pane`)
        .duration(20)
        .EUt(7)
    })

    event.recipes.gtceu.cutter("more_clear_glass_pane_water")
        .itemInputs("3x tconstruct:clear_glass_pane")
        .inputFluids(Fluid.of("minecraft:water", 4))
        .itemOutputs("8x tconstruct:clear_glass_pane")
        .duration(40)
        .EUt(7)
    event.recipes.gtceu.cutter("more_clear_glass_pane_dwater")
        .itemInputs("3x tconstruct:clear_glass_pane")
        .inputFluids(Fluid.of("gtceu:distilled_water", 3))
        .itemOutputs("8x tconstruct:clear_glass_pane")
        .duration(30)
        .EUt(7)
    event.recipes.gtceu.cutter("more_clear_glass_pane_lubricant")
        .itemInputs("3x tconstruct:clear_glass_pane")
        .inputFluids(Fluid.of("gtceu:lubricant", 1))
        .itemOutputs("8x tconstruct:clear_glass_pane")
        .duration(20)
        .EUt(7)

    event.recipes.gtceu.cutter("more_soul_glass_pane_water")
        .itemInputs("3x tconstruct:soul_glass_pane")
        .inputFluids(Fluid.of("minecraft:water", 4))
        .itemOutputs("8x tconstruct:soul_glass_pane")
        .duration(40)
        .EUt(7)
    event.recipes.gtceu.cutter("more_soul_glass_pane_dwater")
        .itemInputs("3x tconstruct:soul_glass_pane")
        .inputFluids(Fluid.of("gtceu:distilled_water", 3))
        .itemOutputs("8x tconstruct:soul_glass_pane")
        .duration(30)
        .EUt(7)
    event.recipes.gtceu.cutter("more_soul_glass_pane_lubricant")
        .itemInputs("3x tconstruct:soul_glass_pane")
        .inputFluids(Fluid.of("gtceu:lubricant", 1))
        .itemOutputs("8x tconstruct:soul_glass_pane")
        .duration(20)
        .EUt(7)

    event.recipes.gtceu.cutter("more_obsidian_pane_water")
        .itemInputs("3x minecraft:obsidian")
        .inputFluids(Fluid.of("minecraft:water", 4))
        .itemOutputs("8x tconstruct:obsidian_pane")
        .duration(40)
        .EUt(7)
    event.recipes.gtceu.cutter("more_obsidian_pane_dwater")
        .itemInputs("3x minecraft:obsidian")
        .inputFluids(Fluid.of("gtceu:distilled_water", 3))
        .itemOutputs("8x tconstruct:obsidian_pane")
        .duration(30)
        .EUt(7)
    event.recipes.gtceu.cutter("more_obsidian_pane_lubricant")
        .itemInputs("3x minecraft:obsidian")
        .inputFluids(Fluid.of("gtceu:lubricant", 1))
        .itemOutputs("8x tconstruct:obsidian_pane")
        .duration(20)
        .EUt(7)



    event.recipes.gtceu.cutter("glass_plate_water")
        .itemInputs("#forge:glass_panes")
        .inputFluids(Fluid.of("minecraft:water", 4))
        .itemOutputs("2x gtceu:glass_plate")
        .duration(20 * 4)
        .EUt(7)
    event.recipes.gtceu.cutter("glass_plate_distilled_water")
        .itemInputs("#forge:glass_panes")
        .inputFluids(Fluid.of("gtceu:distilled_water", 3))
        .itemOutputs("2x gtceu:glass_plate")
        .duration(20 * 3.75)
        .EUt(7)
    event.recipes.gtceu.cutter("glass_plate_lubricant")
        .itemInputs("#forge:glass_panes")
        .inputFluids(Fluid.of("gtceu:lubricant", 1))
        .itemOutputs("2x gtceu:glass_plate")
        .duration(20 * 2.5)
        .EUt(7)



event.recipes.gtceu.assembler("netherite_item_frame")
    .itemInputs("2x minecraft:string", "gtceu:stainless_steel_ring", "tconstruct:obsidian_pane", "6x gtceu:netherite_rod")
    .itemOutputs("tconstruct:netherite_item_frame")
    .EUt(1920)
    .duration(5 * 20)




    event.recipes.gtceu.assembler("gold_bars_assembler")
        .itemInputs("3x gtceu:gold_rod")
        .itemOutputs("4x tconstruct:gold_bars")
        .circuit(3)
        .duration(300)
        .EUt(4)
    event.recipes.gtceu.assembler("clear_item_frame_assembler")
        .itemInputs("8x gtceu:iron_rod", "tconstruct:clear_glass_pane")
        .itemOutputs("tconstruct:clear_item_frame")
        .duration(100)
        .EUt(4)
    event.recipes.gtceu.assembler("bamboo_armor_stand_assembler")
        .itemInputs("2x gtceu:wood_plate", "#minecraft:wooden_pressure_plates", "2x minecraft:bamboo")
        .itemOutputs("tconstruct:bamboo_armor_stand")
        .duration(100)
        .EUt(4)
    event.recipes.gtceu.assembler("clear_armor_stand_assembler")
        .itemInputs("2x tconstruct:clear_glass_pane", "2x gtceu:iron_rod", "create:framed_glass_trapdoor")
        .itemOutputs("tconstruct:clear_armor_stand")
        .duration(100)
        .EUt(4)
    event.recipes.gtceu.assembler("bone_armor_stand_assembler")
        .itemInputs("2x gtceu:iron_plate", "2x minecraft:bone", "minecraft:polished_blackstone_pressure_plate")
        .itemOutputs("tconstruct:bone_armor_stand")
        .duration(100)
        .EUt(4)
    event.recipes.gtceu.assembler("necrotic_bone_armor_stand_assembler")
        .itemInputs("2x gtceu:iron_plate", "2x tconstruct:necrotic_bone", "minecraft:polished_blackstone_pressure_plate")
        .itemOutputs("tconstruct:necrotic_bone_armor_stand")
        .duration(100)
        .EUt(4)






event.recipes.gtceu
    .chemical_reactor("jeweled_apple")
    .itemInputs("8x minecraft:diamond", "minecraft:apple")
    .itemOutputs("tconstruct:jeweled_apple")
    .duration(1000)
    .EUt(30);
event.recipes.gtceu
    .fluid_solidifier("glass")
    .notConsumable("gtceu:block_casting_mold")
    .inputFluids(Fluid.of("gtceu:glass", 1296))
    .itemOutputs("minecraft:glass")
    .duration(12)
    .EUt(4);
event.recipes.gtceu
    .alloy_smelter("glasssmelter")
    .notConsumable("gtceu:block_casting_mold")
    .itemInputs("9x gtceu:glass_dust")
    .itemOutputs("minecraft:glass")
    .duration(120)
    .EUt(16);
event.recipes.gtceu
    .chemical_reactor("soul_glass")
    .itemInputs("#forge:glass")
    .inputFluids(Fluid.of("tconstruct:liquid_soul", 1152))
    .itemOutputs("tconstruct:soul_glass")
    .duration(100)
    .EUt(30);
event.recipes.gtceu
    .compressor("earthslime_crystal_in")
    .itemInputs("4x tconstruct:earth_slime_crystal")
    .itemOutputs("tconstruct:earth_slime_crystal_block")
    .duration(140)
    .EUt(2);
event.recipes.gtceu
    .forge_hammer("earthslime_crystal_out")
    .itemOutputs("4x tconstruct:earth_slime_crystal")
    .itemInputs("tconstruct:earth_slime_crystal_block")
    .duration(140)
    .EUt(2);
event.recipes.gtceu
    .compressor("ichorslime_crystal_in")
    .itemInputs("4x tconstruct:ichor_slime_crystal")
    .itemOutputs("tconstruct:ichor_slime_crystal_block")
    .duration(140)
    .EUt(2);
event.recipes.gtceu
    .forge_hammer("ichorslime_crystal_out")
    .itemOutputs("4x tconstruct:ichor_slime_crystal")
    .itemInputs("tconstruct:ichor_slime_crystal_block")
    .duration(140)
    .EUt(2);
event.recipes.gtceu
    .compressor("enderslime_crystal_in")
    .itemInputs("4x tconstruct:ender_slime_crystal")
    .itemOutputs("tconstruct:ender_slime_crystal_block")
    .duration(140)
    .EUt(2);
event.recipes.gtceu
    .forge_hammer("enderslime_crystal_out")
    .itemOutputs("4x tconstruct:ender_slime_crystal")
    .itemInputs("tconstruct:ender_slime_crystal_block")
    .duration(140)
    .EUt(2);

//sopbackpacks


event.recipes.gtceu
    .assembler("feed_upgrade_advanced")
    .itemOutputs('sophisticatedbackpacks:advanced_feeding_upgrade')
    .itemInputs("sophisticatedbackpacks:feeding_upgrade", "8x gtceu:tungsten_steel_screw", "2x gtceu:iv_robot_arm",'2x gtceu:tungsten_steel_gear', '2x gtceu:small_tungsten_steel_gear', '2x #gtceu:circuits/iv')
        .inputFluids(Fluid.of("gtceu:soldering_alloy", 144  ))
    .duration(3000)
    .EUt(4096);

event.recipes.gtceu
    .assembler("netherite_backpack")
    .itemOutputs("sophisticatedbackpacks:netherite_backpack")
    .itemInputs("sophisticatedbackpacks:diamond_backpack", "4x gtceu:double_netherite_plate", "2x gtceu:titanium_screw", "gtceu:titanium_ring")
    .duration(40 * 20)
    .EUt(1928);

event.recipes.gtceu
    .assembler("inception_upgrade")
    .itemOutputs("sophisticatedbackpacks:inception_upgrade")
    .itemInputs("sophisticatedbackpacks:upgrade_base", "8x gtceu:tungsten_steel_screw", '#gtceu:circuits/iv', "4x gtceu:double_tungsten_steel_plate", "gtceu:iv_field_generator", "gtceu:quantum_star",'2x gtceu:tungsten_steel_gear', '2x gtceu:small_tungsten_steel_gear'
)
        .inputFluids(Fluid.of("gtceu:soldering_alloy", 576  ))
    .duration(3000)
    .EUt(4096);
event.recipes.gtceu
    .assembler("stack_upgrade_iv")
    .itemOutputs('sophisticatedbackpacks:stack_upgrade_tier_3')
    .itemInputs('sophisticatedbackpacks:stack_upgrade_tier_2', "8x gtceu:tungsten_steel_screw",  "2x gtceu:iv_electric_piston", '2x #gtceu:circuits/iv')
        .inputFluids(Fluid.of("gtceu:soldering_alloy", 144  ))
    .duration(3000)
    .EUt(4096);
    event.recipes.gtceu
    .assembler("tool_upgrade_ev")
    .itemOutputs('sophisticatedbackpacks:advanced_tool_swapper_upgrade')
    .itemInputs('sophisticatedbackpacks:tool_swapper_upgrade', "4x gtceu:titanium_screw",  "2x gtceu:ev_robot_arm", '2x #gtceu:circuits/ev', '2x gtceu:small_titanium_gear')
    .inputFluids(Fluid.of("gtceu:soldering_alloy", 144  ))
    .duration(3000)
    .EUt(1928);

    //kubejs(not anymore)
    event.recipes.gtceu
    .laser_engraver("ddp")
    .itemOutputs("coregregation:double_diamond_plate")
    .itemInputs("2x gtceu:diamond_plate")
    .notConsumable('#forge:lenses/white')
    .duration(600)
    .EUt(120);

    event.recipes.gtceu
    .laser_engraver("dep")
    .itemOutputs("coregregation:double_emerald_plate")
    .itemInputs("2x gtceu:emerald_plate")
    .notConsumable('#forge:lenses/white')
    .duration(600)
    .EUt(240);

//ironfurnaces
event.recipes.gtceu.assembler("copper_furnace")
    .itemInputs("minecraft:furnace", "2x gtceu:double_copper_plate")
    .inputFluids(Fluid.of("gtceu:wrought_iron", 16))
    .itemOutputs("ironfurnaces:copper_furnace")
    .circuit(1)
    .EUt(30)
    .duration(100)

event.recipes.gtceu.assembler("iron_furnace")
    .itemInputs("ironfurnaces:copper_furnace", "2x gtceu:double_iron_plate")
    .inputFluids(Fluid.of("coregregation:andesite_alloy", 16))
    .itemOutputs("ironfurnaces:iron_furnace")
    .circuit(1)
    .EUt(30)
    .duration(100)
event.recipes.gtceu.assembler("iron_furnace_2")
    .itemInputs("minecraft:furnace", "2x gtceu:double_copper_plate", "2x gtceu:double_iron_plate")
    .inputFluids(Fluid.of("coregregation:andesite_alloy", 16))
    .itemOutputs("ironfurnaces:iron_furnace")
    .circuit(2)
    .EUt(120)
    .duration(7.5 * 20)

event.recipes.gtceu.assembler("gold_furnace")
    .itemInputs("ironfurnaces:iron_furnace", "2x gtceu:double_gold_plate")
    .inputFluids(Fluid.of("gtceu:steel", 16))
    .itemOutputs("ironfurnaces:gold_furnace")
    .circuit(1)
    .EUt(30)
    .duration(100)
event.recipes.gtceu.assembler("gold_furnace_2")
    .itemInputs("ironfurnaces:copper_furnace", "2x gtceu:double_iron_plate", "2x gtceu:double_gold_plate")
    .inputFluids(Fluid.of("gtceu:steel", 16))
    .itemOutputs("ironfurnaces:gold_furnace")
    .circuit(2)
    .EUt(120)
    .duration(7.5 * 20)

event.recipes.gtceu.assembler("silver_furnace")
    .itemInputs("ironfurnaces:iron_furnace", "2x gtceu:double_silver_plate")
    .inputFluids(Fluid.of("gtceu:lead", 16))
    .itemOutputs("ironfurnaces:silver_furnace")
    .circuit(1)
    .EUt(30)
    .duration(100)
event.recipes.gtceu.assembler("silver_furnace_2")
    .itemInputs("ironfurnaces:copper_furnace", "2x gtceu:double_iron_plate", "2x gtceu:double_silver_plate")
    .inputFluids(Fluid.of("gtceu:lead", 16))
    .itemOutputs("ironfurnaces:silver_furnace")
    .circuit(2)
    .EUt(120)
    .duration(7.5 * 20)


event.recipes.gtceu.assembler("diamond_furnace")
    .itemInputs("ironfurnaces:gold_furnace", "2x coregregation:double_diamond_plate")
    .inputFluids(Fluid.of("gtceu:aluminium", 16))
    .itemOutputs("ironfurnaces:diamond_furnace")
    .circuit(1)
    .EUt(120)
    .duration(7.5 * 20)
event.recipes.gtceu.assembler("diamond_furnace_2")
    .itemInputs("ironfurnaces:iron_furnace", "2x gtceu:double_gold_plate", "2x coregregation:double_diamond_plate")
    .inputFluids(Fluid.of("gtceu:aluminium", 16))
    .itemOutputs("ironfurnaces:diamond_furnace")
    .circuit(2)
    .EUt(480)
    .duration(10 * 20)

event.recipes.gtceu.assembler("emerald_furnace")
    .itemInputs("ironfurnaces:diamond_furnace", "2x coregregation:double_emerald_plate")
    .inputFluids(Fluid.of("gtceu:stainless_steel", 16))
    .itemOutputs("ironfurnaces:emerald_furnace")
    .circuit(1)
    .EUt(120)
    .duration(10 * 20)
event.recipes.gtceu.assembler("emerald_furnace_2")
    .itemInputs("ironfurnaces:gold_furnace", "2x coregregation:double_diamond_plate", "2x coregregation:double_emerald_plate")
    .inputFluids(Fluid.of("gtceu:stainless_steel", 16))
    .itemOutputs("ironfurnaces:emerald_furnace")
    .circuit(2)
    .EUt(480)
    .duration(12.5 * 20)

event.recipes.gtceu.assembler("obsidian_furnace")
    .itemInputs("ironfurnaces:emerald_furnace", "2x gtceu:dense_obsidian_plate")
    .inputFluids(Fluid.of("gtceu:stainless_steel", 16))
    .itemOutputs("ironfurnaces:obsidian_furnace")
    .circuit(1)
    .EUt(480)
    .duration(12.5 * 20)
event.recipes.gtceu.assembler("obsidian_furnace_2")
    .itemInputs("ironfurnaces:diamond_furnace", "2x coregregation:double_emerald_plate", "2x gtceu:dense_obsidian_plate")
    .inputFluids(Fluid.of("gtceu:stainless_steel", 16))
    .itemOutputs("ironfurnaces:obsidian_furnace")
    .circuit(2)
    .EUt(1920)
    .duration(15 * 20)    

event.recipes.gtceu.assembler("netherite_furnace_cheap")
    .itemInputs("ironfurnaces:obsidian_furnace", "2x gtceu:double_netherite_plate")
    .inputFluids(Fluid.of("gtceu:titanium", 16))
    .itemOutputs("ironfurnaces:netherite_furnace")
    .circuit(1)
    .EUt(6780)
    .duration(15 * 20)
event.recipes.gtceu.assembler("netherite_furnace_cheap_2")
    .itemInputs("ironfurnaces:emerald_furnace", "2x gtceu:dense_obsidian_plate", "2x gtceu:double_netherite_plate")
    .inputFluids(Fluid.of("gtceu:titanium", 16))
    .itemOutputs("ironfurnaces:netherite_furnace")
    .circuit(2)
    .EUt(30720)
    .duration(30 * 20)   



event.recipes.gtceu.assembler("upgrade_copper")
    .itemInputs("2x gtceu:double_copper_plate", "minecraft:stone")
    .inputFluids(Fluid.of("gtceu:wrought_iron", 16))
    .itemOutputs("ironfurnaces:upgrade_copper")
    .circuit(1)
    .EUt(30)
    .duration(100)

event.recipes.gtceu.assembler("upgrade_iron2")
    .itemInputs("2x gtceu:double_iron_plate", "gtceu:copper_plate")
    .inputFluids(Fluid.of("coregregation:andesite_alloy", 16))
    .itemOutputs("ironfurnaces:upgrade_iron2")
    .circuit(2)
    .EUt(120)
    .duration(7.5 * 20)

event.recipes.gtceu.assembler("upgrade_iron")
    .itemInputs("2x gtceu:double_iron_plate", "minecraft:stone")
    .inputFluids(Fluid.of("coregregation:andesite_alloy", 16))
    .itemOutputs("ironfurnaces:upgrade_iron")
    .circuit(1)
    .EUt(30)
    .duration(100)

event.recipes.gtceu.assembler("upgrade_silver2")
    .itemInputs("2x gtceu:double_silver_plate", "gtceu:iron_plate")
    .inputFluids(Fluid.of("gtceu:steel", 16))
    .itemOutputs("ironfurnaces:upgrade_silver2")
    .circuit(2)
    .EUt(120)
    .duration(7.5 * 20)

event.recipes.gtceu.assembler("upgrade_gold")
    .itemInputs("2x gtceu:double_gold_plate", "gtceu:iron_plate")
    .inputFluids(Fluid.of("gtceu:steel", 16))
    .itemOutputs("ironfurnaces:upgrade_gold")
    .circuit(1)
    .EUt(30)
    .duration(100)

event.recipes.gtceu.assembler("upgrade_gold2")
    .itemInputs("2x gtceu:double_gold_plate", "gtceu:silver_plate")
    .inputFluids(Fluid.of("gtceu:steel", 16))
    .itemOutputs("ironfurnaces:upgrade_gold2")
    .circuit(2)
    .EUt(120)
    .duration(7.5 * 20)

event.recipes.gtceu.assembler("upgrade_diamond")
    .itemInputs("2x coregregation:double_diamond_plate", "gtceu:gold_plate")
    .inputFluids(Fluid.of("gtceu:aluminium", 16))
    .itemOutputs("ironfurnaces:upgrade_diamond")
    .circuit(1)
    .EUt(120)
    .duration(7.5 * 20)

event.recipes.gtceu.assembler("upgrade_emerald")
    .itemInputs("2x coregregation:double_emerald_plate", "gtceu:diamond_plate")
    .inputFluids(Fluid.of("gtceu:stainless_steel", 16))
    .itemOutputs("ironfurnaces:upgrade_emerald")
    .circuit(1)
    .EUt(480)
    .duration(10 * 20)

event.recipes.gtceu.assembler("upgrade_obsidian")
    .itemInputs("2x gtceu:dense_obsidian_plate", "gtceu:emerald_plate")
    .inputFluids(Fluid.of("gtceu:stainless_steel", 16))
    .itemOutputs("ironfurnaces:upgrade_obsidian")
    .circuit(1)
    .EUt(480)
    .duration(10 * 20)

event.recipes.gtceu.assembler("upgrade_netherite")
    .itemInputs("2x gtceu:double_netherite_plate", "gtceu:obsidian_plate")
    .inputFluids(Fluid.of("gtceu:titanium", 16))
    .itemOutputs("ironfurnaces:upgrade_netherite")
    .circuit(1)
    .EUt(6780)
    .duration(15 * 20)




event.recipes.gtceu
    .assembler("netherite_furnace")
    .itemInputs("ironfurnaces:obsidian_furnace", "4x gtceu:double_netherite_plate")
    .inputFluids(Fluid.of("gtceu:titanium", 32))
    .itemOutputs("ironfurnaces:netherite_furnace")
    .duration(3000)
    .EUt(2000);
event.recipes.gtceu
    .assembler("netherite_upgrade")
    .itemOutputs("ironfurnaces:upgrade_netherite")
    .itemInputs("gtceu:obsidian_plate", "4x gtceu:double_netherite_plate")
    .inputFluids(Fluid.of("gtceu:titanium", 32))
    .duration(3000)
    .EUt(2000);



//metalbarrels

event.recipes.gtceu.assembler("copper_barrel_metalbarrels")
    .itemInputs("#chipped:barrel", "3x gtceu:double_copper_plate")
    .inputFluids(Fluid.of("gtceu:wrought_iron", 16))
    .itemOutputs("metalbarrels:copper_barrel")
    .circuit(1)
    .EUt(30)
    .duration(100)

event.recipes.gtceu.assembler("iron_barrel_metalbarrels")
    .itemInputs("metalbarrels:copper_barrel", "3x gtceu:double_iron_plate")
    .inputFluids(Fluid.of("coregregation:andesite_alloy", 16))
    .itemOutputs("metalbarrels:iron_barrel")
    .circuit(1)
    .EUt(30)
    .duration(100)

event.recipes.gtceu.assembler("iron_barrel_2_metalbarrels")
    .itemInputs("#chipped:barrel", "3x gtceu:double_copper_plate", "3x gtceu:double_iron_plate")
    .inputFluids(Fluid.of("coregregation:andesite_alloy", 16))
    .itemOutputs("metalbarrels:iron_barrel")
    .circuit(2)
    .EUt(120)
    .duration(7.5 * 20)

event.recipes.gtceu.assembler("gold_barrel_metalbarrels")
    .itemInputs("metalbarrels:iron_barrel", "3x gtceu:double_gold_plate")
    .inputFluids(Fluid.of("gtceu:steel", 16))
    .itemOutputs("metalbarrels:gold_barrel")
    .circuit(1)
    .EUt(30)
    .duration(100)

event.recipes.gtceu.assembler("gold_barrel_2_metalbarrels")
    .itemInputs("metalbarrels:copper_barrel", "3x gtceu:double_iron_plate", "3x gtceu:double_gold_plate")
    .inputFluids(Fluid.of("gtceu:steel", 16))
    .itemOutputs("metalbarrels:gold_barrel")
    .circuit(2)
    .EUt(120)
    .duration(7.5 * 20)

event.recipes.gtceu.assembler("diamond_barrel_metalbarrels")
    .itemInputs("metalbarrels:gold_barrel", "3x coregregation:double_diamond_plate")
    .inputFluids(Fluid.of("gtceu:aluminium", 16))
    .itemOutputs("metalbarrels:diamond_barrel")
    .circuit(1)
    .EUt(120)
    .duration(7.5 * 20)

event.recipes.gtceu.assembler("diamond_barrel_2_metalbarrels")
    .itemInputs("metalbarrels:iron_barrel", "3x gtceu:double_gold_plate", "3x coregregation:double_diamond_plate")
    .inputFluids(Fluid.of("gtceu:aluminium", 16))
    .itemOutputs("metalbarrels:diamond_barrel")
    .circuit(2)
    .EUt(480)
    .duration(10 * 20)

event.recipes.gtceu.assembler("obsidian_barrel_metalbarrels")
    .itemInputs("metalbarrels:diamond_barrel", "gtceu:dense_obsidian_plate")
    .inputFluids(Fluid.of("gtceu:stainless_steel", 16))
    .itemOutputs("metalbarrels:obsidian_barrel")
    .circuit(1)
    .EUt(480)
    .duration(10 * 20)

event.recipes.gtceu.assembler("obsidian_barrel_2_metalbarrels")
    .itemInputs("metalbarrels:gold_barrel", "3x coregregation:double_diamond_plate", "gtceu:dense_obsidian_plate")
    .inputFluids(Fluid.of("gtceu:stainless_steel", 16))
    .itemOutputs("metalbarrels:obsidian_barrel")
    .circuit(2)
    .EUt(1928)
    .duration(12.5 * 20)

event.recipes.gtceu.assembler("netherite_barrel_cheap")
    .itemInputs("metalbarrels:obsidian_barrel", "3x gtceu:double_netherite_plate")
    .inputFluids(Fluid.of("gtceu:titanium", 16))
    .itemOutputs("metalbarrels:netherite_barrel")
    .circuit(1)
    .EUt(7680)
    .duration(20 * 20)

event.recipes.gtceu.assembler("netherite_barrel_cheap_2")
    .itemInputs("metalbarrels:diamond_barrel", "gtceu:dense_obsidian_plate", "3x gtceu:double_netherite_plate")
    .inputFluids(Fluid.of("gtceu:titanium", 16))
    .itemOutputs("metalbarrels:netherite_barrel")
    .circuit(2)
    .EUt(32760)
    .duration(25 * 20)


const tiers = [
    'lv',
    'mv',
    'hv',
    'ev',
    'iv',
    'luv',
    'zpm',
    'uv',
    'uhv',
    'uev',
    'uiv',
    'uxv',
    'max'
]







event.recipes.gtceu.assembler("wood_to_copper_metalbarrels")
    .itemInputs("2x gtceu:double_copper_plate", "gtceu:wood_plate")
    .inputFluids(Fluid.of("gtceu:wrought_iron", 16))
    .itemOutputs("metalbarrels:wood_to_copper")
    .EUt(30)
    .duration(5 * 20)

event.recipes.gtceu.assembler("wood_to_iron_metalbarrels")
    .itemInputs("2x gtceu:double_iron_plate", "gtceu:wood_plate")
    .inputFluids(Fluid.of("coregregation:andesite_alloy", 16))
    .itemOutputs("metalbarrels:wood_to_iron")
    .EUt(30)
    .duration(5 * 20)

event.recipes.gtceu.assembler("copper_to_iron_metalbarrels")
    .itemInputs("2x gtceu:double_iron_plate", "gtceu:copper_plate")
    .inputFluids(Fluid.of("coregregation:andesite_alloy", 16))
    .itemOutputs("metalbarrels:copper_to_iron")
    .EUt(30)
    .duration(5 * 20)

event.recipes.gtceu.assembler("iron_to_gold_metalbarrelsss")
    .itemInputs("2x gtceu:double_gold_plate", "gtceu:iron_plate")
    .inputFluids(Fluid.of("gtceu:steel", 16))
    .itemOutputs("metalbarrels:iron_to_gold")
    .EUt(30)
    .duration(5 * 20)

event.recipes.gtceu.assembler("gold_to_diamond_metalbarrels")
    .itemInputs("2x coregregation:double_diamond_plate", "gtceu:gold_plate")
    .inputFluids(Fluid.of("gtceu:aluminium", 16))
    .itemOutputs("metalbarrels:gold_to_diamond")
    .EUt(120)
    .duration(7.5 * 20)

event.recipes.gtceu.assembler("diamond_to_obsidian_metalbarrels")
    .itemInputs("2x gtceu:dense_obsidian_plate", "gtceu:diamond_plate")
    .inputFluids(Fluid.of("gtceu:stainless_steel", 16))
    .itemOutputs("metalbarrels:diamond_to_obsidian")
    .EUt(480)
    .duration(10 * 20)






event.recipes.gtceu
    .assembler("netherite_barelll")
    .itemOutputs("metalbarrels:netherite_barrel")
    .itemInputs("metalbarrels:obsidian_barrel", "4x gtceu:double_netherite_plate", "2x gtceu:netherite_plate")
    .inputFluids(Fluid.of("gtceu:titanium", 32))
    .duration(25 * 20)
    .EUt(2000);
event.recipes.gtceu
    .assembler("netherite_barel_upgrade")
    .itemOutputs('metalbarrels:obsidian_to_netherite')
    .itemInputs("gtceu:obsidian_plate", "4x gtceu:double_netherite_plate", "2x gtceu:netherite_plate")
    .inputFluids(Fluid.of("gtceu:titanium", 32))
    .duration(25 * 20)
    .EUt(2000);


//ironchests
event.recipes.gtceu.assembler("copper_chest")
    .itemInputs("minecraft:chest", "2x gtceu:double_copper_plate")
    .inputFluids(Fluid.of("gtceu:wrought_iron", 16))
    .itemOutputs("ironchest:copper_chest")
    .circuit(1)
    .EUt(30)
    .duration(100)

event.recipes.gtceu.assembler("iron_chest")
    .itemInputs("ironchest:copper_chest", "2x gtceu:double_iron_plate")
    .inputFluids(Fluid.of("coregregation:andesite_alloy", 16))
    .itemOutputs("ironchest:iron_chest")
    .circuit(1)
    .EUt(30)
    .duration(100)
event.recipes.gtceu.assembler("iron_chest_2")
    .itemInputs("minecraft:chest", "2x gtceu:double_copper_plate", "2x gtceu:double_iron_plate")
    .inputFluids(Fluid.of("coregregation:andesite_alloy", 16))
    .itemOutputs("ironchest:iron_chest")
    .circuit(2)
    .EUt(120)
    .duration(7.5 * 20)

event.recipes.gtceu.assembler("gold_chest")
    .itemInputs("ironchest:iron_chest", "2x gtceu:double_gold_plate")
    .inputFluids(Fluid.of("gtceu:steel", 16))
    .itemOutputs("ironchest:gold_chest")
    .circuit(1)
    .EUt(30)
    .duration(100)
event.recipes.gtceu.assembler("gold_chest_2")
    .itemInputs("ironchest:copper_chest", "2x gtceu:double_iron_plate", "2x gtceu:double_gold_plate")
    .inputFluids(Fluid.of("gtceu:steel", 16))
    .itemOutputs("ironchest:gold_chest")
    .circuit(2)
    .EUt(120)
    .duration(7.5 * 20)

event.recipes.gtceu.assembler("diamond_chest")
    .itemInputs("ironchest:gold_chest", "2x coregregation:double_diamond_plate")
    .inputFluids(Fluid.of("gtceu:aluminium", 16))
    .itemOutputs("ironchest:diamond_chest")
    .circuit(1)
    .EUt(120)
    .duration(7.5 * 20)
event.recipes.gtceu.assembler("diamond_chest_2")
    .itemInputs("ironchest:iron_chest", "2x gtceu:double_gold_plate", "2x coregregation:double_diamond_plate")
    .inputFluids(Fluid.of("gtceu:aluminium", 16))
    .itemOutputs("ironchest:diamond_chest")
    .circuit(2)
    .EUt(480)
    .duration(10 * 20)

event.recipes.gtceu.assembler("obsidian_chest")
    .itemInputs("ironchest:diamond_chest", "2x gtceu:dense_obsidian_plate")
    .inputFluids(Fluid.of("gtceu:stainless_steel", 16))
    .itemOutputs("ironchest:obsidian_chest")
    .circuit(1)
    .EUt(480)
    .duration(10 * 20)
event.recipes.gtceu.assembler("obsidian_chest_2")
    .itemInputs("ironchest:gold_chest", "2x coregregation:double_diamond_plate", "2x gtceu:dense_obsidian_plate")
    .inputFluids(Fluid.of("gtceu:stainless_steel", 16))
    .itemOutputs("ironchest:obsidian_chest")
    .circuit(2)
    .EUt(1928)
    .duration(12.5 * 20)



event.recipes.gtceu.assembler("wood_to_copper")
    .itemInputs("2x gtceu:double_copper_plate", "gtceu:wood_plate")
    .inputFluids(Fluid.of("gtceu:wrought_iron", 16))
    .itemOutputs("ironchest:wood_to_copper_chest_upgrade")
    .EUt(30)
    .duration(5 * 20)
 
event.recipes.gtceu.assembler("wood_to_iron")
    .itemInputs("2x gtceu:double_iron_plate", "gtceu:wood_plate")
    .inputFluids(Fluid.of("coregregation:andesite_alloy", 16))
    .itemOutputs("ironchest:wood_to_iron_chest_upgrade")
    .EUt(30)
    .duration(5 * 20)
event.recipes.gtceu.assembler("iron_to_copper")
    .itemInputs("2x gtceu:double_iron_plate", "gtceu:copper_plate")
    .inputFluids(Fluid.of("coregregation:andesite_alloy", 16))
    .itemOutputs("ironchest:copper_to_iron_chest_upgrade")
    .EUt(30)
    .duration(5 * 20)

event.recipes.gtceu.assembler("iron_to_gold")
    .itemInputs("2x gtceu:double_gold_plate", "gtceu:iron_plate")
    .inputFluids(Fluid.of("gtceu:steel", 16))
    .itemOutputs("ironchest:iron_to_gold_chest_upgrade")
    .EUt(30)
    .duration(5 * 20)

event.recipes.gtceu.assembler("gold_to_diamond")
    .itemInputs("2x coregregation:double_diamond_plate", "gtceu:gold_plate")
    .inputFluids(Fluid.of("gtceu:aluminium", 16))
    .itemOutputs("ironchest:gold_to_diamond_chest_upgrade")
    .EUt(120)
    .duration(7.5 * 20)

event.recipes.gtceu.assembler("diamond_to_obsidian")
    .itemInputs("2x gtceu:dense_obsidian_plate", "gtceu:diamond_plate")
    .inputFluids(Fluid.of("gtceu:stainless_steel", 16))
    .itemOutputs("ironchest:diamond_to_obsidian_chest_upgrade")
    .EUt(480)
    .duration(10 * 20)
event.recipes.gtceu.assembler("diamond_to_crystal")
    .itemInputs("2x gtceu:glass_plate", "gtceu:diamond_plate")
    .inputFluids(Fluid.of("gtceu:stainless_steel", 16))
    .itemOutputs("ironchest:diamond_to_crystal_chest_upgrade")
    .EUt(480)
    .duration(10 * 20)







//funcstorage
event.recipes.gtceu
    .assembler("ender_drawer")
    .itemOutputs('functionalstorage:ender_drawer')
    .itemInputs('functionalstorage:oak_1', "4x gtceu:titanium_screw",  "ae2:spatial_io_port", '2x #gtceu:circuits/ev', '4x gtceu:dense_obsidian_plate', 'gtceu:ev_sensor', 'gtceu:ev_emitter')
    .inputFluids(Fluid.of("gtceu:soldering_alloy", 144  ))
    .duration(3000)
    .EUt(3152);






  event.recipes.gtceu
    .assembler("drawer_upgrade_ev")
    .itemOutputs('functionalstorage:netherite_upgrade')
    .itemInputs('sophisticatedbackpacks:upgrade_base', "4x gtceu:double_titanium_plate",  "2x gtceu:ev_electric_piston", '2x #gtceu:circuits/ev', '2x gtceu:small_titanium_gear', 'gtceu:netherite_plate')
    .inputFluids(Fluid.of("gtceu:soldering_alloy", 144  ))
    .duration(20 * 20)
    .EUt(1928);




//createbc
event.recipes.gtceu.compressor('sheet_brass')
    .itemInputs('4x gtceu:brass_plate')
    .itemOutputs('3x createbigcannons:big_cartridge_sheet')
    .duration(100)
    .EUt(4);
event.recipes.gtceu.compressor('sheet_brass_copper')
    .itemInputs('6x gtceu:copper_plate')
    .itemOutputs('createbigcannons:big_cartridge_sheet')
    .duration(100)
    .EUt(4);
event.recipes.gtceu.compressor('packed_guncotton')
    .itemInputs('3x createbigcannons:guncotton')
    .itemOutputs('3x createbigcannons:packed_guncotton')
    .duration(100)
    .EUt(4);
event.recipes.gtceu.forge_hammer('cartus_mare')
    .itemInputs('createbigcannons:big_cartridge_sheet')
    .itemOutputs('kubejs:cartridge_case')
    .duration(200)
    .EUt(10);
event.recipes.gtceu.compressor('packed_gunpowder')
    .itemInputs('3x minecraft:gunpowder')
    .itemOutputs('createbigcannons:packed_gunpowder')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.macerator('nitropowder')
    .itemInputs('createbigcannons:hardened_nitro')
    .itemOutputs('createbigcannons:nitropowder')
    .duration(50)
    .EUt(4);       

//create
event.recipes.gtceu.compressor('cardboard_block')
    .itemInputs('9x create:cardboard')
    .itemOutputs('create:cardboard_block')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.compressor('xp_block')
    .itemInputs('9x create:experience_nugget')
    .itemOutputs('create:experience_block')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.forge_hammer('xp_block_forge_hammer')
    .itemInputs('create:experience_block')
    .itemOutputs('9x create:experience_nugget')
    .duration(150)
    .EUt(6);

//archpallete
event.recipes.gtceu.compressor('nether_brass')
    .itemInputs('9x architects_palette:nether_brass_nugget')
    .itemOutputs('architects_palette:nether_brass_ingot')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.alloy_smelter('nether_brass_nugget_to_ingot_alloysmelter')
    .itemInputs('9x architects_palette:nether_brass_nugget')
    .notConsumable("gtceu:ingot_casting_mold")
    .itemOutputs('architects_palette:nether_brass_ingot')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.alloy_smelter('nether_brass_ingot_to_alloysmelter')
    .itemInputs('architects_palette:nether_brass_ingot')
    .notConsumable("gtceu:ingot_casting_mold")
    .itemOutputs('9x architects_palette:nether_brass_nugget')
    .duration(150)
    .EUt(6);

//farmersdelight
event.recipes.gtceu.compressor('carrot_crate')
    .itemInputs('9x minecraft:carrot')
    .itemOutputs('farmersdelight:carrot_crate')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.forge_hammer('carrot_from_crate')
    .itemInputs('farmersdelight:carrot_crate')
    .itemOutputs('9x minecraft:carrot')
    .duration(150)
    .EUt(6);
    event.recipes.gtceu.compressor('potato_crate')
    .itemInputs('9x minecraft:potato')
    .itemOutputs('farmersdelight:potato_crate')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.forge_hammer('potato_from_crate')
    .itemInputs('farmersdelight:potato_crate')
    .itemOutputs('9x minecraft:potato')
    .duration(150)
    .EUt(6);
    event.recipes.gtceu.compressor('beetroot_crate')
    .itemInputs('9x minecraft:beetroot')
    .itemOutputs('farmersdelight:beetroot_crate')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.forge_hammer('beetroot_from_crate')
    .itemInputs('farmersdelight:beetroot_crate')
    .itemOutputs('9x minecraft:beetroot')
    .duration(150)
    .EUt(6);
    event.recipes.gtceu.compressor('cabbage_crate')
    .itemInputs('9x farmersdelight:cabbage')
    .itemOutputs('farmersdelight:cabbage_crate')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.forge_hammer('cabbage_from_crate')
    .itemInputs('farmersdelight:cabbage_crate')
    .itemOutputs('9x farmersdelight:cabbage')
    .duration(150)
    .EUt(6);
    event.recipes.gtceu.compressor('onion_crate')
    .itemInputs('9x farmersdelight:onion')
    .itemOutputs('farmersdelight:onion_crate')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.forge_hammer('onion_from_crate')
    .itemInputs('farmersdelight:onion_crate')
    .itemOutputs('9x farmersdelight:onion')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.compressor('tomato_crate')
    .itemInputs('9x farmersdelight:tomato')
    .itemOutputs('farmersdelight:tomato_crate')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.forge_hammer('tomato_from_crate')
    .itemInputs('farmersdelight:tomato_crate')
    .itemOutputs('9x farmersdelight:tomato')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.compressor('rice_bale')
    .itemInputs('9x farmersdelight:rice_panicle')
    .itemOutputs('farmersdelight:rice_bale')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.forge_hammer('rice_from_bale')
    .itemInputs('farmersdelight:rice_bale')
    .itemOutputs('9x farmersdelight:rice_panicle')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.compressor('rice_bag')
    .itemInputs('9x farmersdelight:rice')
    .itemOutputs('farmersdelight:rice_bag')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.forge_hammer('rice_from_bag')
    .itemInputs('farmersdelight:rice_bag')
    .itemOutputs('9x farmersdelight:rice')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.compressor('straw_bale')
    .itemInputs('9x farmersdelight:straw')
    .itemOutputs('farmersdelight:straw_bale')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.forge_hammer('straw_from_bale')
    .itemInputs('farmersdelight:straw_bale')
    .itemOutputs('9x farmersdelight:straw')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.macerator('corn_flourrrr')
    .itemInputs('culturaldelights:corn_cob')
    .itemOutputs('coregregation:corn_flour')
    .duration(98)
    .EUt(2);
event.recipes.gtceu.compressor('cucumber_crate')
    .itemInputs('9x culturaldelights:cucumber')
    .itemOutputs('culturaldelights:cucumber_crate')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.forge_hammer('cucumber_from_crate')
    .itemInputs('culturaldelights:cucumber_crate')
    .itemOutputs('9x culturaldelights:cucumber')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.compressor('pickle_crate')
    .itemInputs('9x culturaldelights:pickle')
    .itemOutputs('culturaldelights:pickle_crate')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.forge_hammer('pickle_from_crate')
    .itemInputs('culturaldelights:pickle_crate')
    .itemOutputs('9x culturaldelights:pickle')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.compressor('corn_cob_crate')
    .itemInputs('9x culturaldelights:corn_cob')
    .itemOutputs('culturaldelights:corn_cob_crate')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.forge_hammer('corn_cob_from_crate')
    .itemInputs('culturaldelights:corn_cob_crate')
    .itemOutputs('9x culturaldelights:corn_cob')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.compressor('eggplant_crate')
    .itemInputs('9x culturaldelights:eggplant')
    .itemOutputs('culturaldelights:eggplant_crate')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.forge_hammer('eggplant_from_crate')
    .itemInputs('culturaldelights:eggplant_crate')
    .itemOutputs('9x culturaldelights:eggplant')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.compressor('white_eggplant_crate')
    .itemInputs('9x culturaldelights:white_eggplant')
    .itemOutputs('culturaldelights:white_eggplant_crate')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.forge_hammer('white_eggplant_from_crate')
    .itemInputs('culturaldelights:white_eggplant_crate')
    .itemOutputs('9x culturaldelights:white_eggplant')
    .duration(150)
    .EUt(6);

//framedblocks
event.recipes.gtceu.cutter('framed_stone_butdsfsdfsdn')
    .itemInputs('framedblocks:framed_stone_pressure_plate')
    .inputFluids(Fluid.of("minecraft:water", 4))
    .itemOutputs('12x framedblocks:framed_stone_button')
    .duration(90)
    .EUt(8);
event.recipes.gtceu.cutter('framed_big_stone_button')
    .itemInputs('framedblocks:framed_stone_pressure_plate')
    .inputFluids(Fluid.of("minecraft:water", 4))
    .itemOutputs('4x framedblocks:framed_large_stone_button')
    .duration(90)
    .EUt(8);
event.recipes.gtceu.cutter('button')
    .itemInputs('framedblocks:framed_stone_pressure_plate')
    .inputFluids(Fluid.of("minecraft:water", 4))
    .itemOutputs('12x framedblocks:framed_stone_button')
    .duration(90)
    .EUt(8);

//retete pt table (recipes for plates)
event.recipes.gtceu.macerator('double_diamond_plate_to_dust')
    .itemInputs('coregregation:double_diamond_plate')
    .itemOutputs('2x gtceu:diamond_dust')
    .duration(24)
    .EUt(2)
    .category(GTRecipeCategories.MACERATOR_RECYCLING);

event.recipes.gtceu.macerator('double_emerald_plate_to_dust')
    .itemInputs('coregregation:double_emerald_plate')
    .itemOutputs('2x gtceu:emerald_dust')
    .duration(24)
    .category(GTRecipeCategories.MACERATOR_RECYCLING)
    .EUt(2);

//random
event.recipes.gtceu.centrifuge("light_oilsands_dust_separation")
    .itemInputs("coregregation:light_oilsands_dust")
    .outputFluids(Fluid.of("gtceu:oil_light", 2000))
    .chancedOutput("minecraft:sand", 7500, 0)
    .duration(200)
    .EUt(30);

event.recipes.gtceu.centrifuge("centrifuge_limestone_dust")
    .itemInputs("coregregation:limestone_dust")
    .itemOutputs("gtceu:calcium_carbonate_dust")
    .chancedOutput("gtceu:small_bone_dust", 500, 0)
    .duration(160)
    .EUt(30);
event.recipes.gtceu.centrifuge("centrifuge_asurine_dust")
    .itemInputs("coregregation:asurine_dust")
    .itemOutputs("gtceu:basalt_dust")
    .chancedOutput("2x gtceu:small_zinc_dust", 1111, 0)
    .duration(160)
    .EUt(30);
event.recipes.gtceu.centrifuge("centrifuge_scoria_dust")
    .itemInputs("coregregation:scoria_dust")
    .itemOutputs("gtceu:andesite_dust")
    .chancedOutput("2x gtceu:small_silicon_dioxide_dust", 1111, 0)
    .duration(160)
    .EUt(30);
event.recipes.gtceu.centrifuge("centrifuge_scorchia_dust")
    .itemInputs("coregregation:scorchia_dust")
    .itemOutputs("gtceu:andesite_dust")
    .chancedOutput("2x gtceu:small_silicon_dioxide_dust", 1111, 0)
    .duration(160)
    .EUt(30);
event.recipes.gtceu.centrifuge("centrifuge_veridium_dust")
    .itemInputs("coregregation:veridium_dust")
    .itemOutputs("gtceu:olivine_dust")
    .chancedOutput("2x gtceu:small_copper_dust", 1111, 0)
    .duration(160)
    .EUt(30);
event.recipes.gtceu.centrifuge("centrifuge_ochrum_dust")
    .itemInputs("coregregation:ochrum_dust")
    .itemOutputs("gtceu:clay_dust")
    .chancedOutput("2x gtceu:small_yellow_limonite_dust", 1111, 0)
    .duration(160)
    .EUt(30);
event.recipes.gtceu.centrifuge("centrifuge_crimsite_dust")
    .itemInputs("coregregation:crimsite_dust")
    .chancedOutput("gtceu:calcite_dust", 2500, 0)
    .chancedOutput("gtceu:clay_dust", 1111, 0)
    .chancedOutput("2x gtceu:small_iron_dust", 1111, 0)
    .duration(160)
    .EUt(30);

event.recipes.gtceu.alloy_smelter("andesite_alloy_alloying")
    .itemInputs("gtceu:andesite_dust", "9x gtceu:iron_dust")
    .itemOutputs("10x coregregation:andesite_alloy_ingot")
    .duration(220)
    .EUt(16);
event.recipes.gtceu.mixer("andesite_alloy_dust_mixer")
    .itemInputs("gtceu:andesite_dust", "9x gtceu:iron_dust")
    .itemOutputs("10x coregregation:andesite_alloy_dust")
    .duration(200)
    .EUt(7);


event.replaceInput({output: "minecraft:sticky_piston"}, "minecraft:slime_ball", "#forge:slimeballs")
event.replaceInput({input: "gtceu:wood_plate"}, "gtceu:wood_dust", "gtceu:small_wood_dust")

//borninchaos
event.recipes.gtceu.compressor('skull_blockaaaaaaaaaa')
    .itemInputs('4x born_in_chaos_v1:shattered_skull')
    .itemOutputs('born_in_chaos_v1:pile_of_skulls')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.forge_hammer('skull_from_block')
    .itemInputs('born_in_chaos_v1:pile_of_skulls')
   .itemOutputs('4x born_in_chaos_v1:shattered_skull')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.extractor('orange_dye')
    .itemInputs('born_in_chaos_v1:marigolds')
   .itemOutputs('minecraft:orange_dye')
    .duration(400)
    .EUt(2);
event.recipes.gtceu.compressor('diamond_from_shard')
    .itemInputs('9x born_in_chaos_v1:diamond_termite_shard')
    .itemOutputs('minecraft:diamond')
    .duration(150)
    .EUt(6);
event.recipes.gtceu.compressor('blue_ice_from_permashard')
    .itemInputs('4x born_in_chaos_v1:permafrost_shard')
    .itemOutputs('minecraft:blue_ice')
    .duration(150)
    .EUt(6);


    //tacz
event.recipes.gtceu.lathe('small_bored_barrel')
    .itemInputs('crusty_chunks:small_unbored_barrel')
    .itemOutputs('crusty_chunks:small_bored_barrel')
    .duration(150)
    .EUt(12);
event.recipes.gtceu.lathe('medium_bored_barrel')
    .itemInputs('crusty_chunks:medium_unbored_barrel')
    .itemOutputs('crusty_chunks:medium_bored_barrel')
    .duration(150)
    .EUt(12);
event.recipes.gtceu.lathe('large_bored_barrel')
    .itemInputs('crusty_chunks:large_unbored_barrel')
    .itemOutputs('crusty_chunks:large_bored_barrel')
    .duration(150)
    .EUt(12);


});

