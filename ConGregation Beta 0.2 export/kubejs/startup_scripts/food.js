//raw meats and fish



ItemEvents.modification(event => {
  event.modify('minecraft:beef', item => {
    item.setFoodProperties (food => {
      food.hunger(2);
      food.saturation(0);
      food.effect('minecraft:poison', 60, 1, 1);
    });
  });
  event.modify('minecraft:porkchop', item => {
    item.setFoodProperties (food => {
      food.hunger(2);
      food.saturation(0);
      food.effect('minecraft:poison', 60, 1, 1);
    });
  });
  event.modify('minecraft:mutton', item => {
    item.setFoodProperties (food => {
      food.hunger(2);
      food.saturation(0);
      food.effect('minecraft:poison', 60, 1, 1);
    });
  });
  event.modify('minecraft:chicken', item => {
    item.setFoodProperties (food => {
      food.hunger(2);
      food.saturation(0);
      food.effect('minecraft:poison', 60, 1, 1);
    });
  });
  event.modify('minecraft:rabbit', item => {
    item.setFoodProperties (food => {
      food.hunger(2);
      food.saturation(0);
      food.effect('minecraft:poison', 60, 1, 1);
    });
  });
  event.modify('minecraft:cod', item => {
    item.setFoodProperties (food => {
      food.hunger(1);
      food.saturation(0);
      food.effect('minecraft:poison', 60, 1, 1);
    });
  });
  event.modify('minecraft:salmon', item => {
    item.setFoodProperties (food => {
      food.hunger(1);
      food.saturation(0);
      food.effect('minecraft:poison', 60, 1, 1);
    });
  });
  event.modify('minecraft:tropical_fish', item => {
    item.setFoodProperties (food => {
      food.hunger(1);
      food.saturation(0);
      food.effect('minecraft:poison', 60, 1, 1);
    });
  });
  event.modify('farmersdelight:chicken_cuts', item => {
    item.setFoodProperties (food => {
      food.hunger(2);
      food.saturation(0);
      food.effect('minecraft:poison', 60, 1, 1);
    });
  });
  event.modify('farmersdelight:bacon', item => {
    item.setFoodProperties (food => {
      food.hunger(2);
      food.saturation(0);
      food.effect('minecraft:poison', 60, 1, 1);
    });
  });
  event.modify('farmersdelight:cod_slice', item => {
    item.setFoodProperties (food => {
      food.hunger(2);
      food.saturation(0);
      food.effect('minecraft:poison', 60, 1, 1);
    });
  });
  event.modify('cataclysm:lionfish', item => {
    item.setFoodProperties (food => {
      food.hunger(1);
      food.saturation(0);
      food.effect('minecraft:poison', 60, 1, 1);
      food.effect('minecraft:instant_damage', 60, 255, 5);
      food.effect('minecraft:slowness', 60, 255, 15);
    });
  });
  event.modify('farmersdelight:salmon_slice', item => {
    item.setFoodProperties (food => {
      food.hunger(2);
      food.saturation(0);
      food.effect('minecraft:poison', 60, 1, 1);
    });
  });
  event.modify('farmersdelight:mutton_chops', item => {
    item.setFoodProperties (food => {
      food.hunger(2);
      food.saturation(0);
      food.effect('minecraft:poison', 60, 1, 1);
    });
  });
  event.modify('born_in_chaos_v1:corpse_maggot', item => {
    item.setFoodProperties (food => {
      food.hunger(1);
      food.saturation(0);
      food.effect('minecraft:poison', 60, 1, 1);
    });
  });
  event.modify('born_in_chaos_v1:monster_flesh', item => {
    item.setFoodProperties (food => {
      food.hunger(2);
      food.saturation(0);
      food.effect('minecraft:poison', 60, 2, 1);
    });
  });
  event.modify('born_in_chaos_v1:rotten_fish', item => {
    item.setFoodProperties (food => {
      food.hunger(2);
      food.saturation(0);
      food.effect('minecraft:poison', 60, 2, 1);
    });
  });
  event.modify('born_in_chaos_v1:sea_terror_eye', item => {
    item.setFoodProperties (food => {
      food.hunger(1);
      food.saturation(0);
      food.effect('minecraft:poison', 60, 2, 1);
    });
  });
  event.modify('born_in_chaos_v1:bloody_gadfly_eye', item => {
    item.setFoodProperties (food => {
      food.hunger(1);
      food.saturation(0);
      food.effect('minecraft:poison', 60, 2, 1);
    });
  });
})

