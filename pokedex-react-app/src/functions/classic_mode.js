const pikachuJson = {
  description: `Pikachu (Japanese: ピカチュウ Pikachu) is an Electric-type Pokémon introduced in Generation I.

It evolves from Pichu when leveled up with high friendship and evolves into Raichu when exposed to a Thunder Stone.

In Alola, Pikachu evolves into Alolan Raichu when exposed to a Thunder Stone.

Pikachu has sixteen alternate forms that fall into four groups: Cosplay Pikachu, Pikachu in a cap, the partner Pikachu, and Gigantamax Pikachu. Ordinary Pikachu can Gigantamax into Gigantamax Pikachu if it has the Gigantamax Factor. Additionally, many other Pikachu variants have appeared in various media.

Cosplay Pikachu, Pikachu in a cap, the partner Pikachu, and Pikachu with the Gigantamax Factor cannot evolve. The Pikachu received at the beginning of Pokémon Yellow will refuse to evolve into Raichu unless it is traded and evolved on another save file.

Pikachu is popularly known as the mascot of the Pokémon franchise and one of Nintendo's major mascots. It is also the game mascot and the player's first Pokémon in Pokémon Yellow and Let's Go, Pikachu!, the player's first Pokémon in Pokémon Rumble Blast and Pokémon Rumble World, and has made numerous appearances on the covers of spin-off games.`,

  pokemonData: {
    nationalNumber: "0025",
    type: ["Electric"],
    species: "Mouse Pokémon",
    height: "0.4 m (1′04″)",
    weight: "6.0 kg (13.2 lbs)",
    abilities: [
      { name: "Static", hidden: false },
      { name: "Lightning Rod", hidden: true }
    ],
    localNumbers: {
      "Yellow/Red/Blue": "0025",
      "Gold/Silver/Crystal": "0022",
      "Ruby/Sapphire/Emerald": "0156",
      "FireRed/LeafGreen": "0025",
      "Diamond/Pearl": "0104",
      "Platinum": "0104",
      "HeartGold/SoulSilver": "0022",
      "X/Y — Central Kalos": "0036",
      "Omega Ruby/Alpha Sapphire": "0163",
      "Sun/Moon — Alola dex": "0025",
      "U.Sun/U.Moon — Alola dex": "0032",
      "Let's Go Pikachu/Let's Go Eevee": "0025",
      "Sword/Shield": "0194",
      "Brilliant Diamond/Shining Pearl": "0104",
      "Legends: Arceus": "0056",
      "Scarlet/Violet": "0074",
      "The Isle of Armor": "0085",
      "The Teal Mask": "0021",
    },
    training: {
      evYield: { speed: 2 },
      catchRate: "190 (24.8% with PokéBall, full HP)",
      baseFriendship: 50,
      baseExp: 112,
      growthRate: "Medium Fast",
    },
    breeding: {
      eggGroups: ["Fairy", "Field"],
      genderRatio: { male: "50%", female: "50%" },
      eggCycles: 10,
      steps: "2,314–2,570 steps",
    },
  },

  baseStats: {
    hp: { base: 35, min: 180, max: 274 },
    attack: { base: 55, min: 103, max: 229 },
    defense: { base: 40, min: 76, max: 196 },
    spAtk: { base: 50, min: 94, max: 218 },
    spDef: { base: 50, min: 94, max: 218 },
    speed: { base: 90, min: 166, max: 306 },
    total: 320,
  },

  typeDefenses: {
    normal: 1,
    fire: 1,
    water: 1,
    electric: 0.5,
    grass: 1,
    ice: 1,
    fighting: 1,
    poison: 1,
    ground: 2,
    flying: 0.5,
    psychic: 1,
    bug: 1,
    rock: 1,
    ghost: 1,
    dragon: 1,
    dark: 1,
    steel: 0.5,
    fairy: 0.5,
  },

  evolution: [
    {
      name: "Pichu",
      number: "0172",
      type: ["Electric"],
      method: "High Friendship",
    },
    {
      name: "Pikachu",
      number: "0025",
      type: ["Electric"],
      method: "Use Thunder Stone (outside Alola)",
    },
    {
      name: "Raichu",
      number: "0026",
      type: ["Electric"],
      method: "Use Thunder Stone (in Alola)",
    },
    {
      name: "Alolan Raichu",
      number: "0026",
      type: ["Electric", "Psychic"],
      method: "Use Thunder Stone (in Alola)",
    },
  ],

  pokedexEntries: {
    red: "When several of these POKéMON gather, their electricity could build and cause lightning storms.",
    yellow: "It keeps its tail raised to monitor its surroundings. If you yank its tail, it will try to bite you.",
    gold: "This intelligent POKéMON roasts hard BERRIES with electricity to make them tender enough to eat.",
    crystal: "When it is angered, it immediately discharges the energy stored in the pouches in its cheeks.",
    shield: "When Pikachu meet, they’ll touch their tails together and exchange electricity through them as a form of greeting.",
    violet: "When several of these Pokémon gather, their electricity can build and cause lightning storms.",
  },

  movesLearnt: {
    levelUp: [
      { level: 1, move: "Thunder Shock", type: "Electric", category: "Special", power: 40, accuracy: 100 },
      { level: 4, move: "Thunder Wave", type: "Electric", category: "Status", power: null, accuracy: 90 },
      { level: 8, move: "Double Team", type: "Normal", category: "Status", power: null, accuracy: null },
    ],
    eggMoves: [
      "Charge",
      "Disarming Voice",
      "Fake Out",
    ],
    tmMoves: [
      { tm: 1, move: "Take Down", type: "Normal", category: "Physical", power: 90, accuracy: 85 },
      { tm: 2, move: "Charm", type: "Fairy", category: "Status", power: null, accuracy: 100 },
    ],
  },

  locations: [
    { game: "Red/Blue", locations: ["Power Plant", "Viridian Forest"] },
    { game: "Yellow", locations: ["Pallet Town"] },
    { game: "Gold/Silver", locations: ["Route 2"] },
  ],

  cards: [
    { set: " Scarlet & Violet Promos", imageUrl: "https://pkmncards.com/wp-content/uploads/svbsp_en_214_std.jpg" },
    { set: "Surging Sparks", rarity: "Rare", imageUrl: "https://pkmncards.com/wp-content/uploads/sv8_en_219_std.jpg" },
  ],

  sprites: {
    normal: {
      gen1: "https://img.pokemondb.net/sprites/red-blue/normal/pikachu.png",
      gen2: "https://img.pokemondb.net/sprites/silver/normal/pikachu.png",
      gen6: "https://img.pokemondb.net/sprites/x-y/normal/pikachu-f.png"
    },
    shiny: {
      gen2: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/25.png",
      gen6: "https://img.pokemondb.net/sprites/x-y/shiny/pikachu-f.png"
    },
  },
};

// Function to convert sprite data into a list format
function convertSpritesToList(sprites) {
    const spriteList = [];
    Object.entries(sprites).forEach(([category, gens]) => {
        const isShiny = category === "shiny";

        Object.entries(gens).forEach(([generation, url]) => {
            spriteList.push({
                generation,
                isShiny,
                url,
            });
        });
    });
    return spriteList;
}

export { pikachuJson, convertSpritesToList };
