ItemEvents.tooltip(event => {
  event.addAdvanced('coregregation:stone_brick', (item, advanced, text) => {
    text.add(1, Text.gray(`You could've sworn these were crafted with a file and not a chisel. Oh well...
Also play ForgeBorn!`));
  });
  event.addAdvanced('coregregation:corn_flour', (item, advanced, text) => {
    text.add(1, Text.white("Texture from the Farm and Charm mod."));
  });
  event.addAdvanced('create:fluid_pipe', (item, advanced, text) => {
    text.add(1, Text.red(`Deprecated! Use GT pipes instead.`));
  });
   event.addAdvanced('coregregation:unfinished_cake', (item, advanced, text) => {
    text.add(1, Text.green(`Although unfinished, this cake is good to eat! It would be much more delicious if it was finished, though...`));
  });
   event.addAdvanced('tacz:workbench_c', (item, advanced, text) => {
    text.add(1, Text.red(`Not yet implemented, sorry! :(`));
  });
   event.addAdvanced('born_in_chaos_v1:fried_maggot', (item, advanced, text) => {
    text.add(1, Text.gray(`You VILL eat ze bugs!`));
  });
     event.addAdvanced('born_in_chaos_v1:corpse_maggot', (item, advanced, text) => {
    text.add(1, Text.gray(`ZE BUG!!!!`));
  });
     event.addAdvanced('createaddition:straw', (item, advanced, text) => {
   text.add(1, Text.red(`Not yet implemented, sorry! :(`));
  });
    event.addAdvanced('farm_and_charm:lamb_ham', (item, advanced, text) => {
    text.add(1, Text.green(`May be obtained by killing a sheep with a butchery knife.`));
  });
    event.addAdvanced('farmersdelight:ham', (item, advanced, text) => {
    text.add(1, Text.green(`May be obtained by killing a pig with a butchery knife.`));
  });
})
