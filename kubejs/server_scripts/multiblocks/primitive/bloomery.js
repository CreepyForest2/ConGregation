ServerEvents.recipes((event) => {

  //wrought iron

    //ingot
  event.recipes.gtceu.bloomery('wrought_iron_ingot_coal')
    .itemInputs('minecraft:iron_ingot', ('2x minecraft:coal'))
    .itemOutputs('gtceu:wrought_iron_ingot', 'gtceu:tiny_dark_ash_dust')
    .duration(800)   
  event.recipes.gtceu.bloomery('wrought_iron_ingot_coal_dust')
    .itemInputs('minecraft:iron_ingot', ('2x gtceu:coal_dust'))
    .itemOutputs('gtceu:wrought_iron_ingot', 'gtceu:tiny_dark_ash_dust')
    .duration(800) 
    
  event.recipes.gtceu.bloomery('wrought_iron_ingot_charcoal')
    .itemInputs('minecraft:iron_ingot', ('2x minecraft:charcoal'))
    .itemOutputs('gtceu:wrought_iron_ingot', 'gtceu:tiny_dark_ash_dust')
    .duration(800)   
  event.recipes.gtceu.bloomery('wrought_iron_ingot_charcoal_dust')
    .itemInputs('minecraft:iron_ingot', ('2x gtceu:charcoal_dust'))
    .itemOutputs('gtceu:wrought_iron_ingot', 'gtceu:tiny_dark_ash_dust')
    .duration(800)

  event.recipes.gtceu.bloomery('wrought_iron_ingot_coke')
    .itemInputs('minecraft:iron_ingot', 'gtceu:coke_gem')
    .itemOutputs('gtceu:wrought_iron_ingot')
    .chancedOutput('gtceu:ash_dust', 1111, 0)
    .duration(600)   
  event.recipes.gtceu.bloomery('wrought_iron_ingot_coke_dust')
    .itemInputs('minecraft:iron_ingot', 'gtceu:coke_dust')
    .itemOutputs('gtceu:wrought_iron_ingot')
    .chancedOutput('gtceu:ash_dust', 1111, 0)
    .duration(600)

    //block
  event.recipes.gtceu.bloomery('wrought_iron_block_coal')
    .itemInputs('minecraft:iron_block', ('2x minecraft:coal_block'))
    .itemOutputs('gtceu:wrought_iron_block', 'gtceu:dark_ash_dust')
    .duration(7200)   
  event.recipes.gtceu.bloomery('wrought_iron_block_charcoal')
    .itemInputs('minecraft:iron_block', ('2x gtceu:charcoal_block'))
    .itemOutputs('gtceu:wrought_iron_block', 'gtceu:dark_ash_dust')
    .duration(7200)

  event.recipes.gtceu.bloomery('wrought_iron_block_coke')
    .itemInputs('minecraft:iron_block', 'gtceu:coke_block')
    .itemOutputs('gtceu:wrought_iron_block', 'gtceu:ash_dust')
    .duration(5400)  


//dark metal
  event.recipes.gtceu.bloomery('dark_metal_ingot_coal')
    .itemInputs('born_in_chaos_v1:pileof_dark_metal', ('2x minecraft:coal'))
    .itemOutputs('coregregation:dark_metal_ingot', 'gtceu:tiny_dark_ash_dust')
    .duration(400)   
  event.recipes.gtceu.bloomery('dark_metal_ingot_coal_dust')
    .itemInputs('born_in_chaos_v1:pileof_dark_metal', ('2x gtceu:coal_dust'))
    .itemOutputs('coregregation:dark_metal_ingot', 'gtceu:tiny_dark_ash_dust')
    .duration(400) 
    
  event.recipes.gtceu.bloomery('dark_metal_ingot_charcoal')
    .itemInputs('born_in_chaos_v1:pileof_dark_metal', ('2x minecraft:charcoal'))
    .itemOutputs('coregregation:dark_metal_ingot', 'gtceu:tiny_dark_ash_dust')
    .duration(400)   
  event.recipes.gtceu.bloomery('dark_metal_ingot_charcoal_dust')
    .itemInputs('born_in_chaos_v1:pileof_dark_metal', ('2x gtceu:charcoal_dust'))
    .itemOutputs('coregregation:dark_metal_ingot', 'gtceu:tiny_dark_ash_dust')
    .duration(400)

  event.recipes.gtceu.bloomery('dark_metal_ingot_coke')
    .itemInputs('born_in_chaos_v1:pileof_dark_metal', 'gtceu:coke_gem')
    .itemOutputs('coregregation:dark_metal_ingot')
    .chancedOutput('gtceu:ash_dust', 1111, 0)
    .duration(400)   
  event.recipes.gtceu.bloomery('dark_metal_ingot_coke_dust')
    .itemInputs('born_in_chaos_v1:pileof_dark_metal', 'gtceu:coke_dust')
    .itemOutputs('coregregation:dark_metal_ingot')
    .chancedOutput('gtceu:ash_dust', 1111, 0)
    .duration(400)

    //block
  event.recipes.gtceu.bloomery('dark_metal_block_coal')
    .itemInputs('9x born_in_chaos_v1:pileof_dark_metal', ('2x minecraft:coal_block'))
    .itemOutputs('coregregation:dark_metal_block', 'gtceu:dark_ash_dust')
    .duration(6200)   
  event.recipes.gtceu.bloomery('dark_metal_block_charcoal')
    .itemInputs('9x born_in_chaos_v1:pileof_dark_metal', ('2x gtceu:charcoal_block'))
    .itemOutputs('coregregation:dark_metal_block', 'gtceu:dark_ash_dust')
    .duration(6200)

  event.recipes.gtceu.bloomery('dark_metal_block_coke')
    .itemInputs('9x born_in_chaos_v1:pileof_dark_metal', 'gtceu:coke_block')
    .itemOutputs('coregregation:dark_metal_block', 'gtceu:ash_dust')
    .duration(4400)  

})