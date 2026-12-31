ServerEvents.recipes(event => {

    event.shaped(Item.of('coregregation:bloomery'), [
        'BPB',
        'PWP',
        'BPB'
    ], {
        W: '#forge:tools/wrenches',
        P: 'gtceu:iron_plate',
        B: 'minecraft:mud_bricks'
    });
});