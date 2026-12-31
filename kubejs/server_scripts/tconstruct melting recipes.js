ServerEvents.recipes(event => {


event.recipes.exnihilosequentia.sifting('minecraft:gravel', 'exnihilosequentia:iron_pieces', [
  {
      chance: 0.1,
      mesh: 'string'
  },
  ],
  false
);
event.recipes.exnihilosequentia.sifting('minecraft:gravel', 'exnihilosequentia:copper_pieces', [
  {
      chance: 0.15,
      mesh: 'string'
  },
  ],
  false
);

    /*
     Ore melting logic
    */


    /*
    Depending on what the ore yields, it will melt faster or slower, according to these constants (idc about constant naming conventions)
    */

    const yieldsIron = 3;
    const yieldsCopper = 3.35;
    const yieldsGold = 10;
    const yieldsTin = 6.1;
    const yieldsLead = 10.55;
    const yieldsSilver = 5.75;
    const yieldsNickel = 3.1;
    const yieldsZinc = 3.35;



    //function for metling the ores
    const meltOres = (material, part, mbAmount, temperature, baseTimeToMeltPart, TimeToMeltOre) => {

    /*prevent wasting performance by making recipes for 
    items that don't exist (and spamming the log)
    by checking first if the item exists*/ 
        if (Item.exists(`gtceu:${part}`)) {
            event.custom({
                type: 'tconstruct:melting',
                ingredient: 
                { item: `gtceu:${part}`},
                result: 
                { amount: mbAmount, fluid:`gtceu:${material}`},
                temperature: temperature,
                time: Math.max(1, Math.round(baseTimeToMeltPart * TimeToMeltOre) * 4) //if time to melt is less than 1, we default to 1
            });
        };
    };


    //declaring the arguments
    const ores = (oreName, material, temperature, TimeToMeltOre) => {
        const orePart = (part, mbAmount, baseTimeToMeltPart) => {
            meltOres(material, part, mbAmount, temperature, baseTimeToMeltPart, TimeToMeltOre);
        };


        orePart(`raw_${oreName}`, 144, 1);
        orePart(`raw_${oreName}_block`, 1296, 9);
        orePart(`${oreName}_dust`, 144, 1);

        orePart(`${oreName}_ore`, 144, 1);
        orePart(`granite_${oreName}_ore`, 144, 1);
        orePart(`diorite_${oreName}_ore`, 144, 1);
        orePart(`andesite_${oreName}_ore`, 144, 1);
        orePart(`red_granite_${oreName}_ore`, 144, 1);
        orePart(`marble_${oreName}_ore`, 144, 1);
        orePart(`deepslate_${oreName}_ore`, 144, 1);
        orePart(`tuff_${oreName}_ore`, 144, 1);
        orePart(`sand_${oreName}_ore`, 144, 1);
        orePart(`red_sand_${oreName}_ore`, 144, 1);
        orePart(`gravel_${oreName}_ore`, 144, 1);
        orePart(`basalt_${oreName}_ore`, 288, 2);
        orePart(`netherrack_${oreName}_ore`, 288, 2);
        orePart(`blackstone_${oreName}_ore`, 288, 2);
        orePart(`endstone_${oreName}_ore`, 288, 2);
    };

    //material definitions
    ores("bornite", "copper", 1083, yieldsCopper);
    ores("chalcocite", "copper", 1083, yieldsCopper);
    ores("chalcopyrite", "copper", 1083, yieldsCopper);
    ores("copper", "copper", 1083, yieldsCopper);
    ores("malachite", "copper", 1083, yieldsCopper);
    ores("tetrahedrite", "copper", 1083, yieldsCopper);

    ores("basaltic_mineral_sand", "iron", 1538, yieldsIron);
    ores("goethite", "iron", 1538, yieldsIron);
    ores("granitic_mineral_sand", "iron", 1538, yieldsIron);
    ores("hematite", "iron", 1538, yieldsIron);
    ores("magnetite", "iron", 1538, yieldsIron);
    ores("pyrite", "iron", 1538, yieldsIron);
    ores("yellow_limonite", "iron", 1538, yieldsIron);

    ores("gold", "gold", 1064, yieldsGold)

    ores("cassiterite", "tin", 232, yieldsTin);
    ores("cassiterite_sand", "tin", 232, yieldsTin);
    ores("tin", "tin", 232, yieldsTin);

    ores("lead", "lead", 327, yieldsLead);
    ores("galena", "lead", 327, yieldsLead);

    ores("silver", "silver", 961, yieldsSilver);

    ores("garnierite", "nickel", 1455, yieldsNickel);
    ores("nickel", "nickel", 1455, yieldsNickel);
    ores("pentlandite", "nickel", 1455, yieldsNickel);

    ores("sphalerite", "zinc", 419, yieldsZinc);

    //easier to make dedicated recipes for vanilla ores
    event.custom({
        type: 'tconstruct:melting',
        ingredient: {item: "minecraft:raw_iron"},
        result: { amount: 144, fluid:"gtceu:iron"},
        temperature: 1538,
        time: 12 
    });
   event.custom({
        type: 'tconstruct:melting',
        ingredient: {item: "minecraft:raw_iron_block"},
        result: { amount: 1296, fluid:"gtceu:iron"},
        temperature: 1538,
        time: 27 * 4 
    });
    event.custom({
        type: 'tconstruct:melting',
        ingredient: {item: "minecraft:raw_copper"},
        result: { amount: 144, fluid:"gtceu:copper"},
        temperature: 1083,
        time: 3.35 * 4 
    });
   event.custom({
        type: 'tconstruct:melting',
        ingredient: {item: "minecraft:raw_copper_block"},
        result: { amount: 1296, fluid:"gtceu:copper"},
        temperature: 1083,
        time: 3.35 * 9 * 4 
    });
    event.custom({
        type: 'tconstruct:melting',
        ingredient: {item: "minecraft:raw_gold"},
        result: { amount: 144, fluid:"gtceu:gold"},
        temperature: 1064,
        time: 40 
    });
   event.custom({
        type: 'tconstruct:melting',
        ingredient: {item: "minecraft:raw_gold_block"},
        result: { amount: 1296, fluid:"gtceu:gold"},
        temperature: 1064,
        time: 90 * 4 
    });






//tool parts melting









//random, to deprecate
{
event.custom({
  type: 'tconstruct:melting',
  ingredient: 
    { item: 'gtceu:copper_pickaxe'},
  result: 
    { amount: 432, fluid:'gtceu:copper'},
      temperature: 1083,
      time: 200,
});

event.custom({
  type: 'tconstruct:melting',
  ingredient: 
    { item: 'gtceu:copper_axe'},
  result: 
    { amount: 432, fluid:'gtceu:copper'},
      temperature: 1083,
      time: 200,
});

event.custom({
  type: 'tconstruct:melting',
  ingredient: 
    { item: 'gtceu:copper_shovel'},
  result: 
    { amount: 144, fluid:'gtceu:copper'},
      temperature: 1083,
      time: 200,
});

event.custom({
  type: 'tconstruct:melting',
  ingredient: 
    { item: 'gtceu:copper_sword'},
  result: 
    { amount: 288, fluid:'gtceu:copper'},
      temperature: 1083,
      time: 200,
});

event.custom({
  type: 'tconstruct:melting',
  ingredient: 
    { item: 'gtceu:copper_hoe'},
  result: 
    { amount: 288, fluid:'gtceu:copper'},
      temperature: 1083,
      time: 200,
});

event.custom({
  type: 'tconstruct:melting',
  ingredient: 
    { item: 'gtceu:copper_helmet'},
  result: 
    { amount: 720, fluid:'gtceu:copper'},
      temperature: 1083,
      time: 200,
});

event.custom({
  type: 'tconstruct:melting',
  ingredient: 
    { item: 'gtceu:copper_chestplate'},
  result: 
    { amount: 1152, fluid:'gtceu:copper'},
      temperature: 1083,
      time: 200,
});

event.custom({
  type: 'tconstruct:melting',
  ingredient: 
    { item: 'gtceu:copper_leggings'},
  result: 
    { amount: 1008, fluid:'gtceu:copper'},
      temperature: 1083,
      time: 200,
});

event.custom({
  type: 'tconstruct:melting',
  ingredient: 
    { item: 'gtceu:copper_boots'},
  result: 
    { amount: 576, fluid:'gtceu:copper'},
      temperature: 1083,
      time: 200,
});

event.custom({
  type: 'tconstruct:melting',
  ingredient: 
    { item: 'minecraft:bell'},
  result: 
    { amount: 72, fluid:'gtceu:bronze'},
      temperature: 927,
      time: 200,
});
}
    
    


    //function for melting materials
    
    const materialMelting = (material, part, mbAmount, meltingTemperature, baseTimeToMeltPart, timeToMeltMaterial) => {

        if (Item.exists(`gtceu:${part}`)) {

            event.custom({
                type: 'tconstruct:melting',
                ingredient: {item: `gtceu:${part}`},
                result: { amount: mbAmount, fluid:`gtceu:${material}`},
                temperature: meltingTemperature,
                time: Math.max(1, Math.round(baseTimeToMeltPart * timeToMeltMaterial) * 4) //if time to melt is less than 1, we default to 1
                //a smeltery tick is 4 ticks... for some reason
            });
        }
    }

//easier to give vanilla materials their own recipes than to modify the function 
    event.custom({
        type: 'tconstruct:melting',
        ingredient: {item: "minecraft:iron_ingot"},
        result: { amount: 144, fluid:"gtceu:iron"},
        temperature: 1538,
        time: 2.8 * 4 
    });
    event.custom({
        type: 'tconstruct:melting',
        ingredient: {item: "minecraft:copper_ingot"},
        result: { amount: 144, fluid:"gtceu:copper"},
        temperature: 1083,
        time: 3.15 * 4 
    });
    event.custom({
        type: 'tconstruct:melting',
        ingredient: {item: "minecraft:gold_ingot"},
        result: { amount: 144, fluid:"gtceu:gold"},
        temperature: 1064,
        time: 9.8 * 4 
    });
    event.custom({
        type: 'tconstruct:melting',
        ingredient: {item: "minecraft:iron_block"},
        result: { amount: 144, fluid:"gtceu:iron"},
        temperature: 1538,
        time: 2.8 * 4 * 9 
    });
    event.custom({
        type: 'tconstruct:melting',
        ingredient: {item: "minecraft:copper_block"},
        result: { amount: 144, fluid:"gtceu:copper"},
        temperature: 1083,
        time: 3.15 * 4 * 9 
    });
    event.custom({
        type: 'tconstruct:melting',
        ingredient: {item: "minecraft:gold_block"},
        result: { amount: 144, fluid:"gtceu:gold"},
        temperature: 1064,
        time: 9.8 * 4 * 9 
    });


const tconMaterials = [
    'copper', 'iron', 'lead', 'silver', 'electrum',
    'bronze', 'invar', 'cobalt', 'steel'
];

    //function for melting tool parts 
const toolPartMelting = (material, part, mbAmount, meltingTemperature, baseTimeToMeltPart, timeToMeltMaterial) => {


if (Item.exists(part) && tconMaterials.includes(material)) {
    event.custom({        
        type: 'tconstruct:melting',
        ingredient: {
            type: "forge:partial_nbt",
            item: part, 
             nbt: `{Material:"tconstruct:${material}"}`,
        },
        result: {
            amount: mbAmount,
            fluid: `gtceu:${material}`
        },
        temperature: meltingTemperature,
        time: Math.max(1, Math.round(baseTimeToMeltPart * timeToMeltMaterial) * 4)
    });
}
}

const materials = (material, meltingTemperature, timeToMeltMaterial) => {   

        const parts = (part, mbAmount, baseTimeToMeltPart) => {
            materialMelting(material, part, mbAmount, meltingTemperature, baseTimeToMeltPart, timeToMeltMaterial);
        }



const toolParts = [
    ['tconstruct:pick_head', 288, 2],
    ['tconstruct:small_axe_head', 288, 2],
    ['tconstruct:small_blade', 288, 2],
    ['tconstruct:adze_head', 288, 2],
    ['tconstruct:hammer_head', 1152, 8],
    ['tconstruct:broad_axe_head', 1152, 8],
    ['tconstruct:broad_blade', 1152, 8],
    ['tconstruct:tool_handle', 144, 1],
    ['tconstruct:tool_binding', 144, 1],
    ['tconstruct:tough_handle', 432, 3],
    ['tconstruct:large_plate', 576, 8],
    ['tconstruct:tough_binding', 432, 3],
    ['tconstruct:bow_limb', 288, 2],
    ['tconstruct:bow_grip', 288, 2],
    ['tconstruct:helmet_plating', 288, 2],
    ['tconstruct:chestplate_plating', 864, 6],
    ['tconstruct:leggings_plating', 720, 5],
    ['tconstruct:boots_plating', 288, 2],
    ['tconstruct:maille', 288, 2],
    ['tinkers_things:large_repair_kit', 1152, 8],
    ['tinkers_things:shield_plating', 432, 3],
    ['tconstruct:repair_kit', 144, 1]
];

toolParts.forEach(([part, mbAmount, baseTimeToMeltPart]) => { toolPartMelting(material, part, mbAmount, meltingTemperature, baseTimeToMeltPart, timeToMeltMaterial); });

        parts(`${material}_ingot`, 144, 1);
        parts(`${material}_plate`, 144, 1);
        parts(`${material}_dust`, 144, 1);
        parts(`${material}_spring`, 144, 1);
        parts(`${material}_rotor`, 576, 4);
        parts(`${material}_buzz_saw_blade`, 576, 4);
        parts(`${material}_block`, 1296, 9);
        parts(`${material}_ring`, 36, 0.25);
        parts(`${material}_bolt`, 18, 0.125);
        parts(`${material}_screw`, 16, 0.111);
        parts(`${material}_round`, 16, 0.111);
        parts(`${material}_turbine_blade`, 1440, 10);
        parts(`${material}_rod`, 72, 0.5);
        parts(`${material}_foil`, 36, 0.25);

        parts(`small_${material}_gear`, 144, 1)
        parts(`long_${material}_rod`, 144, 1)
        parts(`double_${material}_plate`, 288, 2)
        parts(`magnetic_${material}_dust`, 144, 1)
        parts(`magnetic_${material}_ingot`, 144, 1)
        parts(`magnetic_${material}_plate`, 144, 1)
        parts(`magnetic_${material}_rod`, 72, 1)
        parts(`magnetic_${material}_bolt`, 18, 1)
        parts(`magnetic_${material}_screw`, 16, 1)
        parts(`magnetic_${material}_block`, 1296, 1)
    }

        materials("cobalt", 1495, 2.95);
        materials("tin", 232, 5.9);
        materials("lead", 327, 10.35);
        materials("silver", 961, 5.35);
        materials("nickel", 1455, 2.9);
        materials("zinc", 419, 3.25);
        materials("bronze", 927, 3.8);
        materials("brass", 982, 3.15);
        materials("electrum", 1012, 7.55);
        materials("invar", 1427, 2.8);
        materials("gold", 1064, 9.8);
        materials("copper", 1083, 3.15);
        materials("iron", 1538, 2.8);
        materials("steel", 1578, 16.34);














//sticla(glass)
event.custom({
  type: 'tconstruct:melting',
  ingredient: 
    { tag: 'forge:glass/colorless'},
  result: 
    { amount: 1296, fluid:'gtceu:glass'},
      temperature: 1503,
      time: 20,
});
event.custom({
  type: 'tconstruct:melting',
  ingredient: 
    { tag: 'forge:glass_panes/colorless'},
  result: 
    { amount: 324, fluid:'gtceu:glass'},
      temperature: 1503,
      time: 200,
});
event.custom({
  type: 'tconstruct:melting',
  ingredient: 
    { item: 'minecraft:glass_bottle'},
  result: 
    { amount: 144, fluid:'gtceu:glass'},
      temperature: 1503,
      time: 200,
});
event.custom({
  type: 'tconstruct:melting',
  ingredient: 
    { item: 'gtceu:glass_dust'},
  result: 
    { amount: 144, fluid:'gtceu:glass'},
      temperature: 1503,
      time: 200,
});



//obsidian
event.custom({
  type: 'tconstruct:melting',
  ingredient: 
    { tag: 'chipped:obsidian'},
  result: 
    { amount: 1296, fluid:'tconstruct:molten_obsidian'},
      temperature: 907,
      time: 200,
});
event.custom({
  type: 'tconstruct:melting',
  ingredient: 
    { item: 'tconstruct:obsidian_pane'},
  result: 
    { amount: 324, fluid:'tconstruct:molten_obsidian'},
      temperature: 1503,
      time: 200,
});
event.custom({
  type: 'tconstruct:melting',
  ingredient: 
    { item: 'minecraft:magma_cream'},
  result: 
    { amount: 324, fluid:'tconstruct:magma'},
      temperature: 1503,
      time: 200,
});
event.custom({
  type: 'tconstruct:melting',
  ingredient: 
    { item: 'minecraft:magma_block'},
  result: 
    { amount: 1296, fluid:'tconstruct:magma'},
      temperature: 1503,
      time: 200,
});




//aliaje(alloys)

event.custom({
  type: "tconstruct:alloy",
  inputs: [
 {
      amount: 144,
      fluid: "gtceu:zinc"
    },
    {
      amount: 432,
      fluid: "gtceu:copper"
    }
  ],
  result: {
    amount: 432,
    fluid: "gtceu:brass"
  },
  temperature: 982
});
event.custom({
  type: "tconstruct:alloy",
  inputs: [
    {
      amount: 640,
      fluid: "gtceu:steam"
    },
    {
        amount: 1,
        fluid: "water"
    }
  ],
    
  result: {
    amount: 4,
    fluid: "gtceu:distilled_water"
  },
  temperature: 982
});

//blazingblood
event.custom({
  type: 'tconstruct:melting',
  ingredient: 
    { item: 'minecraft:blaze_rod'},
  result: 
    { amount: 144, fluid:'tconstruct:blazing_blood'},
      temperature: 973,
      time: 150,
});
event.custom({
  type: 'tconstruct:melting',
  ingredient: 
    { item: 'minecraft:blaze_powder'},
  result: 
    { amount: 36, fluid:'tconstruct:blazing_blood'},
      temperature: 973,
      time: 150,
});


//casting

event.custom({
type: "tconstruct:casting_basin",
  cooling_time: 195,
  fluid: {
    amount: 1296,
    fluid: "gtceu:glass"
  },
  result: {
    item: "tconstruct:clear_glass"
  }
});
event.custom({
type: "tconstruct:casting_basin",
  cooling_time: 195,
  fluid: {
    amount: 1296,
    fluid: "tconstruct:molten_obsidian"
  },
  result: {
    item: "minecraft:obsidian"
  }
});
event.custom({
type: "tconstruct:casting_basin",
  cooling_time: 195,
  fluid: {
    amount: 1296,
    fluid: "tconstruct:magma"
  },
  result: {
    item: "minecraft:magma_block"
  }
});



event.custom({
type: "tconstruct:casting_basin",
cast: {
 tag: "minecraft:sand"
},
cast_consumed: true,
  cooling_time: 195,
  fluid: {
    amount: 1152,
    fluid: "tconstruct:liquid_soul"
  },
  result: {
    item: "minecraft:soul_sand"
  }
});






event.custom({
type: "tconstruct:casting_basin",
cast: {
 tag: "minecraft:planks"
},
cast_consumed: true,
  cooling_time: 195,
  fluid: {
    amount: 1296,
    fluid: "tconstruct:molten_obsidian"
  },
  result: {
    item: "tconstruct:nahuatl"
  }
});

event.custom({
type: "tconstruct:casting_basin",
cast: {
 tag: "minecraft:planks"
},
cast_consumed: true,
  cooling_time: 195,
  fluid: {
    amount: 324,
    fluid: "tconstruct:blazing_blood"
  },
  result: {
    item: "tconstruct:blazewood"
  }
});








});