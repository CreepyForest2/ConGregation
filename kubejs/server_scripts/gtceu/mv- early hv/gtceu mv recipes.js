ServerEvents.recipes(event => {

    event.recipes.gtceu.silicon_crucible("monosi_boule_CZ")
        .itemInputs("32x coregregation:polycrystalline_silicon_dust", "2x gtceu:small_gallium_arsenide_dust", "coregregation:silicon_seed_crystal")
        .notConsumable("gtceu:ruby_rod")
        .itemOutputs("gtceu:silicon_boule")
		.EUt(GTValues.VA[GTValues.MV])
        .addData("ebf_temp", 1820)
        .circuit(1)
        .duration(600 * 20);

    event.recipes.gtceu.silicon_crucible("monosi_ingot_CZ")
        .itemInputs("coregregation:polycrystalline_silicon_dust", "coregregation:silicon_seed_crystal")
        .notConsumable("gtceu:ruby_rod")    
        .itemOutputs("coregregation:long_monocrystalline_silicon_rod")
        .EUt(GTValues.VA[GTValues.EV])
        .addData("ebf_temp", 2980)
        .circuit(2)
        .duration(60 * 20);


    event.recipes.gtceu.electric_blast_furnace("polysi_ingot_ebf_kanthal_hv")
        .itemInputs("coregregation:polycrystalline_silicon_dust")
        .itemOutputs("coregregation:polycrystalline_silicon_ingot")
        .blastFurnaceTemp(2700)
        .EUt(485)
        .duration(20 * 35);
    event.recipes.gtceu.electric_blast_furnace("monosi_ingot_ebf_nichrome_ev")
        .itemInputs("coregregation:monocrystalline_silicon_dust")
        .itemOutputs("coregregation:hot_monocrystalline_silicon_ingot")
        .blastFurnaceTemp(3700)
        .EUt(1920)
        .duration(20 * 40);

    event.recipes.gtceu.electric_blast_furnace("sts_slow")
        .itemInputs("gtceu:stainless_steel_dust")
        .itemOutputs("gtceu:stainless_steel_ingot")
        .blastFurnaceTemp(2500)
        .EUt(480)
        .duration(20 * 40);
    event.recipes.gtceu.electric_blast_furnace("sts_fast")
        .itemInputs("gtceu:stainless_steel_dust")
        .inputFluids(Fluid.of("gtceu:nitrogen", 1000))
        .itemOutputs("gtceu:stainless_steel_ingot")
        .blastFurnaceTemp(2500)
        .EUt(480)
        .duration(20 * 27);


    event.recipes.gtceu.electrolyzer("aluminium_dust_electrolyzing_mv")
        .itemInputs("16x gtceu:clay_dust")
        .itemOutputs("2x gtceu:sodium_dust", "gtceu:lithium_dust", "5x coregregation:aluminium_oxide_dust", "gtceu:silicon_dioxide_dust")
        .outputFluids(Fluid.of("water", 2000))
        .EUt(120)
        .duration(9 * 40);



    event.recipes.gtceu.autoclave("silicon_seed_crystal")
        .itemInputs("coregregation:polycrystalline_silicon_dust")
        .inputFluids(Fluid.of("gtceu:distilled_water", 500))
        .itemOutputs("coregregation:silicon_seed_crystal")
        .EUt(120)
        .duration(6.3 * 20);



    event.recipes.gtceu.laser_engraver("photomask_cpu")
        .itemInputs("gtceu:glass_plate")
        .notConsumable("#forge:lenses/blue")
        .itemOutputs("coregregation:photomask_cpu")
        .EUt(120)
        .duration(9 * 20);

    event.recipes.gtceu.laser_engraver("photomask_ram")
        .itemInputs("gtceu:glass_plate")
        .notConsumable("#forge:lenses/green")
        .itemOutputs("coregregation:photomask_ram")
        .EUt(120)
        .duration(9 * 20);
    event.recipes.gtceu.laser_engraver("photomask_ilc")
        .itemInputs("gtceu:glass_plate")
        .notConsumable("#forge:lenses/red")
        .itemOutputs("coregregation:photomask_ilc")
        .EUt(120)
        .duration(9 * 20);
    event.recipes.gtceu.laser_engraver("photomask_soc")
        .itemInputs("gtceu:glass_plate")
        .notConsumable("#forge:lenses/cyan")
        .itemOutputs("coregregation:photomask_soc")
        .EUt(120)
        .duration(9 * 20);
    event.recipes.gtceu.laser_engraver("photomask_ulpic")
        .itemInputs("gtceu:glass_plate")
        .notConsumable("#forge:lenses/blue")
        .itemOutputs("coregregation:photomask_ulpic")
        .EUt(120)
        .duration(9 * 20);
    event.recipes.gtceu.laser_engraver("photomask_lpic")
        .itemInputs("gtceu:glass_plate")
        .notConsumable("#forge:lenses/orange")
        .itemOutputs("coregregation:photomask_lpic")
        .EUt(120)
        .duration(9 * 20);



    event.recipes.gtceu.assembler("kanthal_coil")
        .itemInputs("8x gtceu:kanthal_double_wire", "8x gtceu:aluminium_foil", "8x coregregation:mica_insulator_foil")
        .inputFluids(Fluid.of("gtceu:copper", 144))
        .itemOutputs("gtceu:kanthal_coil_block")
        .EUt(120)
        .duration(15 * 20);








//wafers
    event.recipes.gtceu.wafer_stepper("cpu_wafer")
        .itemInputs("gtceu:silicon_wafer")
        .notConsumable("coregregation:photomask_cpu")
        .itemOutputs("gtceu:cpu_wafer")
        .EUt(120)
        .duration(50 * 20);
    event.recipes.gtceu.wafer_stepper("ram_wafer")
        .itemInputs("gtceu:silicon_wafer")
        .notConsumable("coregregation:photomask_ram")
        .itemOutputs("gtceu:ram_wafer")
        .EUt(120)
        .duration(50 * 20);
    event.recipes.gtceu.wafer_stepper("soc_wafer")
        .itemInputs("gtceu:silicon_wafer")
        .notConsumable("coregregation:photomask_soc")
        .itemOutputs("gtceu:simple_soc_wafer")
        .EUt(120)
        .duration(50 * 20);
    event.recipes.gtceu.wafer_stepper("ulpic_wafer")
        .itemInputs("gtceu:silicon_wafer")
        .notConsumable("coregregation:photomask_ulpic")
        .itemOutputs("gtceu:ulpic_wafer")
        .EUt(120)
        .duration(50 * 20);
    event.recipes.gtceu.wafer_stepper("lpic_wafer")
        .itemInputs("gtceu:silicon_wafer")
        .notConsumable("coregregation:photomask_lpic")
        .itemOutputs("gtceu:lpic_wafer")
        .EUt(120)
        .duration(50 * 20);
    event.recipes.gtceu.wafer_stepper("ilc_wafer")
        .itemInputs("gtceu:silicon_wafer")
        .notConsumable("coregregation:photomask_ilc")
        .itemOutputs("gtceu:ilc_wafer")
        .EUt(120)
        .duration(50 * 20);
})