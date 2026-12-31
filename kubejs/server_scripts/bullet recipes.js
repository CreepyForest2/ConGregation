//small bullets
const small_bullets = ["7.65x20mm_bullets", "9mm_bullets", "45acp_bullets", "762x25_bullets"];
//medium sized bullets
const medium_sized_bullets = ['556x45_bullets', '545x39_bullets', '57x28_bullets', '58x42_bullets', '6x35mm_bullets', '500mag_bullets', '50ae_bullets', '762x39_bullets'];
//big bullets
const big_bullets = ['12.7x55_bullets', '762x54_bullets', '308_bullets', '792x57_bullets', '68x51fury_bullets', '357mag_bullets', '45_70_bullets', '30_06_bullets'];
//the big boys
const huge_bullets = ['338_bullets', '.408ct_bullets', '50bmg_bullets'];

//small casings
const small_casings = ["7.65x20mm_casing", "9mm_casing", "45acp_casing", "762x25_casing"];
//medium sized casings
const medium_sized_casings = ['556x45_casing', '57x28_casing', '6x35mm_casing', '500mag_casing', '50ae_casing'];
//big casings
const big_casings = ['12.7x55_casing', '762x54_casing', '308_casing', '792x57_casing', '68x51fury_casing', '357mag_casing', '45_70_casing', '30_06_casing'];
//big boi casings
const huge_casings = ['338_casing', '.408ct_casing', '50bmg_casing'];

//small calibers
const small_calibers = ["9mm", "45acp", "762x25"];
//medium sized calibers
const medium_sized_calibers = ['556x45', '545x39', '57x28', '58x42', , '500mag', '50ae', '762x39'];
//big calibers
const big_calibers = [ '762x54', '308', '792x57', '68x51fury', '357mag', '45_70', '30_06'];
//big boi calibers
const huge_calibers = ['338', '50bmg'];








//circuits for bullets
     let SCcircuitNumber = 2;
     let MCcircuitNumber = 1;
     let BCcircuitNumber = 1;
     let BIGBOIcircuitNumber = 1;



ServerEvents.recipes(event => {

     //bullets
     //copper
     event.recipes.gtceu.brass_puncher('small_copper_bullet_disk')
          .itemInputs('gtceu:copper_plate')
          .itemOutputs('6x coregregation:small_copper_bullet_disk')
          .duration(400)
          .circuit(1)
          .EUt(28);
     event.recipes.gtceu.brass_puncher('medium_sized_copper_bullet_disk')
          .itemInputs('gtceu:copper_plate')
          .itemOutputs('3x coregregation:medium_sized_copper_bullet_disk')
          .duration(400)
          .circuit(2)
          .EUt(28);
     event.recipes.gtceu.brass_puncher('big_copper_bullet_disk')
          .itemInputs('gtceu:copper_plate')
          .itemOutputs('2x coregregation:big_copper_bullet_disk')
          .duration(400)
          .circuit(3)
          .EUt(28);
     event.recipes.gtceu.brass_puncher('huge_copper_bullet_disk')
          .itemInputs('gtceu:copper_plate')
          .itemOutputs('coregregation:huge_copper_bullet_disk')
          .duration(400)
          .circuit(4)
          .EUt(28);



     event.recipes.gtceu.macerator('macerate_small_copper_bullet_disk')
          .itemInputs('coregregation:small_copper_bullet_disk')
          .itemOutputs('gtceu:tiny_copper_dust')
          .duration(7)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
          .EUt(2);
     event.recipes.gtceu.macerator('macerate_medium_sized_copper_bullet_disk')
          .itemInputs('coregregation:medium_sized_copper_bullet_disk')
          .itemOutputs('2x gtceu:tiny_copper_dust')
          .duration(7)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
          .EUt(2);
     event.recipes.gtceu.macerator('macerate_big_copper_bullet_disk')
          .itemInputs('coregregation:big_copper_bullet_disk')
          .itemOutputs('gtceu:small_copper_dust')
          .duration(7)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
          .EUt(2);
     event.recipes.gtceu.macerator('macerate_huge_copper_bullet_disk')
          .itemInputs('coregregation:huge_copper_bullet_disk')
          .itemOutputs('2x gtceu:small_copper_dust')
          .duration(7)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
          .EUt(2);



     event.recipes.gtceu.extractor('extract_small_copper_bullet_disk')
          .itemInputs('coregregation:small_copper_bullet_disk')
          .outputFluids(Fluid.of("gtceu:copper", 16))
          .duration(7)
            .category(GTRecipeCategories.EXTRACTOR_RECYCLING)
          .EUt(120);
     event.recipes.gtceu.extractor('extract_medium_sized_copper_bullet_disk')
          .itemInputs('coregregation:medium_sized_copper_bullet_disk')
          .outputFluids(Fluid.of("gtceu:copper", 32))
          .duration(7)
            .category(GTRecipeCategories.EXTRACTOR_RECYCLING)
          .EUt(120);
     event.recipes.gtceu.extractor('extract_big_copper_bullet_disk')
          .itemInputs('coregregation:big_copper_bullet_disk')
          .outputFluids(Fluid.of("gtceu:copper", 36))
          .duration(7)
            .category(GTRecipeCategories.EXTRACTOR_RECYCLING)
          .EUt(120);
     event.recipes.gtceu.extractor('extract_huge_copper_bullet_disk')
          .itemInputs('coregregation:huge_copper_bullet_disk')
          .outputFluids(Fluid.of("gtceu:copper", 72))
          .duration(7)
            .category(GTRecipeCategories.EXTRACTOR_RECYCLING)
          .EUt(120);




     //bullet recipes

     //22wmr
     event.recipes.gtceu.brass_puncher("22wmr_bullets")
          .itemInputs("coregregation:small_copper_bullet_disk")
          .itemOutputs("4x kubejs:22wmr_bullets")
          .circuit(1)
          .EUt(12)
          .duration(100);

     //small bullets
     small_bullets.forEach(small_bullets => {
          event.recipes.gtceu.brass_puncher(`${small_bullets}`)
               .itemInputs("coregregation:small_copper_bullet_disk", "gtceu:steel_nugget")
               .itemOutputs(`kubejs:${small_bullets}`)
               .circuit(SCcircuitNumber++)
               .EUt(12)
               .duration(140);
     });

     //medium sized bullets
     medium_sized_bullets.forEach(medium_sized_bullets => {
          event.recipes.gtceu.brass_puncher(`${medium_sized_bullets}`)
               .itemInputs("coregregation:medium_sized_copper_bullet_disk", "2x gtceu:steel_nugget")
               .itemOutputs(`kubejs:${medium_sized_bullets}`)
               .circuit(MCcircuitNumber++)
               .EUt(24)
               .duration(150);
     });

     //big bullets
     big_bullets.forEach(big_bullets => {
          event.recipes.gtceu.brass_puncher(`${big_bullets}`)
               .itemInputs("coregregation:big_copper_bullet_disk", "3x gtceu:steel_nugget")
               .itemOutputs(`kubejs:${big_bullets}`)
               .circuit(BCcircuitNumber++)
               .EUt(110)
               .duration(200);
     });

     //big boi bullets
     huge_bullets.forEach(huge_bullets => {
          event.recipes.gtceu.brass_puncher(`${huge_bullets}`)
               .itemInputs("coregregation:huge_copper_bullet_disk", "6x gtceu:steel_nugget")
               .itemOutputs(`kubejs:${huge_bullets}`)
               .circuit(BIGBOIcircuitNumber++)
               .EUt(510)
               .duration(2000);
     });
});

ServerEvents.recipes(event => {
     //casings

     const metals = ['brass', 'steel'];
     metals.forEach(metals => {

          //main recipes


               event.recipes.gtceu.brass_puncher(`small_${metals}_casing_disk`)
                    .itemInputs(`gtceu:${metals}_plate`)
                    .itemOutputs(`6x coregregation:small_${metals}_casing_disk`)
                    .circuit(1)
                    .duration(400)
                    .EUt(28);
               event.recipes.gtceu.brass_puncher(`medium_sized_${metals}_casing_disk`)
                    .itemInputs(`gtceu:${metals}_plate`)
                    .itemOutputs(`3x coregregation:medium_sized_${metals}_casing_disk`)
                    .duration(400)
                    .circuit(2)
                    .EUt(28);
               event.recipes.gtceu.brass_puncher(`big_${metals}_casing_disk`)
                    .itemInputs(`gtceu:${metals}_plate`)
                    .itemOutputs(`2x coregregation:big_${metals}_casing_disk`)
                    .duration(400)
                    .circuit(3)
                    .EUt(28);

               event.recipes.gtceu.brass_puncher(`huge_${metals}_casing_disk`)
                    .itemInputs(`gtceu:${metals}_plate`)
                    .itemOutputs(`coregregation:huge_${metals}_casing_disk`)
                    .duration(400)
                    .circuit(4)
                    .EUt(28);

               //recycling recipes

               //macerating
               event.recipes.gtceu.macerator(`macerate_small_${metals}_casing_disk`)
                    .itemInputs(`coregregation:small_${metals}_casing_disk`)
                    .itemOutputs(`gtceu:tiny_${metals}_dust`)
                    .category(GTRecipeCategories.MACERATOR_RECYCLING)
                    .duration(7)
                    .EUt(2);
               event.recipes.gtceu.macerator(`macerate_medium_sized_${metals}_casing_disk`)
                    .itemInputs(`coregregation:medium_sized_${metals}_casing_disk`)
                    .itemOutputs(`2x gtceu:tiny_${metals}_dust`)
                    .duration(7)
                    .category(GTRecipeCategories.MACERATOR_RECYCLING)
                    .EUt(2);
               event.recipes.gtceu.macerator(`macerate_big_${metals}_casing_disk`)
                    .itemInputs(`coregregation:big_${metals}_casing_disk`)
                    .itemOutputs(`gtceu:small_${metals}_dust`)
                    .duration(7)
                    .category(GTRecipeCategories.MACERATOR_RECYCLING)
                    .EUt(2);
               event.recipes.gtceu.macerator(`macerate_huge_${metals}_casing_disk`)
                    .itemInputs(`coregregation:huge_${metals}_casing_disk`)
                    .itemOutputs(`2x gtceu:small_${metals}_dust`)
                    .duration(7)
                    .category(GTRecipeCategories.MACERATOR_RECYCLING)
                    .EUt(2);

               //melting
               event.recipes.gtceu.extractor(`extract_small_${metals}_casing_disk`)
                    .itemInputs(`coregregation:small_${metals}_casing_disk`)
                    .outputFluids(Fluid.of(`gtceu:${metals}`, 16))
                    .duration(7)
                    .category(GTRecipeCategories.EXTRACTOR_RECYCLING)
                    .EUt(120);
               event.recipes.gtceu.extractor(`extract_medium_sized_${metals}_casing_disk`)
                    .itemInputs(`coregregation:medium_sized_${metals}_casing_disk`)
                    .outputFluids(Fluid.of(`gtceu:${metals}`, 32))
                    .duration(7)
                    .category(GTRecipeCategories.EXTRACTOR_RECYCLING)
                    .EUt(120);
               event.recipes.gtceu.extractor(`extract_big_${metals}_casing_disk`)
                    .itemInputs(`coregregation:big_${metals}_casing_disk`)
                    .outputFluids(Fluid.of(`gtceu:${metals}`, 36))
                    .duration(7)
                    .category(GTRecipeCategories.EXTRACTOR_RECYCLING)
                    .EUt(120);
               event.recipes.gtceu.extractor(`extract_huge_${metals}_casing_disk`)
                    .itemInputs(`coregregation:huge_${metals}_casing_disk`)
                    .outputFluids(Fluid.of(`gtceu:${metals}`, 72))
                    .duration(7)
                    .category(GTRecipeCategories.EXTRACTOR_RECYCLING)
                    .EUt(120);
     });

     //casing recipes

     //22wmr
     event.recipes.gtceu.casing_production_line("22wmr_casing")
          .itemInputs("coregregation:small_brass_casing_disk")
          .itemOutputs("4x kubejs:22wmr_casing")
          .circuit(1)
          .duration(100)
          .EUt(12);

     SCcircuitNumber = 2;
     MCcircuitNumber = 1;
     BCcircuitNumber = 1;
     BIGBOIcircuitNumber = 1;

     //small casings
     small_casings.forEach(small_casings => {
          event.recipes.gtceu.casing_production_line(`${small_casings}`)
               .itemInputs("coregregation:small_brass_casing_disk")
               .itemOutputs(`kubejs:${small_casings}`)
               .circuit(SCcircuitNumber++)
               .duration(250)
               .EUt(20);
     })

     //medium casings
     medium_sized_casings.forEach(medium_sized_casings => {
          event.recipes.gtceu.casing_production_line(`${medium_sized_casings}`)
               .itemInputs("coregregation:medium_sized_brass_casing_disk")
               .itemOutputs(`kubejs:${medium_sized_casings}`)
               .circuit(MCcircuitNumber++)
               .duration(300)
               .EUt(24);
     });

     //big casings
     big_casings.forEach(big_casings => {
          event.recipes.gtceu.casing_production_line(`${big_casings}`)
               .itemInputs("coregregation:big_brass_casing_disk")
               .itemOutputs(`kubejs:${big_casings}`)
               .circuit(BCcircuitNumber++)
               .duration(340)
               .EUt(110);
     });

     //big boi casings
     huge_casings.forEach(huge_casings => {
          event.recipes.gtceu.casing_production_line(`${huge_casings}`)
               .itemInputs("coregregation:huge_brass_casing_disk")
               .itemOutputs(`kubejs:${huge_casings}`)
               .circuit(BIGBOIcircuitNumber++)
               .EUt(510)
               .duration(1020);
     });

     //special cases

     const steel_casings = ["762x39_casing", "545x39_casing", "58x42_casing"];
     let steelCasingsCircuitNumber = 16;

     steel_casings.forEach(steel_casings => {
          event.recipes.gtceu.casing_production_line(`${steel_casings}`)
               .itemInputs("coregregation:medium_sized_steel_casing_disk")
               .itemOutputs(`kubejs:${steel_casings}`)
               .circuit(steelCasingsCircuitNumber++)
               .EUt(24)
               .duration(300);
     })

     event.recipes.gtceu.casing_production_line("40mm_casing")
          .itemInputs("coregregation:huge_steel_casing_disk")
          .itemOutputs("kubejs:40mm_casing")
          .circuit(4)
          .EUt(510)
          .duration(1020);
});
ServerEvents.recipes(event => {

     //assmebler recipes for the cartridges

     //22wmr
     event.recipes.gtceu.assembler("aaaa22wmr_bullet")
          .itemInputs("kubejs:22wmr_bullets", "kubejs:22wmr_casing", "coregregation:tiny_smokeless_powder_dust", "superbwarfare:primer")
          .itemOutputs(Item.of('tacz:ammo', '{AmmoId:"tacz:22wmr"}'))
          .duration(100)
          .EUt(16)
          .circuit(1);

    //why tf arent these constants...
     SCcircuitNumber = 2;
     MCcircuitNumber = 1;
     BCcircuitNumber = 1;
     BIGBOIcircuitNumber = 1;

     //small cartridges
     small_calibers.forEach(small_calibers => {
          event.recipes.gtceu.assembler(`${small_calibers}_bullet`)
               .itemInputs(`kubejs:${small_calibers}_bullets`, `kubejs:${small_calibers}_casing`, "2x coregregation:tiny_smokeless_powder_dust", "superbwarfare:primer")
               .itemOutputs(Item.of('tacz:ammo', `{AmmoId:"tacz:${small_calibers}"}`))
               .duration(100)
               .EUt(30)
               .circuit(SCcircuitNumber++);
     });
     event.recipes.gtceu.assembler("7.65x20mm_bullet")
          .itemInputs("kubejs:7.65x20mm_bullets", "kubejs:7.65x20mm_casing", "2x coregregation:tiny_smokeless_powder_dust", "superbwarfare:primer")
          .itemOutputs(Item.of('tacz:ammo', {AmmoId:"suffuse:7.65x20mm"}))
          .duration(100)
          .EUt(30)
          .circuit(5)

     //medium sized cartridges
     medium_sized_calibers.forEach(medium_sized_calibers => {
          event.recipes.gtceu.assembler(`${medium_sized_calibers}_bullet`)
               .itemInputs(`kubejs:${medium_sized_calibers}_bullets`, `kubejs:${medium_sized_calibers}_casing`, "coregregation:small_smokeless_powder_dust", "superbwarfare:primer")
               .itemOutputs(Item.of('tacz:ammo', `{AmmoId:"tacz:${medium_sized_calibers}"}`))
               .duration(200)
               .EUt(32)
               .circuit(MCcircuitNumber++);
     })
     event.recipes.gtceu.assembler(":6x35mm_bullet")
          .itemInputs("kubejs:6x35mm_bullets", "kubejs:6x35mm_casing", "coregregation:small_smokeless_powder_dust", "superbwarfare:primer")
          .itemOutputs(Item.of('tacz:ammo', {AmmoId:"suffuse:6x35mm"}))
          .duration(100)
          .EUt(30)
          .circuit(9)

     //big cartridges
     big_calibers.forEach(big_calibers => {
          event.recipes.gtceu.assembler(`${big_calibers}_bullet`)
               .itemInputs(`kubejs:${big_calibers}_bullets`, `kubejs:${big_calibers}_casing`, "coregregation:small_smokeless_powder_dust", "coregregation:tiny_smokeless_powder_dust", "superbwarfare:primer")
               .itemOutputs(Item.of('tacz:ammo', `{AmmoId:"tacz:${big_calibers}"}`))
               .duration(300)
               .EUt(120)
               .circuit(BCcircuitNumber++);
     });
     event.recipes.gtceu.assembler("12.7x55_bullet")
          .itemInputs("kubejs:12.7x55_bullets", "kubejs:12.7x55_casing", "coregregation:small_smokeless_powder_dust", "coregregation:tiny_smokeless_powder_dust", "superbwarfare:primer")
          .itemOutputs(Item.of('tacz:ammo', {AmmoId:"suffuse:12.7x55"}))
          .duration(300)
          .EUt(120)
          .circuit(8);
     
     //big boi cartridges
     huge_calibers.forEach(huge_calibers => {
          event.recipes.gtceu.assembler(`${huge_calibers}_bullet`)
               .itemInputs(`kubejs:${huge_calibers}_bullets`, `kubejs:${huge_calibers}_casing`, "2x coregregation:small_smokeless_powder_dust", "superbwarfare:primer")
               .itemOutputs(Item.of('tacz:ammo', `{AmmoId:"tacz:${huge_calibers}"}`))
               .duration(600)
               .EUt(620)
               .circuit(BIGBOIcircuitNumber++);   
     });
     event.recipes.gtceu.assembler(".408ct_bullet")
          .itemInputs("kubejs:.408ct_bullets", "kubejs:.408ct_casing", "2x coregregation:small_smokeless_powder_dust", "superbwarfare:primer")
          .itemOutputs(Item.of('tacz:ammo', {AmmoId:"suffuse:.408ct"}))
          .duration(600)
          .EUt(620)
          .circuit(3);




    //shotgun shells

     event.recipes.gtceu.assembler("12gauge_paper")
          .itemInputs("4x minecraft:paper")
          .inputFluids(Fluid.of("gtceu:wax", 36))
          .itemOutputs("kubejs:12_gauge_shotgun_shell")
          .duration(20 * 5)
          .circuit(1)
          .EUt(30)
     event.recipes.gtceu.assembler("12gauge_pe")
          .itemInputs("gtceu:polyethylene_plate")
          .inputFluids(Fluid.of("gtceu:wax", 36))
          .itemOutputs("2x kubejs:12_gauge_shotgun_shell")
          .duration(20 * 5)
          .circuit(1)
          .EUt(30)

     event.recipes.gtceu.assembler("4_gauge_paper")
          .itemInputs("8x minecraft:paper")
          .inputFluids(Fluid.of("gtceu:wax", 36))
          .itemOutputs('kubejs:4_gauge_shotgun_shell')
          .duration(20 * 10)
          .circuit(2)
          .EUt(120)
     event.recipes.gtceu.assembler("4_gauge_pe")
          .itemInputs("gtceu:polyethylene_plate")
          .inputFluids(Fluid.of("gtceu:wax", 36))
          .itemOutputs('kubejs:4_gauge_shotgun_shell')
          .duration(20 * 5)
          .circuit(2)
          .EUt(120)



     event.recipes.gtceu.assembler("12g_shell")
          .itemInputs("kubejs:12_gauge_shotgun_shell", "8x gtceu:steel_nugget", "superbwarfare:primer", "coregregation:small_smokeless_powder_dust")
          .itemOutputs(Item.of('tacz:ammo', {AmmoId:"tacz:12g"}))
          .duration(20 * 6)
          .EUt(30)
     event.recipes.gtceu.assembler("4g_shell")
          .itemInputs("kubejs:4_gauge_shotgun_shell", "32x gtceu:steel_nugget", "superbwarfare:primer", "3x coregregation:small_smokeless_powder_dust")
          .itemOutputs(Item.of('tacz:ammo', {AmmoId:"suffuse:23mm"}))
          .duration(20 * 12)
          .EUt(120)



     event.recipes.gtceu.assembler("primer")
          .itemInputs("gtceu:brass_plate", "coregregation:flint_shard", "gtceu:steel_bolt")
          .itemOutputs("superbwarfare:primer")
          .duration(20 * 2)
          .EUt(30)
});
