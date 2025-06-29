const pikachuJson = {
  name: "Pikachu",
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
    url: "https://img.pokemondb.net/artwork/pikachu.jpg",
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
    "types": ["Electric"],
    "abilities": {
      "static_ability": {
        "type_effectiveness": {
          "Normal": 1,
          "Fire": 1,
          "Water": 1,
          "Electric": 0.5,
          "Grass": 1,
          "Ice": 1,
          "Fighting": 1,
          "Poison": 1,
          "Ground": 2,
          "Flying": 0.5,
          "Psychic": 1,
          "Bug": 1,
          "Rock": 1,
          "Ghost": 1,
          "Dragon": 1,
          "Dark": 1,
          "Steel": 0.5,
          "Fairy": 1
        }
      },
      "lightning_rod_ability": {
        "type_effectiveness": {
          "Normal": 1,
          "Fire": 1,
          "Water": 1,
          "Electric": 0,
          "Grass": 1,
          "Ice": 1,
          "Fighting": 1,
          "Poison": 1,
          "Ground": 2,
          "Flying": 0.5,
          "Psychic": 1,
          "Bug": 1,
          "Rock": 1,
          "Ghost": 1,
          "Dragon": 1,
          "Dark": 1,
          "Steel": 0.5,
          "Fairy": 1
        }
      }
    }
  },

  evolution: [
     {
    name: "Pichu",
    number: "0172",
    type: ["Electric"],
    method: "– (Base form)",
    url: "https://img.pokemondb.net/sprites/home/normal/2x/pichu.jpg"
  },
  {
    name: "Pikachu",
    number: "0025",
    type: ["Electric"],
    method: "High Friendship",
    url: "https://img.pokemondb.net/sprites/home/normal/2x/pikachu.jpg"
  },
  {
    name: "Raichu",
    number: "0026",
    type: ["Electric"],
    method: "use Thunder Stone, outside Alola",
    url: "https://img.pokemondb.net/sprites/home/normal/2x/raichu.jpg"
  },
  {
    name: "Alolan Raichu",
    number: "0026",
    type: ["Electric", "Psychic"],
    method: "use Thunder Stone, in Alola",
    url: "https://img.pokemondb.net/sprites/home/normal/2x/raichu-alolan.jpg"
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
  ],
  eggMoves: [
    "Charge",
    "Fake Out",
    "Disarming Voice",
  ],
  tmMoves: [
    { tm: 1, move: "Take Down", type: "Normal", category: "Physical", power: 90, accuracy: 85 },
    { tm: 2, move: "Charm", type: "Fairy", category: "Status", power: null, accuracy: 100 },
  ],
  hmMoves: [
    { move: "Surf", type: "Water", category: "Special", power: 90, accuracy: 100 },
    { move: "Fly", type: "Flying", category: "Physical", power: 90, accuracy: 95 },
  ],
  tutorMoves: [
    { move: "Signal Beam", type: "Bug", category: "Special", power: 75, accuracy: 100 },
    { move: "Covet", type: "Normal", category: "Physical", power: 60, accuracy: 100 },
  ],
  transferMoves: [
    { move: "Headbutt", type: "Normal", category: "Physical", power: 70, accuracy: 100 },
  ],
  eventMoves: [
    { move: "Celebrate", type: "Normal", category: "Status", power: null, accuracy: null },
  ],
  formMoves: [
    { move: "Shadow Force", type: "Ghost", category: "Physical", power: 120, accuracy: 100 },
  ],
  specialMoves: [
    { move: "Volt Tackle", type: "Electric", category: "Physical", power: 120, accuracy: 100 },
  ]
}
,

  locations: [
    { game: "Red", locations: ["Power Plant", "Viridian Forest"] },
    { game: "Blue", locations: ["Power Plant", "Viridian Forest"] },
    { game: "Yellow", locations: ["Pallet Town"] },
    { game: "Gold", locations: ["Route 2"] },
    { game: "Silver", locations: ["Route 2"] }
  ],

cards: [
  {
    id: "basep-1",
    name: "Pikachu",
    hp: "60",
    types: ["Lightning"],
    subtypes: ["Basic"],
    evolvesTo: ["Raichu"],
    attacks: [
      {
        name: "Growl",
        cost: ["Colorless"],
        damage: "",
        text: "If the Defending Pokémon attacks Pikachu during your opponent's next turn, any damage done by the attack is reduced by 10 (after applying Weakness and Resistance). (Benching either Pokémon ends this effect.)"
      },
      {
        name: "Thundershock",
        cost: ["Lightning", "Lightning"],
        damage: "20",
        text: "Flip a coin. If heads, the Defending Pokémon is now Paralyzed."
      }
    ],
    weaknesses: [{ type: "Fighting", value: "×2" }],
    retreatCost: ["Colorless"],
    set: {
      name: "Wizards Black Star Promos",
      id: "basep",
      series: "Base",
      printedTotal: 53,
      releaseDate: "1999/07/01"
    },
    number: "1",
    rarity: "Promo",
    artist: "Keiji Kinebuchi",
    flavorText: "When several of these Pokémon gather, their electricity could build and cause lightning storms.",
    imageUrl: "https://images.pokemontcg.io/basep/1_hires.png",
    market: {
      trendPrice: 9.34,
      url: "https://prices.pokemontcg.io/cardmarket/basep-1"
    }
  },
  {
    id: "mcd19-6",
    name: "Pikachu",
    hp: "60",
    types: ["Lightning"],
    subtypes: ["Basic"],
    evolvesTo: ["Raichu"],
    attacks: [
      {
        name: "Iron Tail",
        cost: ["Lightning"],
        damage: "20",
        text: "Flip a coin until you get tails. This attack does 20 damage for each heads."
      }
    ],
    weaknesses: [{ type: "Fighting", value: "×2" }],
    resistances: [{ type: "Metal", value: "-20" }],
    retreatCost: ["Colorless"],
    set: {
      name: "McDonald's Collection 2019",
      id: "mcd19",
      series: "Other",
      printedTotal: 12,
      releaseDate: "2019/10/15"
    },
    number: "6",
    artist: "Kagemaru Himeno",
    flavorText: "A plan was recently announced to gather many Pikachu and make an electric power plant.",
    rarity: "Promo",
    imageUrl: "https://images.pokemontcg.io/mcd19/6_hires.png",
    market: {
      trendPrice: 8.48,
      url: "https://prices.pokemontcg.io/cardmarket/mcd19-6"
    }
  },
  {
    id: "basep-4",
    name: "Pikachu",
    hp: "50",
    types: ["Lightning"],
    subtypes: ["Basic"],
    evolvesTo: ["Raichu"],
    attacks: [
      {
        name: "Recharge",
        cost: ["Lightning"],
        damage: "",
        text: "Search your deck for a Lightning Energy card and attach it to Pikachu. Shuffle your deck afterward."
      },
      {
        name: "Thunderbolt",
        cost: ["Lightning", "Lightning", "Lightning"],
        damage: "50",
        text: "Discard all Energy cards attached to Pikachu in order to use this attack."
      }
    ],
    weaknesses: [{ type: "Fighting", value: "×2" }],
    retreatCost: ["Colorless"],
    set: {
      name: "Wizards Black Star Promos",
      id: "basep",
      series: "Base",
      printedTotal: 53,
      releaseDate: "1999/07/01"
    },
    number: "4",
    rarity: "Promo",
    artist: "Ken Sugimori",
    flavorText: "When several of these Pokémon gather, they attract so much electricity that they can cause lightning to strike.",
    imageUrl: "https://images.pokemontcg.io/basep/4_hires.png",
    market: {
      trendPrice: 11.94,
      url: "https://prices.pokemontcg.io/cardmarket/basep-4"
    }
  }
]
,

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
