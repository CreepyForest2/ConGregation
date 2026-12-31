ServerEvents.recipes(event => {

    //primitive blast furnace
       //steam sulfur

    event.recipes.gtceu.primitive_blast_furnace('steam_sulfur_making_coal')
    .itemInputs('5x gtceu:raw_pyrite', ('2x minecraft:coal'))
    .itemOutputs('4x minecraft:iron_ingot')
    .chancedOutput('gtceu:sulfur_dust', 1800, 0)
    .duration(600)
    event.recipes.gtceu.primitive_blast_furnace('steam_sulfur_making_coal_dust')
    .itemInputs('5x gtceu:raw_pyrite', ('2x gtceu:coal_dust'))
    .itemOutputs('4x minecraft:iron_ingot')
    .chancedOutput('gtceu:sulfur_dust', 1800, 0)
    .duration(600)

    event.recipes.gtceu.primitive_blast_furnace('steam_sulfur_making_charcoal')
    .itemInputs('5x gtceu:raw_pyrite', ('2x minecraft:charcoal'))
    .itemOutputs('4x minecraft:iron_ingot')
    .chancedOutput('gtceu:sulfur_dust', 1800, 0)
    .duration(600)
    event.recipes.gtceu.primitive_blast_furnace('steam_sulfur_making_charcoal_dust')
    .itemInputs('5x gtceu:raw_pyrite', ('2x gtceu:charcoal_dust'))
    .itemOutputs('4x minecraft:iron_ingot')
    .chancedOutput('gtceu:sulfur_dust', 1800, 0)
    .duration(600)



    event.recipes.gtceu.primitive_blast_furnace('steam_sulfur_making_coke')
    .itemInputs('5x gtceu:raw_pyrite', 'gtceu:coke_gem')
    .itemOutputs('4x minecraft:iron_ingot')
    .chancedOutput('gtceu:sulfur_dust', 1800, 0)
    .duration(400)
    event.recipes.gtceu.primitive_blast_furnace('steam_sulfur_making_coke_dust')
    .itemInputs('5x gtceu:raw_pyrite', 'gtceu:coke_dust')
    .itemOutputs('4x minecraft:iron_ingot')
    .chancedOutput('gtceu:sulfur_dust', 1800, 0)
    .duration(400)

    
})