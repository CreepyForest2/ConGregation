ServerEvents.recipes(event => {

    //bricks
    event.recipes.gtceu.extractor("mud_bricks_extracting")
        .itemInputs("minecraft:mud_bricks")
        .itemOutputs("4x coregregation:mud_brick")
        .duration(300)
        .EUt(2)
        .category(GTRecipeCategories.EXTRACTOR_RECYCLING);
    event.recipes.gtceu.extractor("seared_bricks_extracting")
        .itemInputs("tconstruct:seared_bricks")
        .itemOutputs("4x tconstruct:seared_brick")
        .duration(300)
        .EUt(3)
        .category(GTRecipeCategories.EXTRACTOR_RECYCLING);


})