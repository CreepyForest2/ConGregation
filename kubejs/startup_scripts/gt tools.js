GTCEuStartupEvents.materialModification(event => {
    if (GTMaterials.Flint.hasProperty(PropertyKey.TOOL)) {
        GTMaterials.Flint.removeProperty(PropertyKey.TOOL);
    }
    GTMaterials.Flint.setProperty(PropertyKey.TOOL, 
        ToolProperty.Builder.of(4, 4, 64, 0,
        [
            GTToolType.SWORD,
            GTToolType.PICKAXE,
            GTToolType.AXE,
            GTToolType.SHOVEL,
            GTToolType.HOE,
            GTToolType.MORTAR

        ]
    ).build());
   
    if (GTMaterials.Cobalt.hasProperty(PropertyKey.TOOL)) {
        GTMaterials.Cobalt.removeProperty(PropertyKey.TOOL);
    }
    GTMaterials.Cobalt.setProperty(PropertyKey.TOOL, 
        ToolProperty.Builder.of(8, 9, 1436, 3,
        [
		GTToolType.AXE,
		GTToolType.PICKAXE,
		GTToolType.BUTCHERY_KNIFE,
		GTToolType.SWORD,
		GTToolType.SHOVEL,
		GTToolType.SHOVEL,
		GTToolType.SPADE,
		GTToolType.MINING_HAMMER,
		GTToolType.HOE,
		GTToolType.KNIFE,
		GTToolType.BUZZSAW,
		GTToolType.SCYTHE,
		GTToolType.DRILL_LV,
		GTToolType.DRILL_MV,
		GTToolType.DRILL_HV,
		GTToolType.DRILL_EV,
		GTToolType.DRILL_IV,
		GTToolType.CHAINSAW_LV,
		GTToolType.CROWBAR,
        ]
    ).build());
    if (GTMaterials.WroughtIron.hasProperty(PropertyKey.TOOL)) {
        GTMaterials.WroughtIron.removeProperty(PropertyKey.TOOL);
    }
    GTMaterials.WroughtIron.setProperty(PropertyKey.TOOL, 
        ToolProperty.Builder.of(6, 7, 384, 1,
        [
    	GTToolType.AXE,
		GTToolType.PICKAXE,
		GTToolType.HARD_HAMMER,
		GTToolType.BUTCHERY_KNIFE,
		GTToolType.SWORD,
		GTToolType.SHOVEL,
		GTToolType.SHOVEL,
		GTToolType.SPADE,
		GTToolType.MINING_HAMMER,
		GTToolType.HOE,
		GTToolType.KNIFE,
		GTToolType.BUZZSAW,
		GTToolType.SCYTHE,
		GTToolType.MORTAR,
		GTToolType.WIRE_CUTTER,
		GTToolType.WIRE_CUTTER_LV,
		GTToolType.WIRE_CUTTER_HV,
		GTToolType.WIRE_CUTTER_IV,
		GTToolType.DRILL_LV,
		GTToolType.DRILL_MV,
		GTToolType.DRILL_HV,
		GTToolType.SAW,
		GTToolType.FILE,
		GTToolType.DRILL_EV,
		GTToolType.DRILL_IV,
		GTToolType.SCREWDRIVER,
		GTToolType.SCREWDRIVER_LV,
		GTToolType.CHAINSAW_LV,
		GTToolType.WRENCH,
		GTToolType.WRENCH_LV,
		GTToolType.WRENCH_HV,
		GTToolType.WRENCH_IV,
		GTToolType.CROWBAR,
        ]
    ).build());

});