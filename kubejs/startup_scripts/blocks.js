StartupEvents.registry("block", event => {
    event.create("cartridge_case", "cardinal")
        .displayName("Cartridge Case")
        .soundType("metal")
        .renderType("cutout")
        .box(3, 0, 3, 13, 16, 13)
        .tag("mineable/pickaxe")
        .requiresTool(true);
})
BlockEvents.modification(e => {
  e.modify('ae2:sky_stone_block', block => {
    block.destroySpeed = 2.0
  })
})