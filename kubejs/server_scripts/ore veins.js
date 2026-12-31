const aaa = Java.loadClass("net.creepyforest.coregregation.api.materials.ores.CoreGregationOres");

GTCEuServerEvents.oreVeins(event => {

    //modyfing
    event.modify("gtceu:nickel_vein", vein => {
        vein.layer("netherrack");
        vein.dimensions("minecraft:the_nether");
        vein.biomes("#minecraft:is_nether");
        vein.heightRangeUniform(0, 100);
    });

    event.modify("gtceu:galena_vein", vein => {
        vein.layer("netherrack");
        vein.dimensions("minecraft:the_nether");
        vein.biomes("#minecraft:is_nether");
        vein.heightRangeUniform(0, 100);
    });

    //adding
    
    event.add("nether/light_oilsands", vein => {
        vein.weight(55);
        vein.density(0.25);
        vein.clusterSize(35);
        vein.layer("netherrack");
        vein.dimensions("minecraft:the_nether");
        vein.biomes("#minecraft:is_nether");
        vein.heightRangeUniform(20, 75);
        vein.layeredVeinGenerator(generator => generator
            .buildLayerPattern(pattern => pattern
                .layer(l => l.weight(2).mat(aaa.LightOilSands).size(1, 1))
                .layer(l => l.weight(2).mat(GTMaterials.Oilsands).size(1, 2))
            )
        )
        vein.surfaceIndicatorGenerator(indicator => indicator
            .surfaceRock(GTMaterials.Oilsands)
            .placement("above")
        )
    })
});