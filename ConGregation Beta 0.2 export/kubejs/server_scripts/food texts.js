ItemEvents.foodEaten(event => {
  const meats = [
    'minecraft:beef',
    'minecraft:mutton',
    'minecraft:porkchop',
    'minecraft:chicken',
    'minecraft:rabbit',
    'farmersdelight:chicken_cuts',
    'farmersdelight:bacon',
    'born_in_chaos_v1:monster_flesh',
  ]
  const fish = [
    'minecraft:cod',
    'minecraft:salmon',
    'minecraft:tropical_fish',
    'farmersdelight:cod_slice',
    'farmersdelight:salmon_slice',
    'farmersdelight:mutton_chops',
    'born_in_chaos_v1:rotten_fish',
  ]
  const extraHearts = ['cataclysm:lionfish']

  if (meats.includes(event.item.id)) {
    event.player.tell('Have some common sense and cook your meats!')
  }

  if (fish.includes(event.item.id)) {
    event.player.tell('Have some common sense and cook your fish!')
  }

  if (extraHearts.includes(event.item.id)) {
    event.player.tell('Unless you are eating this for more hearts, what were you thinking?!')
  }
})