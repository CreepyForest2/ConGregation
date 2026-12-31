LootJS.modifiers((event) => {

    //blocks
    event.addBlockLootModifier("#minecraft:leaves")
        .matchMainHand(ItemFilter.custom(item => item.isEmpty()))
        .randomChance(0.2)
        .addLoot("minecraft:stick")
            


    event.addBlockLootModifier("minecraft:gravel").removeLoot("minecraft:flint");


 //items
    event.addEntityLootModifier("minecraft:sheep")
    .matchMainHand("#forge:tools/butchery_knives")
         .randomChance(0.4)
    .addLoot("farm_and_charm:lamb_ham");
    event.addEntityLootModifier("minecraft:pig")
    .matchMainHand("#forge:tools/butchery_knives")
         .randomChance(0.4)
    .addLoot("farmersdelight:ham");
});