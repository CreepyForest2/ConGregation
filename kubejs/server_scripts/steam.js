ServerEvents.recipes((event) => {
  event.shaped(
    Item.of("gtceu:industrial_steam_casing", 2),
    [
        "ABA", 
        "ACA", 
        "ADA"
    ],{
      A: "gtceu:bronze_plate",
      C: "gtceu:bronze_bolt",
      B: "#forge:tools/hammers",
      D: "#forge:tools/files",
    },
  );
});
