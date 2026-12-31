ServerEvents.recipes(event => {

    //custom definition for Tcon woods because the ID's are not standard with other mods
    //...because ofc they arent

    const TconWoods = ["greenheart", "skyroot", "bloodshroom", "enderbark"];

    TconWoods.forEach(TconWoods => {

        event.shaped(
            Item.of(`tconstruct:${TconWoods}_planks` , 2),
                [
                    ' F ',
                    ' L ',
                    '   '
                ], {
                    F: "coregregation:flint_saw",
                    L: `#tconstruct:${TconWoods}_logs`,
        }).damageIngredient(['coregregation:flint_saw', 1]);

        event.shaped(
            Item.of(`tconstruct:${TconWoods}_planks` , 4),
                [
                    ' S ',
                    ' L ',
                    '   '
                ], {
                    S: "#forge:tools/saws",
                    L: `#tconstruct:${TconWoods}_logs`,
        });

        event.shaped(
            Item.of(`tconstruct:${TconWoods}_planks_slab` , 2),
                [
                    '   ',
                    'SP ',
                    '   '
                ], {
                    S: "#forge:tools/saws",
                    P: `tconstruct:${TconWoods}_planks`,
        });

		event.shaped(
				`tconstruct:${TconWoods}_fence`,
				[
						`BSB`,
						`BSB`,
						`BSB`
				], {
						B: `tconstruct:${TconWoods}_planks`,
						S: "#forge:rods/wooden"
		});

		event.shaped(
				`tconstruct:${TconWoods}_fence_gate`,
				[
						`F F`,
						`SBS`,
						`SBS`
				], {
						B: `tconstruct:${TconWoods}_planks`,
						S: "#forge:rods/wooden",
						F: `minecraft:flint`
		});

		event.shaped(
				`2x tconstruct:${TconWoods}_fence_gate`,
				[
						`FDF`,
						`SBS`,
						`SBS`
				], {
						B: `tconstruct:${TconWoods}_planks`,
						S: "#forge:rods/wooden",
						F: `gtceu:iron_screw`,
						D: "#forge:tools/screwdrivers"
		});

		event.shaped(
				`tconstruct:${TconWoods}_door`,
				[
						`BTD`,
						`BRF`,
						`BBS`
				], {
						B: `tconstruct:${TconWoods}_planks`,
						S: "#forge:tools/saws",
						F: `gtceu:iron_screw`,
						D: "#forge:tools/screwdrivers",
						T: `tconstruct:${TconWoods}_trapdoor`,
						R: "gtceu:iron_ring"
		});

		event.shaped(
				`tconstruct:${TconWoods}_trapdoor`,
				[
						`OBS`,
						`BDB`,
						`SBO`
				], {
						B: `tconstruct:${TconWoods}_planks`,
						S: "#forge:rods/wooden",
						D: "#forge:tools/screwdrivers",
						O: "gtceu:iron_bolt"
		});

		event.shaped(
				`2x tconstruct:${TconWoods}_trapdoor`,
				[
						`OBS`,
						`BDB`,
						`SBO`
				], {
						B: `tconstruct:${TconWoods}_planks`,
						S: "#forge:rods/wooden",
						D: "#forge:tools/screwdrivers",
						O: "gtceu:steel_bolt"
		});

		event.shaped(
				`2x tconstruct:${TconWoods}_pressure_plate`,
				[
						`WMW`,
						`SPS`,
						`WDW`
				], {
						W: `gtceu:wood_bolt`,
						M: `#forge:tools/mallets`,
						S: `tconstruct:${TconWoods}_planks_slab`,
						P: `gtceu:iron_spring`,
						D: `#forge:tools/screwdrivers`
		});

		event.shaped(
				`6x tconstruct:${TconWoods}_button`,
				[
						`   `,
						`SP `,
						`   `
				], {
						P: `tconstruct:${TconWoods}_pressure_plate`,
						S: `#forge:tools/saws`
		});

		event.shaped(
				`tconstruct:${TconWoods}_sign`,
				[
						`SSS`,
						`sBs`,
						`AWD`
				], {
						S: `tconstruct:${TconWoods}_planks_slab`,
						D: `#forge:tools/screwdrivers`,
						A: `#forge:tools/saws`,
						B: `tconstruct:${TconWoods}_planks`,
						W: `#forge:rods/wooden`,
						s: `gtceu:iron_screw`
		});

		event.shaped(
				`2x tconstruct:${TconWoods}_sign`,
				[
						`SSS`,
						`sBs`,
						`AWD`
				], {
						S: `tconstruct:${TconWoods}_planks_slab`,
						D: `#forge:tools/screwdrivers`,
						A: `#forge:tools/saws`,
						B: `tconstruct:${TconWoods}_planks`,
						W: `#forge:rods/wooden`,
						s: `gtceu:steel_screw`
		});

		event.shaped(
				`tconstruct:${TconWoods}_hanging_sign`,
				[
						`SSS`,
						`C C`,
						`RsR`
				], {
						R: `gtceu:iron_ring`,
						S: `tconstruct:${TconWoods}_planks_slab`,
						C: `minecraft:chain`,
						s: `tconstruct:${TconWoods}_sign`
		});

		event.shaped(
				`2x tconstruct:${TconWoods}_hanging_sign`,
				[
						`SSS`,
						`C C`,
						`RsR`
				], {
						R: `gtceu:steel_ring`,
						S: `tconstruct:${TconWoods}_planks_slab`,
						C: `minecraft:chain`,
						s: `tconstruct:${TconWoods}_sign`
		});



        event.recipes.create.cutting(`tconstruct:stripped_${TconWoods}_log`, `tconstruct:${TconWoods}_log`);
        event.recipes.create.cutting(`tconstruct:stripped_${TconWoods}_wood`, `tconstruct:${TconWoods}_wood`);
        event.recipes.create.cutting(`4x tconstruct:${TconWoods}_planks`, [`tconstruct:stripped_${TconWoods}_log`, `tconstruct:stripped_${TconWoods}_wood`]);
        event.recipes.create.cutting(`2x tconstruct:${TconWoods}_planks_slab`, `tconstruct:${TconWoods}_planks`);



        event.recipes.gtceu.assembler(`${TconWoods}_stairs`)
            .itemInputs(`3x tconstruct:${TconWoods}_planks`)
            .itemOutputs(`4x tconstruct:${TconWoods}_planks_stairs`)
            .duration(100)
            .EUt(4)
            .circuit(7);


        event.recipes.gtceu.cutter(`${TconWoods}_slabs_water`)
            .itemInputs(`tconstruct:${TconWoods}_planks`)
            .inputFluids(Fluid.of("minecraft:water", 4))
            .itemOutputs(`2x tconstruct:${TconWoods}_planks_slab`)
            .duration(400)
            .EUt(7)
        event.recipes.gtceu.cutter(`${TconWoods}_slabs_distilled_water`)
            .itemInputs(`tconstruct:${TconWoods}_planks`)
            .inputFluids(Fluid.of("gtceu:distilled_water", 3))
            .itemOutputs(`2x tconstruct:${TconWoods}_planks_slab`)
            .duration(300)
            .EUt(7)
        event.recipes.gtceu.cutter(`${TconWoods}_slabs_lubricant`)
            .itemInputs(`tconstruct:${TconWoods}_planks`)
            .inputFluids(Fluid.of("gtceu:lubricant", 1))
            .itemOutputs(`2x tconstruct:${TconWoods}_planks_slab`)
            .duration(200)
            .EUt(7)

        event.recipes.gtceu.assembler(`${TconWoods}_fence`)
            .itemInputs(`tconstruct:${TconWoods}_planks`)
            .itemOutputs(`tconstruct:${TconWoods}_fence`)
            .duration(100)
            .EUt(4)
            .circuit(13);

        event.recipes.gtceu.assembler(`${TconWoods}_fence_gate`)
            .itemInputs(`2x tconstruct:${TconWoods}_planks`, "#forge:rods/wooden")
            .itemOutputs(`tconstruct:${TconWoods}_fence_gate`)
            .duration(100)
            .EUt(4)
            .circuit(2);

        event.recipes.gtceu.assembler(`${TconWoods}_door`)
            .itemInputs(`4x tconstruct:${TconWoods}_planks`, `tconstruct:${TconWoods}_trapdoor`)
            .inputFluids(Fluid.of("gtceu:iron", 16))
            .itemOutputs(`tconstruct:${TconWoods}_door`)
            .duration(400)
            .EUt(4);

        event.recipes.gtceu.assembler(`${TconWoods}_trapdoor`)
            .itemInputs(`2x tconstruct:${TconWoods}_planks`)
            .inputFluids(Fluid.of("gtceu:iron", 16))
            .itemOutputs(`tconstruct:${TconWoods}_trapdoor`)
            .duration(200)
            .EUt(4)
            .circuit(3);
        event.recipes.gtceu.assembler(`${TconWoods}_trapdoor_steel`)
            .itemInputs(`2x tconstruct:${TconWoods}_planks`)
            .inputFluids(Fluid.of("gtceu:steel", 16))
            .itemOutputs(`2x tconstruct:${TconWoods}_trapdoor`)
            .duration(200)
            .EUt(4)
            .circuit(3);

        event.recipes.gtceu.assembler(`${TconWoods}_pressure_plate`)
            .itemInputs(`2x tconstruct:${TconWoods}_planks_slab`, "gtceu:iron_spring")
            .itemOutputs(`2x tconstruct:${TconWoods}_pressure_plate`)
            .duration(100)
            .EUt(4)
            .circuit(7);

        event.recipes.gtceu.cutter(`${TconWoods}_button_water`)
            .itemInputs(`tconstruct:${TconWoods}_pressure_plate`)
            .inputFluids(Fluid.of("minecraft:water", 4))
            .itemOutputs(`12x tconstruct:${TconWoods}_button`)
            .duration(500)
        event.recipes.gtceu.cutter(`${TconWoods}_button_distilled_water`)
            .itemInputs(`tconstruct:${TconWoods}_pressure_plate`)
            .inputFluids(Fluid.of("gtceu:distilled_water", 3))
            .itemOutputs(`12x tconstruct:${TconWoods}_button`)
            .duration(375)
            .EUt(7)
        event.recipes.gtceu.cutter(`${TconWoods}_button_lubricant`)
            .itemInputs(`tconstruct:${TconWoods}_pressure_plate`)
            .inputFluids(Fluid.of("gtceu:lubricant", 1))
            .itemOutputs(`12x tconstruct:${TconWoods}_button`)
            .duration(250)
            .EUt(7)

        event.recipes.gtceu.assembler(`${TconWoods}_sign`)
            .itemInputs(`2x tconstruct:${TconWoods}_planks_slab`, "#forge:rods/wooden")
            .inputFluids(Fluid.of("gtceu:iron", 16))
            .itemOutputs(`3x tconstruct:${TconWoods}_sign`)
            .duration(200)
            .EUt(4)
            .circuit(4);
        event.recipes.gtceu.assembler(`${TconWoods}_sign_steel`)
            .itemInputs(`2x tconstruct:${TconWoods}_planks_slab`, "#forge:rods/wooden")
            .inputFluids(Fluid.of("gtceu:steel", 16))
            .itemOutputs(`5x tconstruct:${TconWoods}_sign`)
            .duration(200)
            .EUt(4)
            .circuit(4);

        event.recipes.gtceu.assembler(`${TconWoods}_hanging_sign`)
            .itemInputs(`3x tconstruct:${TconWoods}_planks_slab`, `tconstruct:${TconWoods}_sign`, "2x minecraft:chain")
            .itemOutputs(`tconstruct:${TconWoods}_hanging_sign`)
            .duration(150)
            .EUt(4)
            .circuit(5);



    event.recipes.gtceu.macerator(`${TconWoods}_planks_recycling`)
            .itemInputs(`tconstruct:${TconWoods}_planks`)
            .itemOutputs("gtceu:wood_dust")
            .duration(98)
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)

    event.recipes.gtceu.macerator(`${TconWoods}_stairs_recycling`)
            .itemInputs(`tconstruct:${TconWoods}_planks_stairs`)
            .itemOutputs("3x gtceu:small_wood_dust")
            .duration(73)
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)

    event.recipes.gtceu.macerator(`${TconWoods}_slabs_recycling`)
            .itemInputs(`tconstruct:${TconWoods}_planks_slab`)
            .itemOutputs("2x gtceu:small_wood_dust")
            .duration(49)
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)

    event.recipes.gtceu.macerator(`${TconWoods}_fence_recycling`)
            .itemInputs(`tconstruct:${TconWoods}_fence`)
            .itemOutputs("gtceu:wood_dust")
            .duration(98)
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)

    event.recipes.gtceu.macerator(`${TconWoods}_fence_gate_recycling`)
            .itemInputs(`tconstruct:${TconWoods}_fence_gate`)
            .itemOutputs("2x gtceu:wood_dust")
            .duration(196)
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)

    event.recipes.gtceu.macerator(`${TconWoods}_door_recycling`)
            .itemInputs(`tconstruct:${TconWoods}_door`)
            .itemOutputs("4x gtceu:wood_dust")
            .duration(392)
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)

    event.recipes.gtceu.macerator(`${TconWoods}_pressure_plate_recycling`)
            .itemInputs(`tconstruct:${TconWoods}_pressure_plate`)
            .itemOutputs("gtceu:wood_dust")
            .duration(98)
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)

    event.recipes.gtceu.macerator(`${TconWoods}_button_recycling`)
            .itemInputs(`tconstruct:${TconWoods}_button`)
            .itemOutputs("gtceu:tiny_wood_dust")
            .duration(10)
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
    })


const woods = ['minecraft:crimson', 'minecraft:warped', 'minecraft:crimson', 'minecraft:cherry', 'minecraft:mangrove', 'minecraft:dark_oak', 'minecraft:acacia', 'minecraft:jungle', 'minecraft:birch', 'minecraft:oak', 'minecraft:spruce', 'architects_palette:twisted', 'ad_astra:glacian', 'culturaldelights:avocado', 'vinery:dark_cherry', 'vinery:apple', 'gtceu:rubber'];

const tagId = ['#minecraft:crimson_logs', '#minecraft:warped_logs', '#minecraft:crimson_logs', '#minecraft:cherry_logs', '#minecraft:mangrove_logs', '#minecraft:dark_oak_logs', '#minecraft:acacia_logs', '#minecraft:jungle_logs', '#minecraft:birch_logs', '#minecraft:oak_logs', '#minecraft:spruce_logs', '#architects_palette:twisted_logs', '#ad_astra:glacian_logs', '#culturaldelights:avocado_logs', '#vinery:dark_cherry_logs', '#vinery:apple_logs', '#gtceu:rubber_logs'];

woods.forEach((id, tag) => {

    if (Item.exists(`${id}_planks`)) {

        event.shaped(
            Item.of(`${id}_planks`, 2),
            [
                ' F ',
                ' L ',
                '   '
            ],
            {
                F: 'coregregation:flint_saw',
                L: tagId[tag]
            }).damageIngredient(['coregregation:flint_saw', 1]);
    }
});
woods.forEach((id, tag) => {
    if (id.includes('minecraft:') || id.includes('gtceu:') || !Item.exists(`${id}_planks`)) return;
    else {

    const logs = tagId[tag];
        
        event.shaped(
            Item.of(`${id}_slab` , 2),
                [
                    '   ',
                    'SP ',
                    '   '
                ], {
                    S: "#forge:tools/saws",
                    P: `${id}_planks`,
        });
        event.shaped(
                `${id}_fence`,
                [
                        `BSB`,
                        `BSB`,
                        `BSB`
                ], {
                        B: `${id}_planks`,
                        S: "#forge:rods/wooden"
        });
        event.shaped(
                `${id}_fence_gate`,
                [
                        `F F`,
                        `SBS`,
                        `SBS`
                ], {
                        B: `${id}_planks`,
                        S: "#forge:rods/wooden",
                        F: `minecraft:flint`
        });
        event.shaped(
                `2x ${id}_fence_gate`,
                [
                        `FDF`,
                        `SBS`,
                        `SBS`
                ], {
                        B: `${id}_planks`,
                        S: "#forge:rods/wooden",
                        F: `gtceu:iron_screw`,
                        D: "#forge:tools/screwdrivers"
        });
        event.shaped(
                `${id}_door`,
                [
                        `BTD`,
                        `BRF`,
                        `BBS`
                ], {
                        B: `${id}_planks`,
                        S: "#forge:tools/saws",
                        F: `gtceu:iron_screw`,
                        D: "#forge:tools/screwdrivers",
                        T: `${id}_trapdoor`,
                        R: "gtceu:iron_ring"
        });
        event.shaped(
                `${id}_trapdoor`,
                [
                        `OBS`,
                        `BDB`,
                        `SBO`
                ], {
                        B: `${id}_planks`,
                        S: "#forge:rods/wooden",
                        D: "#forge:tools/screwdrivers",
                        O: "gtceu:iron_bolt"
        });
        event.shaped(
                `2x ${id}_trapdoor`,
                [
                        `OBS`,
                        `BDB`,
                        `SBO`
                ], {
                        B: `${id}_planks`,
                        S: "#forge:rods/wooden",
                        D: "#forge:tools/screwdrivers",
                        O: "gtceu:steel_bolt"
        });
        event.shaped(
                `2x ${id}_pressure_plate`,
                [
                        `WMW`,
                        `SPS`,
                        `WDW`
                ], {
                        W: `gtceu:wood_bolt`,
                        M: `#forge:tools/mallets`,
                        S: `${id}_slab`,
                        P: `gtceu:iron_spring`,
                        D: `#forge:tools/screwdrivers`
        });
        event.shaped(
                `6x ${id}_button`,
                [
                        `   `,
                        `SP `,
                        `   `
                ], {
                        P: `${id}_pressure_plate`,
                        S: `#forge:tools/saws`
        });
        
const namespace = id.split(':')[0];
const woodName = id.split(':')[1];

const log = `${namespace}:${woodName}_log`;
const strippedLog = `${namespace}:stripped_${woodName}_log`;

if (Item.exists(log) && Item.exists(strippedLog)) {
    event.recipes.create.cutting( strippedLog, log);
    event.recipes.create.cutting(`4x ${id}_planks`,strippedLog);
}
event.recipes.create.cutting(`2x ${id}_slab`, `${id}_planks`);

        event.recipes.gtceu.assembler(`${id}_stairs`)
            .itemInputs(`3x ${id}_planks`)
            .itemOutputs(`4x ${id}_stairs`)
            .duration(100)
            .EUt(4)
            .circuit(7);
        event.recipes.gtceu.cutter(`${id}_slabs_water`)
            .itemInputs(`${id}_planks`)
            .inputFluids(Fluid.of("minecraft:water", 4))
            .itemOutputs(`2x ${id}_slab`)
            .duration(400)
            .EUt(7)
        event.recipes.gtceu.cutter(`${id}_slabs_distilled_water`)
            .itemInputs(`${id}_planks`)
            .inputFluids(Fluid.of("gtceu:distilled_water", 3))
            .itemOutputs(`2x ${id}_slab`)
            .duration(300)
            .EUt(7)
        event.recipes.gtceu.cutter(`${id}_slabs_lubricant`)
            .itemInputs(`${id}_planks`)
            .inputFluids(Fluid.of("gtceu:lubricant", 1))
            .itemOutputs(`2x ${id}_slab`)
            .duration(200)
            .EUt(7)
        event.recipes.gtceu.assembler(`${id}_fence`)
            .itemInputs(`${id}_planks`)
            .itemOutputs(`${id}_fence`)
            .duration(100)
            .EUt(4)
            .circuit(13);
        event.recipes.gtceu.assembler(`${id}_fence_gate`)
            .itemInputs(`2x ${id}_planks`, "#forge:rods/wooden")
            .itemOutputs(`${id}_fence_gate`)
            .duration(100)
            .EUt(4)
            .circuit(2);
        event.recipes.gtceu.assembler(`${id}_door`)
            .itemInputs(`4x ${id}_planks`, `${id}_trapdoor`)
            .inputFluids(Fluid.of("gtceu:iron", 16))
            .itemOutputs(`${id}_door`)
            .duration(400)
            .EUt(4);
        event.recipes.gtceu.assembler(`${id}_trapdoor`)
            .itemInputs(`2x ${id}_planks`)
            .inputFluids(Fluid.of("gtceu:iron", 16))
            .itemOutputs(`${id}_trapdoor`)
            .duration(200)
            .EUt(4)
            .circuit(3);
        event.recipes.gtceu.assembler(`${id}_trapdoor_steel`)
            .itemInputs(`2x ${id}_planks`)
            .inputFluids(Fluid.of("gtceu:steel", 16))
            .itemOutputs(`2x ${id}_trapdoor`)
            .duration(200)
            .EUt(4)
            .circuit(3);
        event.recipes.gtceu.assembler(`${id}_pressure_plate`)
            .itemInputs(`2x ${id}_slab`, "gtceu:iron_spring")
            .itemOutputs(`2x ${id}_pressure_plate`)
            .duration(100)
            .EUt(4)
            .circuit(7);
        event.recipes.gtceu.cutter(`${id}_button_water`)
            .itemInputs(`${id}_pressure_plate`)
            .inputFluids(Fluid.of("minecraft:water", 4))
            .itemOutputs(`12x ${id}_button`)
            .duration(500)
        event.recipes.gtceu.cutter(`${id}_button_distilled_water`)
            .itemInputs(`${id}_pressure_plate`)
            .inputFluids(Fluid.of("gtceu:distilled_water", 3))
            .itemOutputs(`12x ${id}_button`)
            .duration(375)
            .EUt(7)
        event.recipes.gtceu.cutter(`${id}_button_lubricant`)
            .itemInputs(`${id}_pressure_plate`)
            .inputFluids(Fluid.of("gtceu:lubricant", 1))
            .itemOutputs(`12x ${id}_button`)
            .duration(250)
            .EUt(7)
    event.recipes.gtceu.macerator(`${id}_planks_recycling`)
            .itemInputs(`${id}_planks`)
            .itemOutputs("gtceu:wood_dust")
            .duration(98)
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
    event.recipes.gtceu.macerator(`${id}_stairs_recycling`)
            .itemInputs(`${id}_stairs`)
            .itemOutputs("3x gtceu:small_wood_dust")
            .duration(73)
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
    event.recipes.gtceu.macerator(`${id}_slabs_recycling`)
            .itemInputs(`${id}_slab`)
            .itemOutputs("2x gtceu:small_wood_dust")
            .duration(49)
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
    event.recipes.gtceu.macerator(`${id}_fence_recycling`)
            .itemInputs(`${id}_fence`)
            .itemOutputs("gtceu:wood_dust")
            .duration(98)
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
    event.recipes.gtceu.macerator(`${id}_fence_gate_recycling`)
            .itemInputs(`${id}_fence_gate`)
            .itemOutputs("2x gtceu:wood_dust")
            .duration(196)
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
    event.recipes.gtceu.macerator(`${id}_door_recycling`)
            .itemInputs(`${id}_door`)
            .itemOutputs("4x gtceu:wood_dust")
            .duration(392)
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
    event.recipes.gtceu.macerator(`${id}_pressure_plate_recycling`)
            .itemInputs(`${id}_pressure_plate`)
            .itemOutputs("gtceu:wood_dust")
            .duration(98)
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
    event.recipes.gtceu.macerator(`${id}_button_recycling`)
            .itemInputs(`${id}_button`)
            .itemOutputs("gtceu:tiny_wood_dust")
            .duration(10)
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
    }
});

woods.forEach((id, tag) => {
    if (id.includes('minecraft:') || id.includes('gtceu:') || !Item.exists(`${id}_sign`) || !Item.exists(`${id}_hanging_sign`)) return;
    else {
event.shaped(
                `${id}_sign`,
                [
                        `SSS`,
                        `sBs`,
                        `AWD`
                ], {
                        S: `${id}_slab`,
                        D: `#forge:tools/screwdrivers`,
                        A: `#forge:tools/saws`,
                        B: `${id}_planks`,
                        W: `#forge:rods/wooden`,
                        s: `gtceu:iron_screw`
        });
        event.shaped(
                `2x ${id}_sign`,
                [
                        `SSS`,
                        `sBs`,
                        `AWD`
                ], {
                        S: `${id}_slab`,
                        D: `#forge:tools/screwdrivers`,
                        A: `#forge:tools/saws`,
                        B: `${id}_planks`,
                        W: `#forge:rods/wooden`,
                        s: `gtceu:steel_screw`
        });
        
event.shaped(
                `${id}_hanging_sign`,
                [
                        `SSS`,
                        `C C`,
                        `RsR`
                ], {
                        R: `gtceu:iron_ring`,
                        S: `${id}_slab`,
                        C: `minecraft:chain`,
                        s: `${id}_sign`
        });
        event.shaped(
                `2x ${id}_hanging_sign`,
                [
                        `SSS`,
                        `C C`,
                        `RsR`
                ], {
                        R: `gtceu:steel_ring`,
                        S: `${id}_slab`,
                        C: `minecraft:chain`,
                        s: `${id}_sign`
        });

        event.recipes.gtceu.assembler(`${id}_sign`)
            .itemInputs(`2x ${id}_slab`, "#forge:rods/wooden")
            .inputFluids(Fluid.of("gtceu:iron", 16))
            .itemOutputs(`3x ${id}_sign`)
            .duration(200)
            .EUt(4)
            .circuit(4);
        event.recipes.gtceu.assembler(`${id}_sign_steel`)
            .itemInputs(`2x ${id}_slab`, "#forge:rods/wooden")
            .inputFluids(Fluid.of("gtceu:steel", 16))
            .itemOutputs(`5x ${id}_sign`)
            .duration(200)
            .EUt(4)
            .circuit(4);
        event.recipes.gtceu.assembler(`${id}_hanging_sign`)
            .itemInputs(`3x ${id}_slab`, `${id}_sign`, "2x minecraft:chain")
            .itemOutputs(`${id}_hanging_sign`)
            .duration(150)
            .EUt(4)
            .circuit(5);
    }
});


event.shaped(
            Item.of("minecraft:stick"),
                [
                    '   ',
                    ' L ',
                    ' F '
                ], {
                    F: "coregregation:flint_saw",
                    L: "#minecraft:planks",
        }).damageIngredient(['coregregation:flint_saw', 1]);
event.shaped(
            Item.of("minecraft:stick", 2),
                [
                    '   ',
                    ' L ',
                    ' F '
                ], {
                    F: "coregregation:flint_saw",
                    L: "#minecraft:logs",
        }).damageIngredient(['coregregation:flint_saw', 1]);
event.shaped(
            Item.of("minecraft:stick", 2),
                [
                    '   ',
                    ' L ',
                    ' F '
                ], {
                    F: "#forge:tools/saws",
                    L: "#minecraft:planks",
        });
event.shaped(
            Item.of("minecraft:stick", 4),
                [
                    '   ',
                    ' L ',
                    ' F '
                ], {
                    F: "#forge:tools/saws",
                    L: "#minecraft:logs",
        });





//framedblocks

        event.recipes.gtceu.assembler("framedblocks:framed_stairs")
            .itemInputs("3x framedblocks:framed_cube")
            .itemOutputs("4x framedblocks:framed_stairs")
            .duration(100)
            .EUt(4)
            .circuit(7);
        event.recipes.gtceu.cutter("framedblocks:framed_slabs_water")
            .itemInputs("framedblocks:framed_cube")
            .inputFluids(Fluid.of("minecraft:water", 4))
            .itemOutputs("2x framedblocks:framed_slab")
            .duration(400)
            .EUt(7)
        event.recipes.gtceu.cutter("framedblocks:framed_slabs_distilled_water")
            .itemInputs("framedblocks:framed_cube")
            .inputFluids(Fluid.of("gtceu:distilled_water", 3))
            .itemOutputs("2x framedblocks:framed_slab")
            .duration(300)
            .EUt(7)
        event.recipes.gtceu.cutter("framedblocks:framed_slabs_lubricant")
            .itemInputs("framedblocks:framed_cube")
            .inputFluids(Fluid.of("gtceu:lubricant", 1))
            .itemOutputs("2x framedblocks:framed_slab")
            .duration(200)
            .EUt(7)
        event.recipes.gtceu.assembler("framedblocks:framed_fence")
            .itemInputs("framedblocks:framed_cube")
            .itemOutputs("framedblocks:framed_fence")
            .duration(100)
            .EUt(4)
            .circuit(13);
        event.recipes.gtceu.assembler("framedblocks:framed_fence_gate")
            .itemInputs("2x framedblocks:framed_cube", "#forge:rods/wooden")
            .itemOutputs("framedblocks:framed_fence_gate")
            .duration(100)
            .EUt(4)
            .circuit(2);
        event.recipes.gtceu.assembler("framedblocks:framed_door")
            .itemInputs("4x framedblocks:framed_cube", "framedblocks:framed_trapdoor")
            .inputFluids(Fluid.of("gtceu:iron", 16))
            .itemOutputs("framedblocks:framed_door")
            .duration(400)
            .EUt(4);
        event.recipes.gtceu.assembler("framedblocks:framed_trapdoor")
            .itemInputs("2x framedblocks:framed_cube")
            .inputFluids(Fluid.of("gtceu:iron", 16))
            .itemOutputs("framedblocks:framed_trapdoor")
            .duration(200)
            .EUt(4)
            .circuit(3);
        event.recipes.gtceu.assembler("framedblocks:framed_trapdoor_steel")
            .itemInputs("2x framedblocks:framed_cube")
            .inputFluids(Fluid.of("gtceu:steel", 16))
            .itemOutputs("2x framedblocks:framed_trapdoor")
            .duration(200)
            .EUt(4)
            .circuit(3);
        event.recipes.gtceu.assembler("framedblocks:framed_pressure_plate")
            .itemInputs("2x framedblocks:framed_slab", "gtceu:iron_spring")
            .itemOutputs("2x framedblocks:framed_pressure_plate")
            .duration(100)
            .EUt(4)
            .circuit(7);
        event.recipes.gtceu.cutter("framedblocks:framed_button_water")
            .itemInputs("framedblocks:framed_pressure_plate")
            .inputFluids(Fluid.of("minecraft:water", 4))
            .itemOutputs("12x framedblocks:framed_button")
            .duration(500)
        event.recipes.gtceu.cutter("framedblocks:framed_button_distilled_water")
            .itemInputs("framedblocks:framed_pressure_plate")
            .inputFluids(Fluid.of("gtceu:distilled_water", 3))
            .itemOutputs("12x framedblocks:framed_button")
            .duration(375)
            .EUt(7)
        event.recipes.gtceu.cutter("framedblocks:framed_button_lubricant")
            .itemInputs("framedblocks:framed_pressure_plate")
            .inputFluids(Fluid.of("gtceu:lubricant", 1))
            .itemOutputs("12x framedblocks:framed_button")
            .duration(250)
            .EUt(7)
    event.recipes.gtceu.macerator("framedblocks:framed_cube_recycling")
            .itemInputs("framedblocks:framed_cube")
            .itemOutputs("gtceu:wood_dust")
            .duration(98)
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
    event.recipes.gtceu.macerator("framedblocks:framed_stairs_recycling")
            .itemInputs("framedblocks:framed_stairs")
            .itemOutputs("3x gtceu:small_wood_dust")
            .duration(73)
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
    event.recipes.gtceu.macerator("framedblocks:framed_slabs_recycling")
            .itemInputs("framedblocks:framed_slab")
            .itemOutputs("2x gtceu:small_wood_dust")
            .duration(49)
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
    event.recipes.gtceu.macerator("framedblocks:framed_fence_recycling")
            .itemInputs("framedblocks:framed_fence")
            .itemOutputs("gtceu:wood_dust")
            .duration(98)
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
    event.recipes.gtceu.macerator("framedblocks:framed_fence_gate_recycling")
            .itemInputs("framedblocks:framed_fence_gate")
            .itemOutputs("2x gtceu:wood_dust")
            .duration(196)
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
    event.recipes.gtceu.macerator("framedblocks:framed_door_recycling")
            .itemInputs("framedblocks:framed_door")
            .itemOutputs("4x gtceu:wood_dust")
            .duration(392)
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
    event.recipes.gtceu.macerator("framedblocks:framed_pressure_plate_recycling")
            .itemInputs("framedblocks:framed_pressure_plate")
            .itemOutputs("gtceu:wood_dust")
            .duration(98)
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
    event.recipes.gtceu.macerator("framedblocks:framed_button_recycling")
            .itemInputs("framedblocks:framed_button")
            .itemOutputs("gtceu:tiny_wood_dust")
            .duration(10)
            .EUt(2)
            .category(GTRecipeCategories.MACERATOR_RECYCLING)
        event.recipes.gtceu.assembler("framedblocks:framed_sign")
            .itemInputs("2x framedblocks:framed_slab", "#forge:rods/wooden")
            .inputFluids(Fluid.of("gtceu:iron", 16))
            .itemOutputs("3x framedblocks:framed_sign")
            .duration(200)
            .EUt(4)
            .circuit(4);
        event.recipes.gtceu.assembler("framedblocks:framed_sign_steel")
            .itemInputs("2x framedblocks:framed_slab", "#forge:rods/wooden")
            .inputFluids(Fluid.of("gtceu:steel", 16))
            .itemOutputs("5x framedblocks:framed_sign")
            .duration(200)
            .EUt(4)
            .circuit(4);
        event.recipes.gtceu.assembler("framedblocks:framed_hanging_sign")
            .itemInputs("3x framedblocks:framed_slab", "framedblocks:framed_sign", "2x minecraft:chain")
            .itemOutputs("framedblocks:framed_hanging_sign")
            .duration(150)
            .EUt(4)
            .circuit(5);







});
