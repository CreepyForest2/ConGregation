StartupEvents.registry("item", (event) => {
  const calibers = [
    ".408ct",
    "7.65x20mm",
    "12.7x55",
    "6x35mm",
    "22wmr",
    "9mm",
    "45acp",
    "762x25",
    "57x28",
    "545x39",
    "556x45",
    "58x42",
    "762x39",
    "762x54",
    "308",
    "792x57",
    "68x51fury",
    "357mag",
    "50ae",
    "500mag",
    "45_70",
    "338",
    "30_06",
    "50bmg",
    "40mm",
  ];


    event.create("12_gauge_shotgun_shell"),
    event.create("4_gauge_shotgun_shell"),

  calibers.forEach((calibers) => {
    //bullets
    event
      .create(`${calibers}_bullets`)
      .texture(`kubejs:item/bullets/${calibers}_bullets`);

    //casings
    event
      .create(`${calibers}_casing`)
      .texture(`kubejs:item/casings/${calibers}_casing`);
  });
});
