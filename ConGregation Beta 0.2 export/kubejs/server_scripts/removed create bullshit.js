ServerEvents.tags('fluid', event => {
    event.remove("create:fan_processing_catalysts/blasting", "minecraft:lava");
});
ServerEvents.tags('item', event => {
    event.remove("create:fan_processing_catalysts/smoking", "minecraft:fire");
});