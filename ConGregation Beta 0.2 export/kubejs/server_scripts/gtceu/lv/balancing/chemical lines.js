ServerEvents.recipes(event => {


    //HV-MV

    //tantalum line
    //no i didnt steal this from moni...kinda

    event.recipes.gtceu.chemical_bath("h2taf7")
        .itemInputs("gtceu:tantalite_dust")
        .inputFluids(Fluid.of("gtceu:hydrofluoric_acid", 17000))
        .outputFluids(Fluid.of("coregregation:heptafluorotantalitic_acid", 2000), Fluid.of("minecraft:water", 6000))
        .itemOutputs("coregregation:manganese_ii_fluoride_dust")
        .EUt(96)
        .duration(496)
    event.recipes.gtceu.chemical_reactor("ta2o5h205")
        .inputFluids(Fluid.of("gtceu:ammonia", 7000))
        .inputFluids(Fluid.of("coregregation:heptafluorotantalitic_acid", 1000), Fluid.of("minecraft:water", 5000))
        .itemOutputs("coregregation:hydrated_tantalum_pentoxide_dust", "7x coregregation:ammonium_fluoride_dust")
        .EUt(96)
        .duration(160)

    event.recipes.gtceu.chemical_reactor("tantalum_dust_from_ta2o5")
        .itemInputs("coregregation:tantalum_pentoxide_dust", "5x gtceu:calcium_dust")
        .itemOutputs("gtceu:tantalum_dust", "5x gtceu:quicklime_dust")
        .EUt(96)
        .duration(170)



    

    //silicon


    event.recipes.gtceu.electric_blast_furnace("ta2o5")
        .itemInputs("coregregation:hydrated_tantalum_pentoxide_dust")
        .itemOutputs("coregregation:tantalum_pentoxide_dust")
        .outputFluids(Fluid.of("minecraft:water", 5000))
        .blastFurnaceTemp(2400)
        .EUt(120)
        .duration(405);

    event.recipes.gtceu.electric_blast_furnace("tantalum_ingot_circuit_2")
        .itemInputs("gtceu:tantalum_dust")
        .inputFluids(Fluid.of("gtceu:nitrogen", 1000))
        .itemOutputs("gtceu:tantalum_ingot")
        .circuit(2)
        .blastFurnaceTemp(2400)
        .EUt(120)
        .duration(545);
    event.recipes.gtceu.electric_blast_furnace("tantalum_ingot_circuit_1")
        .itemInputs("gtceu:tantalum_dust")
        .itemOutputs("gtceu:tantalum_ingot")
        .circuit(1)
        .blastFurnaceTemp(2400)
        .EUt(120)
        .duration(700);















event.recipes.gtceu.electric_blast_furnace("AAA")
    .itemInputs("2x gtceu:flawless_quartzite_gem", "2x gtceu:carbon_dust")
    .itemOutputs("coregregation:metallurgical_silicon")
    .outputFluids(Fluid.of("gtceu:carbon_monoxide", 2000))
    .blastFurnaceTemp(1700)
    .EUt(120)
    .duration(20 * 25);
    event.recipes.gtceu.electric_blast_furnace("MGsilicon_coal")
        .itemInputs("gtceu:flawless_quartzite_gem", "2x gtceu:coal_dust")
        .itemOutputs("coregregation:metallurgical_silicon")
        .outputFluids(Fluid.of("gtceu:carbon_monoxide", 2000))
        .blastFurnaceTemp(1700)
        .EUt(120)
        .duration(500);
    event.recipes.gtceu.electric_blast_furnace("MGsilicon_coke")
        .itemInputs("gtceu:flawless_quartzite_gem", "gtceu:coke_dust")
        .itemOutputs("coregregation:metallurgical_silicon")
        .outputFluids(Fluid.of("gtceu:carbon_monoxide", 2000))
        .blastFurnaceTemp(1700)
        .EUt(120)
        .duration(450);


    event.recipes.gtceu.macerator("MGsilicon_dust")
        .itemInputs("coregregation:metallurgical_silicon")
        .itemOutputs("gtceu:silicon_dust")
        .EUt(2)
        .duration(20)
        .category(GTRecipeCategories.MACERATOR_RECYCLING);
    event.recipes.gtceu.electric_blast_furnace("MGsilicon_ingot")
        .itemInputs("coregregation:metallurgical_silicon")
        .itemOutputs("gtceu:silicon_ingot")
        .blastFurnaceTemp(1600)
        .EUt(120)
        .duration(450);


    event.recipes.gtceu.chemical_reactor("hsicl3")
        .itemInputs("gtceu:silicon_dust")
        .inputFluids(Fluid.of("gtceu:hydrochloric_acid", 3000))
        .outputFluids(Fluid.of("coregregation:trichlorosilane", 1000), Fluid.of("gtceu:hydrogen", 2000))
        .EUt(96)
        .duration(201)
    event.recipes.gtceu.chemical_reactor("sicl4")
        .itemInputs("gtceu:silicon_dust")
        .inputFluids(Fluid.of("gtceu:chlorine", 4000))
        .outputFluids(Fluid.of("coregregation:silicon_tetrachloride", 1000))
        .EUt(96)
        .duration(120)

    event.recipes.gtceu.electric_blast_furnace("polysi_siemens_from_hsicl3_mgsili_wire")
        .itemInputs("32x gtceu:fine_silicon_wire")
        .inputFluids(Fluid.of("coregregation:trichlorosilane", 2000))
        .itemOutputs("coregregation:long_polycrystalline_silicon_rod")
        .outputFluids(Fluid.of("gtceu:hydrochloric_acid", 2000), Fluid.of("coregregation:silicon_tetrachloride", 1000))
        .blastFurnaceTemp(1400)
        .EUt(120)
        .duration(20 * 30);
    event.recipes.gtceu.electric_blast_furnace("polysi_siemens_from_sicl4_mgsili_wire")
        .itemInputs("32x gtceu:fine_silicon_wire")
        .inputFluids(Fluid.of("coregregation:silicon_tetrachloride", 1000), Fluid.of("gtceu:hydrogen", 2000))
        .itemOutputs("coregregation:long_polycrystalline_silicon_rod")
        .outputFluids(Fluid.of("gtceu:hydrochloric_acid", 4000))
        .blastFurnaceTemp(1400)
        .EUt(120)
        .duration(20 * 30);
    event.recipes.gtceu.electric_blast_furnace("polysi_siemens_from_hsicl3_polysi_wire")
        .itemInputs("16x coregregation:fine_polycrystalline_silicon_wire")
        .inputFluids(Fluid.of("coregregation:trichlorosilane", 2000))
        .itemOutputs("coregregation:long_polycrystalline_silicon_rod")
        .outputFluids(Fluid.of("gtceu:hydrochloric_acid", 2000), Fluid.of("coregregation:silicon_tetrachloride", 1000))
        .blastFurnaceTemp(1400)
        .EUt(120)
        .duration(20 * 20);
    event.recipes.gtceu.electric_blast_furnace("polysi_siemens_from_sicl4_polysi_wire")
        .itemInputs("16x coregregation:fine_polycrystalline_silicon_wire")
        .inputFluids(Fluid.of("coregregation:silicon_tetrachloride", 1000), Fluid.of("gtceu:hydrogen", 2000))
        .itemOutputs("coregregation:long_polycrystalline_silicon_rod")
        .outputFluids(Fluid.of("gtceu:hydrochloric_acid", 4000))
        .blastFurnaceTemp(1400)
        .EUt(120)
        .duration(20 * 20);
    event.recipes.gtceu.electric_blast_furnace("polysi_siemens_from_hsicl3_monosi_wire")
        .itemInputs("8x coregregation:fine_monocrystalline_silicon_wire")
        .inputFluids(Fluid.of("coregregation:trichlorosilane", 2000))
        .itemOutputs("coregregation:long_polycrystalline_silicon_rod")
        .outputFluids(Fluid.of("gtceu:hydrochloric_acid", 2000), Fluid.of("coregregation:silicon_tetrachloride", 1000))
        .blastFurnaceTemp(1400)
        .EUt(120)
        .duration(20 * 28);
    event.recipes.gtceu.electric_blast_furnace("polysi_siemens_from_sicl4_monosi_wire")
        .itemInputs("8x coregregation:fine_monocrystalline_silicon_wire")
        .inputFluids(Fluid.of("coregregation:silicon_tetrachloride", 1000), Fluid.of("gtceu:hydrogen", 2000))
        .itemOutputs("coregregation:long_polycrystalline_silicon_rod")
        .outputFluids(Fluid.of("gtceu:hydrochloric_acid", 4000))
        .blastFurnaceTemp(1400)
        .EUt(120)
        .duration(20 * 28);

    event.replaceOutput({output: "gtceu:hot_silicon_ingot"}, "gtceu:hot_silicon_ingot", "gtceu:silicon_ingot")

    


    //chromium
    event.recipes.gtceu.centrifuge("sky_stone_processing")
        .itemInputs("coregregation:sky_stone_dust")
        .chancedOutput("gtceu:certus_quartz_dust", 1629, 0)
        .chancedOutput("gtceu:silicon_dioxide_dust", 3790, 0)
        .chancedOutput("gtceu:pyrite_dust", 1320, 0)
        .chancedOutput("gtceu:chromite_dust", 1410, 0)
        .chancedOutput("gtceu:ice_dust", 740, 0)
        .chancedOutput("gtceu:olivine_dust", 1111, 0)
        .EUt(120)
        .duration(20 * 17);
    event.recipes.gtceu.electric_blast_furnace("na2cro4")
        .itemInputs("4x gtceu:chromite_dust", "8x gtceu:soda_ash_dust")
        .inputFluids(Fluid.of("gtceu:oxygen", 14000))
        .itemOutputs("8x coregregation:sodium_chromate_dust", "2x coregregation:iron_ii_oxide_dust")
        .outputFluids(Fluid.of("gtceu:carbon_dioxide", 8000))
        .blastFurnaceTemp(1150)
        .EUt(120)
        .duration(20 * 28);
    event.recipes.gtceu.chemical_reactor("na2cr2o7")
        .itemInputs("2x coregregation:sodium_chromate_dust")
        .inputFluids(Fluid.of("gtceu:sulfuric_acid", 1000))
        .itemOutputs("coregregation:sodium_dichromate_dust", "coregregation:sodium_sulfate_dust")
        .outputFluids(Fluid.of("minecraft:water", 1000))
        .EUt(120)
        .duration(7.5 * 28);
    event.recipes.gtceu.chemical_reactor("cr2o3")
        .itemInputs("coregregation:sodium_dichromate_dust", "gtceu:carbon_dust")
        .itemOutputs("coregregation:chromium_iii_oxide_dust", "gtceu:soda_ash_dust")
        .outputFluids(Fluid.of("gtceu:carbon_monoxide", 1000))
        .EUt(120)
        .duration(7.5 * 28);
    event.recipes.gtceu.electric_blast_furnace("chromium_dust_aluminothermic")
        .itemInputs("coregregation:chromium_iii_oxide_dust", "2x gtceu:aluminium_dust")
        .itemOutputs("2x gtceu:chromium_dust", "coregregation:aluminium_oxide_dust")
        .blastFurnaceTemp(1150)
        .EUt(120)
        .duration(20 * 28);

    //processing byproducts
    event.recipes.gtceu.chemical_reactor("fe2o3_processing")
        .itemInputs("coregregation:iron_ii_oxide_dust")
        .inputFluids(Fluid.of("gtceu:carbon_monoxide", 3000))
        .itemOutputs("2x gtceu:iron_dust")
        .outputFluids(Fluid.of("gtceu:carbon_dioxide", 3000))
        .EUt(30)
        .duration(9 * 20);
    event.recipes.gtceu.chemical_reactor("al2o3_processing")
        .itemInputs("coregregation:aluminium_oxide_dust")
        .inputFluids(Fluid.of("gtceu:carbon_monoxide", 3000))
        .itemOutputs("2x gtceu:aluminium_dust")
        .outputFluids(Fluid.of("gtceu:carbon_dioxide", 3000))
        .EUt(30)
        .duration(9 * 20);
    event.recipes.gtceu.chemical_reactor("manganese_from_pyrolusite")
        .itemInputs("gtceu:pyrolusite_dust", "2x gtceu:carbon_dust")
        .itemOutputs("gtceu:manganese_dust")
        .outputFluids(Fluid.of("gtceu:carbon_monoxide", 2000))
        .EUt(30)
        .duration(10 * 20);



    




});