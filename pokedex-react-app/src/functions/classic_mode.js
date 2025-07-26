const pikachuJson = {
  name: "Pikachu",
  description: `Pikachu (Japanese: ピカチュウ Pikachu) is an Electric-type Pokémon introduced in Generation I.
 Pikachu is a short, chubby rodent Pokémon. It is covered in yellow fur with two horizontal brown stripes on its back. It has a small mouth, long, pointed ears with black tips, and brown eyes. Each cheek is a red circle that contains a pouch for electricity storage. It has short forearms with five fingers on each paw, and its feet each have three toes. At the base of its lightning bolt-shaped tail is a patch of brown fur. A female will have a V-shaped notch at the end of its tail, which looks like the top of a heart. It is classified as a quadruped, but it has been known to stand and walk on its hind legs; therefore, Pikachu is a facultative biped.`,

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

  sprites: ["https://img.pokemondb.net/sprites/red-blue/normal/pikachu.png", "https://img.pokemondb.net/sprites/silver/normal/pikachu.png", "https://img.pokemondb.net/sprites/x-y/normal/pikachu-f.png", "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/25.png","https://img.pokemondb.net/sprites/x-y/shiny/pikachu-f.png"]
  
  
  
  
  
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




const greninjaJson = {
  "name": "Greninja",
  "description": "Greninja (Japanese: ゲッコウガ Gekkouga) is a dual-type Water/Dark Pokémon introduced in Generation VI.\nGreninja is a bipedal, frog-like Pokémon. It is mostly dark blue with a yellow chest, a white triangular marking over each eye, a light blue four-pointed star on each thigh, and yellow on the lower half of its face. It has red eyes with white pupils and its mouth is hidden behind a large, pink tongue that wraps around its neck and extends outward behind its head. Running down the middle of its head is a fin-like extension, and there is a similar fin on each side of its head. Light blue webbing connects its head fins. There is a large, white bubble-like bump on each elbow and knee. Its back feet have two toes, while its front feet have three toes. Each digit has a bulbous tip and yellow webbing.\n",
  "pokemonData": {
    "nationalNumber": "0658",
    "type": [
      "Water",
      "Dark"
    ],
    "species": "Ninja Pokémon",
    "url": "https://img.pokemondb.net/artwork/greninja.jpg",
    "height": "1.5 m (4′11″)",
    "weight": "1.5 m (4′11″)",
    "abilities": [
      {
        "name": "Torrent",
        "hidden": false
      },
      {
        "name": "Protean",
        "hidden": true
      }
    ],
    "localNumbers": {
      "X/Y — Central Kalos": "0009",
      "The Indigo Disk": "0217"
    },
    "training": {
      "evYield": "3 Speed",
      "catchRate": "45(5.9% with PokéBall, full HP)",
      "baseFriendship": "50",
      "baseExp": "265",
      "growthRate": "Medium Slow"
    },
    "breeding": {
      "eggGroups": [
        "Water 1"
      ],
      "genderRatio": {
        "male": "87.5%",
        "female": "12.5%"
      },
      "eggCycles": 20,
      "steps": "4,884–5,140 steps"
    }
  },
  "baseStats": {
    "hp": {
      "base": 72,
      "min": 254,
      "max": 348
    },
    "attack": {
      "base": 95,
      "min": 175,
      "max": 317
    },
    "defense": {
      "base": 67,
      "min": 125,
      "max": 256
    },
    "spAtk": {
      "base": 103,
      "min": 189,
      "max": 335
    },
    "spDef": {
      "base": 71,
      "min": 132,
      "max": 265
    },
    "speed": {
      "base": 122,
      "min": 224,
      "max": 377
    },
    "total": 530
  },
  "typeDefenses": {
    "abilities": {
      "default": {
        "type_effectiveness": {
          "Normal": 1,
          "Fire": 0.5,
          "Water": 0.5,
          "Electric": "2",
          "Grass": "2",
          "Ice": 0.5,
          "Fighting": "2",
          "Poison": 1,
          "Ground": 1,
          "Flying": 1,
          "Psychic": "0",
          "Bug": "2",
          "Rock": 1,
          "Ghost": 0.5,
          "Dragon": 1,
          "Dark": 0.5,
          "Steel": 0.5,
          "Fairy": "2"
        }
      }
    }
  },
  "evolution": [
    {
      "name": "Froakie",
      "number": "#0656",
      "url": "https://img.pokemondb.net/sprites/home/normal/2x/froakie.jpg",
      "method": "---",
      "type": "Water"
    },
    {
      "name": "Frogadier",
      "number": "#0657",
      "url": "https://img.pokemondb.net/sprites/home/normal/2x/frogadier.jpg",
      "method": "---",
      "type": "Water"
    },
    {
      "name": "Greninja",
      "number": "#0658",
      "url": "https://img.pokemondb.net/sprites/home/normal/2x/greninja.jpg",
      "method": "---",
      "type": [
        "Water",
        "Dark"
      ]
    }
  ],
  "pokedexEntries": {
    "x": "It creates throwing stars out of compressed water. When it spins them and throws them at high speed, these stars can split metal in two.",
    "omega-ruby": "It creates throwing stars out of compressed water. When it spins them and throws them at high speed, these stars can split metal in two.",
    "y": "It appears and vanishes with a ninja’s grace. It toys with its enemies using swift movements, while slicing them with throwing stars of sharpest water.",
    "alpha-sapphire": "It appears and vanishes with a ninja’s grace. It toys with its enemies using swift movements, while slicing them with throwing stars of sharpest water."
  },
  "locations": [
    {
      "game": "X",
      "locations": [
        "Evolve Froakie/Frogadier"
      ]
    },
    {
      "game": "Y",
      "locations": [
        "Evolve Froakie/Frogadier"
      ]
    },
    {
      "game": "Omega Ruby",
      "locations": [
        "Trade/migrate from another game"
      ]
    },
    {
      "game": "Alpha Sapphire",
      "locations": [
        "Trade/migrate from another game"
      ]
    },
    {
      "game": "Sun",
      "locations": [
        "Trade/migrate from another game"
      ]
    },
    {
      "game": "Moon",
      "locations": [
        "Trade/migrate from another game"
      ]
    },
    {
      "game": "Ultra Sun",
      "locations": [
        "Poni Wilds"
      ]
    },
    {
      "game": "Ultra Moon",
      "locations": [
        "Poni Wilds"
      ]
    },
    {
      "game": "Let's Go Pikachu",
      "locations": [
        "Not available in this game"
      ]
    },
    {
      "game": "Let's Go Eevee",
      "locations": [
        "Not available in this game"
      ]
    },
    {
      "game": "Sword",
      "locations": [
        "Not available in this game"
      ]
    },
    {
      "game": "Shield",
      "locations": [
        "Not available in this game"
      ]
    },
    {
      "game": "Brilliant Diamond",
      "locations": [
        "Not available in this game"
      ]
    },
    {
      "game": "Shining Pearl",
      "locations": [
        "Not available in this game"
      ]
    },
    {
      "game": "Legends: Arceus",
      "locations": [
        "Not available in this game"
      ]
    },
    {
      "game": "Scarlet",
      "locations": [
        "Location data not yet available"
      ]
    },
    {
      "game": "Violet",
      "locations": [
        "Location data not yet available"
      ]
    }
  ],
  "cards": [
    {
      "id": "det1-9",
      "name": "Greninja",
      "hp": "140",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Stage 2"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Furious Shurikens",
          "cost": [
            "Water",
            "Water"
          ],
          "convertedEnergyCost": 2,
          "damage": "",
          "text": "This attack does 50 damage to 2 of your opponent's Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)"
        }
      ],
      "weaknesses": [
        {
          "type": "Grass",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "det1",
        "name": "Detective Pikachu",
        "series": "Sun & Moon",
        "printedTotal": 18,
        "total": 18,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "DET",
        "releaseDate": "2019/04/05",
        "updatedAt": "2021/09/01 05:37:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/det1/symbol.png",
          "logo": "https://images.pokemontcg.io/det1/logo.png"
        }
      },
      "number": "9",
      "rarity": "Rare Ultra",
      "artist": "MPC Film",
      "flavorText": "It creates throwing stars out of compressed water. When it spins them and throws them at high speed, these stars can split metal in two.",
      "imageUrl": "https://images.pokemontcg.io/det1/9_hires.png",
      "market": {
        "trendPrice": 6.15,
        "url": "https://prices.pokemontcg.io/cardmarket/det1-9"
      }
    },
    {
      "id": "xy0-14",
      "name": "Greninja",
      "hp": "140",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Stage 2"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Mat Block",
          "cost": [
            "Water"
          ],
          "convertedEnergyCost": 1,
          "damage": "40",
          "text": "Flip a coin. If heads, discard an Energy attached to your opponent's Active Pokémon."
        },
        {
          "name": "Aqua Edge",
          "cost": [
            "Water",
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "80",
          "text": ""
        }
      ],
      "weaknesses": [
        {
          "type": "Grass",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "xy0",
        "name": "Kalos Starter Set",
        "series": "XY",
        "printedTotal": 39,
        "total": 39,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "KSS",
        "releaseDate": "2013/11/08",
        "updatedAt": "2018/03/04 10:35:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/xy0/symbol.png",
          "logo": "https://images.pokemontcg.io/xy0/logo.png"
        }
      },
      "number": "14",
      "rarity": null,
      "artist": "5ban Graphics",
      "flavorText": "It creates throwing stars out of compressed water. When it spins them and throws them at high speed, these stars can split metal in two.",
      "imageUrl": "https://images.pokemontcg.io/xy0/14_hires.png",
      "market": {
        "trendPrice": 2.43,
        "url": "https://prices.pokemontcg.io/cardmarket/xy0-14"
      }
    },
    {
      "id": "xyp-XY20",
      "name": "Greninja-EX",
      "hp": "170",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic",
        "EX"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Sharpshooting",
          "cost": [
            "Water"
          ],
          "convertedEnergyCost": 1,
          "damage": "",
          "text": "This attack does 30 damage to 1 of your opponent's Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)"
        },
        {
          "name": "Aqua Blast",
          "cost": [
            "Water",
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "120",
          "text": "Discard 1 Water Energy attached to this Pokémon."
        }
      ],
      "weaknesses": [
        {
          "type": "Grass",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "xyp",
        "name": "XY Black Star Promos",
        "series": "XY",
        "printedTotal": 211,
        "total": 216,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "PR-XY",
        "releaseDate": "2013/10/12",
        "updatedAt": "2020/08/14 09:35:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/xyp/symbol.png",
          "logo": "https://images.pokemontcg.io/xyp/logo.png"
        }
      },
      "number": "XY20",
      "rarity": "Promo",
      "artist": "5ban Graphics",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/xyp/XY20_hires.png",
      "market": {
        "trendPrice": 4.78,
        "url": "https://prices.pokemontcg.io/cardmarket/xyp-XY20"
      }
    },
    {
      "id": "sm6-24",
      "name": "Greninja-GX",
      "hp": "230",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Stage 2",
        "GX"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Haze Slash",
          "cost": [
            "Water",
            "Colorless",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "110",
          "text": "You may shuffle this Pokémon and all cards attached to it into your deck."
        },
        {
          "name": "Shadowy Hunter-GX",
          "cost": [
            "Water",
            "Colorless",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "",
          "text": "This attack does 130 damage to 1 of your opponent's Benched Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.) (You can't use more than 1 GX attack in a game.)"
        }
      ],
      "weaknesses": [
        {
          "type": "Grass",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless",
        "Colorless"
      ],
      "set": {
        "id": "sm6",
        "name": "Forbidden Light",
        "series": "Sun & Moon",
        "printedTotal": 131,
        "total": 150,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "FLI",
        "releaseDate": "2018/05/04",
        "updatedAt": "2019/02/19 23:25:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/sm6/symbol.png",
          "logo": "https://images.pokemontcg.io/sm6/logo.png"
        }
      },
      "number": "24",
      "rarity": "Rare Holo GX",
      "artist": "5ban Graphics",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/sm6/24_hires.png",
      "market": {
        "trendPrice": 5.8,
        "url": "https://prices.pokemontcg.io/cardmarket/sm6-24"
      }
    },
    {
      "id": "xyp-XY24",
      "name": "Greninja",
      "hp": "130",
      "types": [
        "Darkness"
      ],
      "subtypes": [
        "Stage 2"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Shadow Bullet",
          "cost": [
            "Darkness",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "60",
          "text": "This attack does 20 damage to 1 of your opponent's Benched Pokémon. (Don't apply Weakness or Resistance for Benched Pokémon.)"
        }
      ],
      "weaknesses": [
        {
          "type": "Fighting",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "xyp",
        "name": "XY Black Star Promos",
        "series": "XY",
        "printedTotal": 211,
        "total": 216,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "PR-XY",
        "releaseDate": "2013/10/12",
        "updatedAt": "2020/08/14 09:35:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/xyp/symbol.png",
          "logo": "https://images.pokemontcg.io/xyp/logo.png"
        }
      },
      "number": "XY24",
      "rarity": "Promo",
      "artist": "Akira Komayama",
      "flavorText": "It creates throwing stars out of compressed water. When it spins them and throws them at high speed, these stars can split metal in two.",
      "imageUrl": "https://images.pokemontcg.io/xyp/XY24_hires.png",
      "market": {
        "trendPrice": 26.43,
        "url": "https://prices.pokemontcg.io/cardmarket/xyp-XY24"
      }
    },
    {
      "id": "xy1-41",
      "name": "Greninja",
      "hp": "130",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Stage 2"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Mist Slash",
          "cost": [
            "Water"
          ],
          "convertedEnergyCost": 1,
          "damage": "50",
          "text": "This attack's damage isn't affected by Weakness, Resistance, or any other effects on your opponent's Active Pokémon."
        }
      ],
      "weaknesses": [
        {
          "type": "Grass",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "xy1",
        "name": "XY",
        "series": "XY",
        "printedTotal": 146,
        "total": 146,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "XY",
        "releaseDate": "2014/02/05",
        "updatedAt": "2018/03/04 10:35:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/xy1/symbol.png",
          "logo": "https://images.pokemontcg.io/xy1/logo.png"
        }
      },
      "number": "41",
      "rarity": "Rare Holo",
      "artist": "5ban Graphics",
      "flavorText": "It creates throwing stars out of compressed water. When it spins them and throws them at high speed, these stars can split metal in two.",
      "imageUrl": "https://images.pokemontcg.io/xy1/41_hires.png",
      "market": {
        "trendPrice": 1.67,
        "url": "https://prices.pokemontcg.io/cardmarket/xy1-41"
      }
    },
    {
      "id": "xy9-40",
      "name": "Greninja",
      "hp": "130",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Stage 2"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Shadow Stitching",
          "cost": [
            "Colorless"
          ],
          "convertedEnergyCost": 1,
          "damage": "40",
          "text": "Until the end of your opponent's next turn, each Pokémon your opponent has in play, in his or her hand, and in his or her discard pile has no Abilities. (This includes cards that come into play on that turn.)"
        },
        {
          "name": "Moonlight Slash",
          "cost": [
            "Water"
          ],
          "convertedEnergyCost": 1,
          "damage": "60+",
          "text": "You may return a Water Energy from this Pokémon to your hand. If you do, this attack does 20 more damage."
        }
      ],
      "weaknesses": [
        {
          "type": "Grass",
          "value": "×2"
        }
      ],
      "retreatCost": [],
      "set": {
        "id": "xy9",
        "name": "BREAKpoint",
        "series": "XY",
        "printedTotal": 122,
        "total": 126,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "BKP",
        "releaseDate": "2016/02/03",
        "updatedAt": "2020/08/14 09:35:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/xy9/symbol.png",
          "logo": "https://images.pokemontcg.io/xy9/logo.png"
        }
      },
      "number": "40",
      "rarity": "Rare",
      "artist": "Naoki Saito",
      "flavorText": "It appears and vanishes with a ninja's grace. It toys with its enemies using swift movements, while slicing them with throwing stars of sharpest water.",
      "imageUrl": "https://images.pokemontcg.io/xy9/40_hires.png",
      "market": {
        "trendPrice": 16.2,
        "url": "https://prices.pokemontcg.io/cardmarket/xy9-40"
      }
    },
    {
      "id": "xy9-41",
      "name": "Greninja BREAK",
      "hp": "170",
      "types": [
        "Water"
      ],
      "subtypes": [
        "BREAK"
      ],
      "evolvesTo": [],
      "attacks": [],
      "weaknesses": [],
      "retreatCost": [],
      "set": {
        "id": "xy9",
        "name": "BREAKpoint",
        "series": "XY",
        "printedTotal": 122,
        "total": 126,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "BKP",
        "releaseDate": "2016/02/03",
        "updatedAt": "2020/08/14 09:35:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/xy9/symbol.png",
          "logo": "https://images.pokemontcg.io/xy9/logo.png"
        }
      },
      "number": "41",
      "rarity": "Rare BREAK",
      "artist": "5ban Graphics",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/xy9/41_hires.png",
      "market": {
        "trendPrice": 8.16,
        "url": "https://prices.pokemontcg.io/cardmarket/xy9-41"
      }
    },
    {
      "id": "sma-SV56",
      "name": "Greninja-GX",
      "hp": "230",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Stage 2",
        "GX"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Haze Slash",
          "cost": [
            "Water",
            "Colorless",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "110",
          "text": "You may shuffle this Pokémon and all cards attached to it into your deck."
        },
        {
          "name": "Shadowy Hunter-GX",
          "cost": [
            "Water",
            "Colorless",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "",
          "text": "This attack does 130 damage to 1 of your opponent's Benched Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.) (You can't use more than 1 GX attack in a game.)"
        }
      ],
      "weaknesses": [
        {
          "type": "Grass",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless",
        "Colorless"
      ],
      "set": {
        "id": "sma",
        "name": "Hidden Fates Shiny Vault",
        "series": "Sun & Moon",
        "printedTotal": 94,
        "total": 94,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "releaseDate": "2019/08/23",
        "updatedAt": "2021/09/01 05:37:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/sma/symbol.png",
          "logo": "https://images.pokemontcg.io/sma/logo.png"
        }
      },
      "number": "SV56",
      "rarity": "Rare Shiny GX",
      "artist": "5ban Graphics",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/sma/SV56_hires.png",
      "market": {
        "trendPrice": 43.86,
        "url": "https://prices.pokemontcg.io/cardmarket/sma-SV56"
      }
    },
    {
      "id": "sm10-107",
      "name": "Greninja & Zoroark-GX",
      "hp": "250",
      "types": [
        "Darkness"
      ],
      "subtypes": [
        "Basic",
        "TAG TEAM",
        "GX"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Dark Pulse",
          "cost": [
            "Darkness",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "30+",
          "text": "This attack does 30 more damage times the amount of Darkness Energy attached to all of your Pokémon."
        },
        {
          "name": "Dark Union-GX",
          "cost": [
            "Darkness",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "",
          "text": "Put 2 in any combination of Darkness Pokémon-GX and Darkness Pokémon-EX from your discard pile onto your Bench. If this Pokémon has at least 1 extra Energy attached to it (in addition to this attack's cost), attach 2 Energy cards from your discard pile to each Pokémon that you put onto your Bench in this way. (You can't use more than 1 GX attack in a game.)"
        }
      ],
      "weaknesses": [
        {
          "type": "Fighting",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless",
        "Colorless"
      ],
      "set": {
        "id": "sm10",
        "name": "Unbroken Bonds",
        "series": "Sun & Moon",
        "printedTotal": 214,
        "total": 234,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "UNB",
        "releaseDate": "2019/05/03",
        "updatedAt": "2021/09/01 05:37:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/sm10/symbol.png",
          "logo": "https://images.pokemontcg.io/sm10/logo.png"
        }
      },
      "number": "107",
      "rarity": "Rare Holo GX",
      "artist": "Mitsuhiro Arita",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/sm10/107_hires.png",
      "market": {
        "trendPrice": 27.24,
        "url": "https://prices.pokemontcg.io/cardmarket/sm10-107"
      }
    },
    {
      "id": "sm10-117",
      "name": "Greninja",
      "hp": "130",
      "types": [
        "Darkness"
      ],
      "subtypes": [
        "Stage 2"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Bring Down",
          "cost": [
            "Colorless",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "",
          "text": "The Pokémon that has the least HP remaining, except for this Pokémon, is Knocked Out. (If multiple Pokémon are tied, choose one.)"
        },
        {
          "name": "Mist Slash",
          "cost": [
            "Darkness",
            "Darkness"
          ],
          "convertedEnergyCost": 2,
          "damage": "70",
          "text": "This attack's damage isn't affected by Weakness, Resistance, or any other effects on your opponent's Active Pokémon."
        }
      ],
      "weaknesses": [
        {
          "type": "Fighting",
          "value": "×2"
        }
      ],
      "retreatCost": [],
      "set": {
        "id": "sm10",
        "name": "Unbroken Bonds",
        "series": "Sun & Moon",
        "printedTotal": 214,
        "total": 234,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "UNB",
        "releaseDate": "2019/05/03",
        "updatedAt": "2021/09/01 05:37:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/sm10/symbol.png",
          "logo": "https://images.pokemontcg.io/sm10/logo.png"
        }
      },
      "number": "117",
      "rarity": "Rare Holo",
      "artist": "Yusuke Ohmura",
      "flavorText": "It creates throwing stars out of compressed water. When it spins them and throws them at high speed, these stars can split metal in two.",
      "imageUrl": "https://images.pokemontcg.io/sm10/117_hires.png",
      "market": {
        "trendPrice": 3.28,
        "url": "https://prices.pokemontcg.io/cardmarket/sm10-117"
      }
    },
    {
      "id": "sm6-120",
      "name": "Greninja-GX",
      "hp": "230",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Stage 2",
        "GX"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Haze Slash",
          "cost": [
            "Water",
            "Colorless",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "110",
          "text": "You may shuffle this Pokémon and all cards attached to it into your deck."
        },
        {
          "name": "Shadowy Hunter-GX",
          "cost": [
            "Water",
            "Colorless",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "",
          "text": "This attack does 130 damage to 1 of your opponent's Benched Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.) (You can't use more than 1 GX attack in a game.)"
        }
      ],
      "weaknesses": [
        {
          "type": "Grass",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless",
        "Colorless"
      ],
      "set": {
        "id": "sm6",
        "name": "Forbidden Light",
        "series": "Sun & Moon",
        "printedTotal": 131,
        "total": 150,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "FLI",
        "releaseDate": "2018/05/04",
        "updatedAt": "2019/02/19 23:25:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/sm6/symbol.png",
          "logo": "https://images.pokemontcg.io/sm6/logo.png"
        }
      },
      "number": "120",
      "rarity": "Rare Ultra",
      "artist": "5ban Graphics",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/sm6/120_hires.png",
      "market": {
        "trendPrice": 14.71,
        "url": "https://prices.pokemontcg.io/cardmarket/sm6-120"
      }
    },
    {
      "id": "xyp-XY133",
      "name": "Ash-Greninja-EX",
      "hp": "170",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic",
        "EX"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Dancing Shuriken",
          "cost": [
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "",
          "text": "Flip 3 coins. This attack does 20 damage times the number of heads to 1 of your opponent's Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)"
        },
        {
          "name": "Ninja Blade",
          "cost": [
            "Water",
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "130",
          "text": "This Pokémon can't use Ninja Blade during your next turn."
        }
      ],
      "weaknesses": [
        {
          "type": "Grass",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "xyp",
        "name": "XY Black Star Promos",
        "series": "XY",
        "printedTotal": 211,
        "total": 216,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "PR-XY",
        "releaseDate": "2013/10/12",
        "updatedAt": "2020/08/14 09:35:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/xyp/symbol.png",
          "logo": "https://images.pokemontcg.io/xyp/logo.png"
        }
      },
      "number": "XY133",
      "rarity": "Promo",
      "artist": "5ban Graphics",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/xyp/XY133_hires.png",
      "market": {
        "trendPrice": 20.16,
        "url": "https://prices.pokemontcg.io/cardmarket/xyp-XY133"
      }
    },
    {
      "id": "sm6-133",
      "name": "Greninja-GX",
      "hp": "230",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Stage 2",
        "GX"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Haze Slash",
          "cost": [
            "Water",
            "Colorless",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "110",
          "text": "You may shuffle this Pokémon and all cards attached to it into your deck."
        },
        {
          "name": "Shadowy Hunter-GX",
          "cost": [
            "Water",
            "Colorless",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "",
          "text": "This attack does 130 damage to 1 of your opponent's Benched Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.) (You can't use more than 1 GX attack in a game.)"
        }
      ],
      "weaknesses": [
        {
          "type": "Grass",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless",
        "Colorless"
      ],
      "set": {
        "id": "sm6",
        "name": "Forbidden Light",
        "series": "Sun & Moon",
        "printedTotal": 131,
        "total": 150,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "FLI",
        "releaseDate": "2018/05/04",
        "updatedAt": "2019/02/19 23:25:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/sm6/symbol.png",
          "logo": "https://images.pokemontcg.io/sm6/logo.png"
        }
      },
      "number": "133",
      "rarity": "Rare Rainbow",
      "artist": "5ban Graphics",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/sm6/133_hires.png",
      "market": {
        "trendPrice": 52.14,
        "url": "https://prices.pokemontcg.io/cardmarket/sm6-133"
      }
    },
    {
      "id": "xyp-XY162",
      "name": "Greninja",
      "hp": "130",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Stage 2"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Aqua Shower",
          "cost": [
            "Water"
          ],
          "convertedEnergyCost": 1,
          "damage": "",
          "text": "This attack does 20 damage to each of your opponent's Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)"
        },
        {
          "name": "Dual Cut",
          "cost": [
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "60×",
          "text": "Flip 2 coins. This attack does 60 damage times the number of heads."
        }
      ],
      "weaknesses": [
        {
          "type": "Grass",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "xyp",
        "name": "XY Black Star Promos",
        "series": "XY",
        "printedTotal": 211,
        "total": 216,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "PR-XY",
        "releaseDate": "2013/10/12",
        "updatedAt": "2020/08/14 09:35:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/xyp/symbol.png",
          "logo": "https://images.pokemontcg.io/xyp/logo.png"
        }
      },
      "number": "XY162",
      "rarity": "Promo",
      "artist": "Sanosuke Sakuma",
      "flavorText": "It appears and vanishes with a ninja's grace. It toys with its enemies using swift movements, while slicing them with throwing stars of sharpest water.",
      "imageUrl": "https://images.pokemontcg.io/xyp/XY162_hires.png",
      "market": {
        "trendPrice": 2.28,
        "url": "https://prices.pokemontcg.io/cardmarket/xyp-XY162"
      }
    },
    {
      "id": "smp-SM197",
      "name": "Greninja-GX",
      "hp": "230",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Stage 2",
        "GX"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Mist Slash",
          "cost": [
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "130",
          "text": "This attack's damage isn't affected by Weakness, Resistance, or any other effects on your opponent's Active Pokémon."
        },
        {
          "name": "Dark Mist-GX",
          "cost": [
            "Water"
          ],
          "convertedEnergyCost": 1,
          "damage": "",
          "text": "Put 1 of your opponent's Benched Pokémon and all cards attached to it into your opponent's hand. (You can't use more than 1 GX attack in a game.)"
        }
      ],
      "weaknesses": [
        {
          "type": "Grass",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "smp",
        "name": "SM Black Star Promos",
        "series": "Sun & Moon",
        "printedTotal": 248,
        "total": 250,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "PR-SM",
        "releaseDate": "2017/02/03",
        "updatedAt": "2020/05/01 16:06:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/smp/symbol.png",
          "logo": "https://images.pokemontcg.io/smp/logo.png"
        }
      },
      "number": "SM197",
      "rarity": "Promo",
      "artist": "MPC Film",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/smp/SM197_hires.png",
      "market": {
        "trendPrice": 7.28,
        "url": "https://prices.pokemontcg.io/cardmarket/smp-SM197"
      }
    },
    {
      "id": "sm10-200",
      "name": "Greninja & Zoroark-GX",
      "hp": "250",
      "types": [
        "Darkness"
      ],
      "subtypes": [
        "Basic",
        "TAG TEAM",
        "GX"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Dark Pulse",
          "cost": [
            "Darkness",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "30+",
          "text": "This attack does 30 more damage times the amount of Darkness Energy attached to all of your Pokémon."
        },
        {
          "name": "Dark Union-GX",
          "cost": [
            "Darkness",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "",
          "text": "Put 2 in any combination of Darkness Pokémon-GX and Darkness Pokémon-EX from your discard pile onto your Bench. If this Pokémon has at least 1 extra Energy attached to it (in addition to this attack's cost), attach 2 Energy cards from your discard pile to each Pokémon that you put onto your Bench in this way. (You can't use more than 1 GX attack in a game.)"
        }
      ],
      "weaknesses": [
        {
          "type": "Fighting",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless",
        "Colorless"
      ],
      "set": {
        "id": "sm10",
        "name": "Unbroken Bonds",
        "series": "Sun & Moon",
        "printedTotal": 214,
        "total": 234,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "UNB",
        "releaseDate": "2019/05/03",
        "updatedAt": "2021/09/01 05:37:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/sm10/symbol.png",
          "logo": "https://images.pokemontcg.io/sm10/logo.png"
        }
      },
      "number": "200",
      "rarity": "Rare Ultra",
      "artist": "5ban Graphics",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/sm10/200_hires.png",
      "market": {
        "trendPrice": 25.99,
        "url": "https://prices.pokemontcg.io/cardmarket/sm10-200"
      }
    },
    {
      "id": "sm10-201",
      "name": "Greninja & Zoroark-GX",
      "hp": "250",
      "types": [
        "Darkness"
      ],
      "subtypes": [
        "Basic",
        "TAG TEAM",
        "GX"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Dark Pulse",
          "cost": [
            "Darkness",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "30+",
          "text": "This attack does 30 more damage times the amount of Darkness Energy attached to all of your Pokémon."
        },
        {
          "name": "Dark Union-GX",
          "cost": [
            "Darkness",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "",
          "text": "Put 2 in any combination of Darkness Pokémon-GX and Darkness Pokémon-EX from your discard pile onto your Bench. If this Pokémon has at least 1 extra Energy attached to it (in addition to this attack's cost), attach 2 Energy cards from your discard pile to each Pokémon that you put onto your Bench in this way. (You can't use more than 1 GX attack in a game.)"
        }
      ],
      "weaknesses": [
        {
          "type": "Fighting",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless",
        "Colorless"
      ],
      "set": {
        "id": "sm10",
        "name": "Unbroken Bonds",
        "series": "Sun & Moon",
        "printedTotal": 214,
        "total": 234,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "UNB",
        "releaseDate": "2019/05/03",
        "updatedAt": "2021/09/01 05:37:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/sm10/symbol.png",
          "logo": "https://images.pokemontcg.io/sm10/logo.png"
        }
      },
      "number": "201",
      "rarity": "Rare Ultra",
      "artist": "kodama",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/sm10/201_hires.png",
      "market": {
        "trendPrice": 137.11,
        "url": "https://prices.pokemontcg.io/cardmarket/sm10-201"
      }
    },
    {
      "id": "sm10-222",
      "name": "Greninja & Zoroark-GX",
      "hp": "250",
      "types": [
        "Darkness"
      ],
      "subtypes": [
        "Basic",
        "TAG TEAM",
        "GX"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Dark Pulse",
          "cost": [
            "Darkness",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "30+",
          "text": "This attack does 30 more damage times the amount of Darkness Energy attached to all of your Pokémon."
        },
        {
          "name": "Dark Union-GX",
          "cost": [
            "Darkness",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "",
          "text": "Put 2 in any combination of Darkness Pokémon-GX and Darkness Pokémon-EX from your discard pile onto your Bench. If this Pokémon has at least 1 extra Energy attached to it (in addition to this attack's cost), attach 2 Energy cards from your discard pile to each Pokémon that you put onto your Bench in this way. (You can't use more than 1 GX attack in a game.)"
        }
      ],
      "weaknesses": [
        {
          "type": "Fighting",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless",
        "Colorless"
      ],
      "set": {
        "id": "sm10",
        "name": "Unbroken Bonds",
        "series": "Sun & Moon",
        "printedTotal": 214,
        "total": 234,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "UNB",
        "releaseDate": "2019/05/03",
        "updatedAt": "2021/09/01 05:37:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/sm10/symbol.png",
          "logo": "https://images.pokemontcg.io/sm10/logo.png"
        }
      },
      "number": "222",
      "rarity": "Rare Rainbow",
      "artist": "5ban Graphics",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/sm10/222_hires.png",
      "market": {
        "trendPrice": 34.05,
        "url": "https://prices.pokemontcg.io/cardmarket/sm10-222"
      }
    },
    {
      "id": "swsh8-73",
      "name": "Greninja V",
      "hp": "210",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic",
        "V"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Water Drip",
          "cost": [
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "40",
          "text": ""
        },
        {
          "name": "Dancing Shuriken",
          "cost": [
            "Water",
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "80×",
          "text": "Flip 3 coins. This attack does 80 damage for each heads."
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless",
        "Colorless"
      ],
      "set": {
        "id": "swsh8",
        "name": "Fusion Strike",
        "series": "Sword & Shield",
        "printedTotal": 264,
        "total": 284,
        "legalities": {
          "unlimited": "Legal",
          "standard": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "FST",
        "releaseDate": "2021/11/12",
        "updatedAt": "2021/11/12 07:32:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/swsh8/symbol.png",
          "logo": "https://images.pokemontcg.io/swsh8/logo.png"
        }
      },
      "number": "73",
      "rarity": "Rare Holo V",
      "artist": "5ban Graphics",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/swsh8/73_hires.png",
      "market": {
        "trendPrice": 1.27,
        "url": "https://prices.pokemontcg.io/cardmarket/swsh8-73"
      }
    },
    {
      "id": "swshp-SWSH144",
      "name": "Greninja ★",
      "hp": "130",
      "types": [
        "Darkness"
      ],
      "subtypes": [
        "Basic",
        "Star"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Mist Slash",
          "cost": [
            "Darkness",
            "Colorless",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "100",
          "text": "This attack's damage isn't affected by Weakness or Resistance, or by any effects on your opponent's Active Pokémon."
        }
      ],
      "weaknesses": [
        {
          "type": "Grass",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "swshp",
        "name": "SWSH Black Star Promos",
        "series": "Sword & Shield",
        "printedTotal": 307,
        "total": 304,
        "legalities": {
          "unlimited": "Legal",
          "standard": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "PR-SW",
        "releaseDate": "2019/11/15",
        "updatedAt": "2022/07/23 20:15:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/swshp/symbol.png",
          "logo": "https://images.pokemontcg.io/swshp/logo.png"
        }
      },
      "number": "SWSH144",
      "rarity": "Promo",
      "artist": "Masakazu Fukuda",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/swshp/SWSH144_hires.png",
      "market": {
        "trendPrice": 21.29,
        "url": "https://prices.pokemontcg.io/cardmarket/swshp-SWSH144"
      }
    },
    {
      "id": "swshp-SWSH155",
      "name": "Greninja V-UNION",
      "hp": "300",
      "types": [
        "Water"
      ],
      "subtypes": [
        "V-UNION"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Union Gain",
          "cost": [
            "Colorless"
          ],
          "convertedEnergyCost": 1,
          "damage": "",
          "text": "Attach up to 2 Water Energy cards from your discard pile to this Pokémon."
        },
        {
          "name": "Aqua Edge",
          "cost": [
            "Water"
          ],
          "convertedEnergyCost": 1,
          "damage": "130",
          "text": ""
        },
        {
          "name": "Twister Shuriken",
          "cost": [
            "Water",
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "",
          "text": "This attack does 100 damage to each of your opponent's Benched Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)"
        },
        {
          "name": "Waterfall Blind",
          "cost": [
            "Water",
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "180",
          "text": "During your opponent's next turn, the Defending Pokémon can't retreat."
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless",
        "Colorless"
      ],
      "set": {
        "id": "swshp",
        "name": "SWSH Black Star Promos",
        "series": "Sword & Shield",
        "printedTotal": 307,
        "total": 304,
        "legalities": {
          "unlimited": "Legal",
          "standard": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "PR-SW",
        "releaseDate": "2019/11/15",
        "updatedAt": "2022/07/23 20:15:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/swshp/symbol.png",
          "logo": "https://images.pokemontcg.io/swshp/logo.png"
        }
      },
      "number": "SWSH155",
      "rarity": "Promo",
      "artist": "Shin Nagasawa",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/swshp/SWSH155_hires.png",
      "market": {
        "trendPrice": 4.0,
        "url": "https://prices.pokemontcg.io/cardmarket/swshp-SWSH155"
      }
    },
    {
      "id": "swshp-SWSH156",
      "name": "Greninja V-UNION",
      "hp": "300",
      "types": [
        "Water"
      ],
      "subtypes": [
        "V-UNION"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Union Gain",
          "cost": [
            "Colorless"
          ],
          "convertedEnergyCost": 1,
          "damage": "",
          "text": "Attach up to 2 Water Energy cards from your discard pile to this Pokémon."
        },
        {
          "name": "Aqua Edge",
          "cost": [
            "Water"
          ],
          "convertedEnergyCost": 1,
          "damage": "130",
          "text": ""
        },
        {
          "name": "Twister Shuriken",
          "cost": [
            "Water",
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "",
          "text": "This attack does 100 damage to each of your opponent's Benched Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)"
        },
        {
          "name": "Waterfall Blind",
          "cost": [
            "Water",
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "180",
          "text": "During your opponent's next turn, the Defending Pokémon can't retreat."
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless",
        "Colorless"
      ],
      "set": {
        "id": "swshp",
        "name": "SWSH Black Star Promos",
        "series": "Sword & Shield",
        "printedTotal": 307,
        "total": 304,
        "legalities": {
          "unlimited": "Legal",
          "standard": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "PR-SW",
        "releaseDate": "2019/11/15",
        "updatedAt": "2022/07/23 20:15:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/swshp/symbol.png",
          "logo": "https://images.pokemontcg.io/swshp/logo.png"
        }
      },
      "number": "SWSH156",
      "rarity": "Promo",
      "artist": "Shin Nagasawa",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/swshp/SWSH156_hires.png",
      "market": {
        "trendPrice": 2.73,
        "url": "https://prices.pokemontcg.io/cardmarket/swshp-SWSH156"
      }
    },
    {
      "id": "swshp-SWSH157",
      "name": "Greninja V-UNION",
      "hp": "300",
      "types": [
        "Water"
      ],
      "subtypes": [
        "V-UNION"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Union Gain",
          "cost": [
            "Colorless"
          ],
          "convertedEnergyCost": 1,
          "damage": "",
          "text": "Attach up to 2 Water Energy cards from your discard pile to this Pokémon."
        },
        {
          "name": "Aqua Edge",
          "cost": [
            "Water"
          ],
          "convertedEnergyCost": 1,
          "damage": "130",
          "text": ""
        },
        {
          "name": "Twister Shuriken",
          "cost": [
            "Water",
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "",
          "text": "This attack does 100 damage to each of your opponent's Benched Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)"
        },
        {
          "name": "Waterfall Blind",
          "cost": [
            "Water",
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "180",
          "text": "During your opponent's next turn, the Defending Pokémon can't retreat."
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless",
        "Colorless"
      ],
      "set": {
        "id": "swshp",
        "name": "SWSH Black Star Promos",
        "series": "Sword & Shield",
        "printedTotal": 307,
        "total": 304,
        "legalities": {
          "unlimited": "Legal",
          "standard": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "PR-SW",
        "releaseDate": "2019/11/15",
        "updatedAt": "2022/07/23 20:15:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/swshp/symbol.png",
          "logo": "https://images.pokemontcg.io/swshp/logo.png"
        }
      },
      "number": "SWSH157",
      "rarity": "Promo",
      "artist": "Shin Nagasawa",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/swshp/SWSH157_hires.png",
      "market": {
        "trendPrice": 3.08,
        "url": "https://prices.pokemontcg.io/cardmarket/swshp-SWSH157"
      }
    },
    {
      "id": "swshp-SWSH158",
      "name": "Greninja V-UNION",
      "hp": "300",
      "types": [
        "Water"
      ],
      "subtypes": [
        "V-UNION"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Union Gain",
          "cost": [
            "Colorless"
          ],
          "convertedEnergyCost": 1,
          "damage": "",
          "text": "Attach up to 2 Water Energy cards from your discard pile to this Pokémon."
        },
        {
          "name": "Aqua Edge",
          "cost": [
            "Water"
          ],
          "convertedEnergyCost": 1,
          "damage": "130",
          "text": ""
        },
        {
          "name": "Twister Shuriken",
          "cost": [
            "Water",
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "",
          "text": "This attack does 100 damage to each of your opponent's Benched Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)"
        },
        {
          "name": "Waterfall Blind",
          "cost": [
            "Water",
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "180",
          "text": "During your opponent's next turn, the Defending Pokémon can't retreat."
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless",
        "Colorless"
      ],
      "set": {
        "id": "swshp",
        "name": "SWSH Black Star Promos",
        "series": "Sword & Shield",
        "printedTotal": 307,
        "total": 304,
        "legalities": {
          "unlimited": "Legal",
          "standard": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "PR-SW",
        "releaseDate": "2019/11/15",
        "updatedAt": "2022/07/23 20:15:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/swshp/symbol.png",
          "logo": "https://images.pokemontcg.io/swshp/logo.png"
        }
      },
      "number": "SWSH158",
      "rarity": "Promo",
      "artist": "Shin Nagasawa",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/swshp/SWSH158_hires.png",
      "market": {
        "trendPrice": 2.62,
        "url": "https://prices.pokemontcg.io/cardmarket/swshp-SWSH158"
      }
    },
    {
      "id": "swsh10-46",
      "name": "Radiant Greninja",
      "hp": "130",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic",
        "Radiant"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Moonlight Shuriken",
          "cost": [
            "Water",
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "",
          "text": "Discard 2 Energy from this Pokémon. This attack does 90 damage to 2 of your opponent's Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)"
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "swsh10",
        "name": "Astral Radiance",
        "series": "Sword & Shield",
        "printedTotal": 189,
        "total": 216,
        "legalities": {
          "unlimited": "Legal",
          "standard": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "ASR",
        "releaseDate": "2022/05/27",
        "updatedAt": "2022/05/27 09:45:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/swsh10/symbol.png",
          "logo": "https://images.pokemontcg.io/swsh10/logo.png"
        }
      },
      "number": "46",
      "rarity": "Radiant Rare",
      "artist": "Souichirou Gunjima",
      "flavorText": "It appears and vanishes with a ninja's grace. It toys with its enemies using swift movements, while slicing them with throwing stars of sharpest water.",
      "imageUrl": "https://images.pokemontcg.io/swsh10/46_hires.png",
      "market": {
        "trendPrice": 1.05,
        "url": "https://prices.pokemontcg.io/cardmarket/swsh10-46"
      }
    },
    {
      "id": "swshp-SWSH305",
      "name": "Greninja",
      "hp": "140",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Stage 2"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Coordinated Shuriken",
          "cost": [
            "Water",
            "Colorless",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "120",
          "text": "This attack also does 10 damage to 3 of your opponent's Benched Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)"
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "swshp",
        "name": "SWSH Black Star Promos",
        "series": "Sword & Shield",
        "printedTotal": 307,
        "total": 304,
        "legalities": {
          "unlimited": "Legal",
          "standard": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "PR-SW",
        "releaseDate": "2019/11/15",
        "updatedAt": "2022/07/23 20:15:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/swshp/symbol.png",
          "logo": "https://images.pokemontcg.io/swshp/logo.png"
        }
      },
      "number": "SWSH305",
      "rarity": "Promo",
      "artist": "Taiga Kasai",
      "flavorText": "It creates throwing stars out of compressed water. When it spins them and throws them at high speed, these stars can split metal in two.",
      "imageUrl": "https://images.pokemontcg.io/swshp/SWSH305_hires.png",
      "market": {
        "trendPrice": 44.55,
        "url": "https://prices.pokemontcg.io/cardmarket/swshp-SWSH305"
      }
    },
    {
      "id": "svp-54",
      "name": "Greninja ex",
      "hp": "300",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Stage 2",
        "ex"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Stealthy Shuriken",
          "cost": [
            "Colorless"
          ],
          "convertedEnergyCost": 1,
          "damage": "",
          "text": "This attack does 40 damage to 1 of your opponent's Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)"
        },
        {
          "name": "Torrential Slash",
          "cost": [
            "Water",
            "Water"
          ],
          "convertedEnergyCost": 2,
          "damage": "120+",
          "text": "If your opponent's Active Pokémon already has any damage counters on it, this attack does 120 more damage."
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "svp",
        "name": "Scarlet & Violet Black Star Promos",
        "series": "Scarlet & Violet",
        "printedTotal": 215,
        "total": 196,
        "legalities": {
          "unlimited": "Legal",
          "standard": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "PR-SV",
        "releaseDate": "2023/01/01",
        "updatedAt": "2024/11/09 13:20:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/svp/symbol.png",
          "logo": "https://images.pokemontcg.io/svp/logo.png"
        }
      },
      "number": "54",
      "rarity": "Promo",
      "artist": "takuyoa",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/svp/54_hires.png",
      "market": {
        "trendPrice": 3.43,
        "url": "https://prices.pokemontcg.io/cardmarket/svp-54"
      }
    },
    {
      "id": "sv6-106",
      "name": "Greninja ex",
      "hp": "310",
      "types": [
        "Fighting"
      ],
      "subtypes": [
        "Stage 2",
        "Tera",
        "ex"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Shinobi Blade",
          "cost": [
            "Water"
          ],
          "convertedEnergyCost": 1,
          "damage": "170",
          "text": "You may search your deck for a card and put it into your hand. Then, shuffle your deck."
        },
        {
          "name": "Mirage Barrage",
          "cost": [
            "Water",
            "Colorless",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "",
          "text": "Discard 2 Energy from this Pokémon. This attack does 120 damage to 2 of your opponent's Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)"
        }
      ],
      "weaknesses": [
        {
          "type": "Psychic",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "sv6",
        "name": "Twilight Masquerade",
        "series": "Scarlet & Violet",
        "printedTotal": 167,
        "total": 226,
        "legalities": {
          "unlimited": "Legal",
          "standard": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "TWM",
        "releaseDate": "2024/05/24",
        "updatedAt": "2024/05/23 15:00:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/sv6/symbol.png",
          "logo": "https://images.pokemontcg.io/sv6/logo.png"
        }
      },
      "number": "106",
      "rarity": "Double Rare",
      "artist": "5ban Graphics",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/sv6/106_hires.png",
      "market": {
        "trendPrice": 0.88,
        "url": "https://prices.pokemontcg.io/cardmarket/sv6-106"
      }
    },
    {
      "id": "sv6-198",
      "name": "Greninja ex",
      "hp": "310",
      "types": [
        "Fighting"
      ],
      "subtypes": [
        "Stage 2",
        "Tera",
        "ex"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Shinobi Blade",
          "cost": [
            "Water"
          ],
          "convertedEnergyCost": 1,
          "damage": "170",
          "text": "You may search your deck for a card and put it into your hand. Then, shuffle your deck."
        },
        {
          "name": "Mirage Barrage",
          "cost": [
            "Water",
            "Colorless",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "",
          "text": "Discard 2 Energy from this Pokémon. This attack does 120 damage to 2 of your opponent's Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)"
        }
      ],
      "weaknesses": [
        {
          "type": "Psychic",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "sv6",
        "name": "Twilight Masquerade",
        "series": "Scarlet & Violet",
        "printedTotal": 167,
        "total": 226,
        "legalities": {
          "unlimited": "Legal",
          "standard": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "TWM",
        "releaseDate": "2024/05/24",
        "updatedAt": "2024/05/23 15:00:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/sv6/symbol.png",
          "logo": "https://images.pokemontcg.io/sv6/logo.png"
        }
      },
      "number": "198",
      "rarity": "Ultra Rare",
      "artist": "5ban Graphics",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/sv6/198_hires.png",
      "market": {
        "trendPrice": 4.25,
        "url": "https://prices.pokemontcg.io/cardmarket/sv6-198"
      }
    },
    {
      "id": "sv6-214",
      "name": "Greninja ex",
      "hp": "310",
      "types": [
        "Fighting"
      ],
      "subtypes": [
        "Stage 2",
        "Tera",
        "ex"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Shinobi Blade",
          "cost": [
            "Water"
          ],
          "convertedEnergyCost": 1,
          "damage": "170",
          "text": "You may search your deck for a card and put it into your hand. Then, shuffle your deck."
        },
        {
          "name": "Mirage Barrage",
          "cost": [
            "Water",
            "Colorless",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "",
          "text": "Discard 2 Energy from this Pokémon. This attack does 120 damage to 2 of your opponent's Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)"
        }
      ],
      "weaknesses": [
        {
          "type": "Psychic",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "sv6",
        "name": "Twilight Masquerade",
        "series": "Scarlet & Violet",
        "printedTotal": 167,
        "total": 226,
        "legalities": {
          "unlimited": "Legal",
          "standard": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "TWM",
        "releaseDate": "2024/05/24",
        "updatedAt": "2024/05/23 15:00:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/sv6/symbol.png",
          "logo": "https://images.pokemontcg.io/sv6/logo.png"
        }
      },
      "number": "214",
      "rarity": "Special Illustration Rare",
      "artist": "akagi",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/sv6/214_hires.png",
      "market": {
        "trendPrice": 178.81,
        "url": "https://prices.pokemontcg.io/cardmarket/sv6-214"
      }
    },
    {
      "id": "sv7-41",
      "name": "Greninja ex",
      "hp": "300",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Stage 2",
        "ex"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Shifting Shuriken",
          "cost": [
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "100+",
          "text": "Flip a coin. If heads, this attack does 100 more damage."
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless",
        "Colorless"
      ],
      "set": {
        "id": "sv7",
        "name": "Stellar Crown",
        "series": "Scarlet & Violet",
        "printedTotal": 142,
        "total": 175,
        "legalities": {
          "unlimited": "Legal",
          "standard": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "SCR",
        "releaseDate": "2024/09/13",
        "updatedAt": "2024/09/13 15:00:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/sv7/symbol.png",
          "logo": "https://images.pokemontcg.io/sv7/logo.png"
        }
      },
      "number": "41",
      "rarity": "Double Rare",
      "artist": null,
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/sv7/41_hires.png",
      "market": {
        "trendPrice": 0.74,
        "url": "https://prices.pokemontcg.io/cardmarket/sv7-41"
      }
    },
    {
      "id": "svp-132",
      "name": "Greninja ex",
      "hp": "300",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Stage 2",
        "ex"
      ],
      "evolvesTo": [],
      "attacks": [
        {
          "name": "Stealthy Shuriken",
          "cost": [
            "Colorless"
          ],
          "convertedEnergyCost": 1,
          "damage": "",
          "text": "This attack does 40 damage to 1 of your opponent's Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)"
        },
        {
          "name": "Torrential Slash",
          "cost": [
            "Water",
            "Water"
          ],
          "convertedEnergyCost": 2,
          "damage": "120+",
          "text": "If your opponent's Active Pokémon already has any damage counters on it, this attack does 120 more damage."
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "svp",
        "name": "Scarlet & Violet Black Star Promos",
        "series": "Scarlet & Violet",
        "printedTotal": 215,
        "total": 196,
        "legalities": {
          "unlimited": "Legal",
          "standard": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "PR-SV",
        "releaseDate": "2023/01/01",
        "updatedAt": "2024/11/09 13:20:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/svp/symbol.png",
          "logo": "https://images.pokemontcg.io/svp/logo.png"
        }
      },
      "number": "132",
      "rarity": "Promo",
      "artist": "SIE NANAHARA",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/svp/132_hires.png",
      "market": {
        "trendPrice": 22.58,
        "url": "https://prices.pokemontcg.io/cardmarket/svp-132"
      }
    }
  ],
  "sprites": [
    "https://archives.bulbagarden.net/media/upload/b/b8/Spr_6x_658.png",
    "https://archives.bulbagarden.net/media/upload/8/88/Spr_b_6x_658.png",
    "https://archives.bulbagarden.net/media/upload/b/b8/Spr_6x_658.png",
    "https://archives.bulbagarden.net/media/upload/8/88/Spr_b_6x_658.png",
    "https://archives.bulbagarden.net/media/upload/4/41/Spr_6x_658_s.png",
    "https://archives.bulbagarden.net/media/upload/4/4c/Spr_b_6x_658_s.png",
    "https://archives.bulbagarden.net/media/upload/4/41/Spr_6x_658_s.png",
    "https://archives.bulbagarden.net/media/upload/4/4c/Spr_b_6x_658_s.png",
    "https://archives.bulbagarden.net/media/upload/f/f3/Spr_7s_658.png",
    "https://archives.bulbagarden.net/media/upload/b/b0/Spr_b_7s_658.png",
    "https://archives.bulbagarden.net/media/upload/f/f3/Spr_7s_658.png",
    "https://archives.bulbagarden.net/media/upload/b/b0/Spr_b_7s_658.png",
    "https://archives.bulbagarden.net/media/upload/f/ff/Spr_7s_658A.png",
    "https://archives.bulbagarden.net/media/upload/3/39/Spr_b_7s_658A.png",
    "https://archives.bulbagarden.net/media/upload/f/ff/Spr_7s_658A.png",
    "https://archives.bulbagarden.net/media/upload/3/39/Spr_b_7s_658A.png",
    "https://archives.bulbagarden.net/media/upload/8/82/Spr_7s_658_s.png",
    "https://archives.bulbagarden.net/media/upload/a/a4/Spr_b_7s_658_s.png",
    "https://archives.bulbagarden.net/media/upload/8/82/Spr_7s_658_s.png",
    "https://archives.bulbagarden.net/media/upload/a/a4/Spr_b_7s_658_s.png",
    "https://archives.bulbagarden.net/media/upload/8/8d/Spr_7s_658A_s.png",
    "https://archives.bulbagarden.net/media/upload/3/33/Spr_b_7s_658A_s.png",
    "https://archives.bulbagarden.net/media/upload/8/8d/Spr_7s_658A_s.png",
    "https://archives.bulbagarden.net/media/upload/3/33/Spr_b_7s_658A_s.png",
    "https://archives.bulbagarden.net/media/upload/thumb/0/0d/HOME0658.png/200px-HOME0658.png",
    "https://archives.bulbagarden.net/media/upload/thumb/1/1b/HOME0658_s.png/200px-HOME0658_s.png",
    "https://archives.bulbagarden.net/media/upload/thumb/1/12/HOME0658A.png/200px-HOME0658A.png",
    "https://archives.bulbagarden.net/media/upload/thumb/0/09/HOME0658A_s.png/200px-HOME0658A_s.png"
  ]
}


const piplupJson = {
  "name": "Piplup",
  "description": "Piplup (Japanese: ポッチャマ Pochama) is a Water-type Pokémon introduced in Generation IV.\nPiplup is a light-blue, penguin-like Pokémon, which is covered in thick down to insulate against the cold. It has a dark blue head with a primarily white face and a short, yellow beak. The dark blue feathers on its head extend down its back and around its neck, which causes it to appear to be wearing a cape. There are two white ovals on its chest and a small, light-blue marking resembles a crown above its beak. It has flipper-like arms and yellow feet with three toes each.\n",
  "pokemonData": {
    "nationalNumber": "0393",
    "type": [
      "Water"
    ],
    "species": "Penguin Pokémon",
    "url": "https://img.pokemondb.net/artwork/piplup.jpg",
    "height": "0.4 m (1′04″)",
    "weight": "0.4 m (1′04″)",
    "abilities": [
      {
        "name": "Torrent",
        "hidden": false
      },
      {
        "name": "Competitive",
        "hidden": true
      }
    ],
    "localNumbers": {
      "Diamond/Pearl": "0007",
      "Platinum": "0007",
      "Brilliant Diamond/Shining Pearl": "0007",
      "Legends: Arceus": "0161",
      "The Indigo Disk": "0197"
    },
    "training": {
      "evYield": "1 Sp. Atk",
      "catchRate": "45(5.9% with PokéBall, full HP)",
      "baseFriendship": "50",
      "baseExp": "63",
      "growthRate": "Medium Slow"
    },
    "breeding": {
      "eggGroups": [
        "Field",
        "Water 1"
      ],
      "genderRatio": {
        "male": "87.5%",
        "female": "12.5%"
      },
      "eggCycles": 20,
      "steps": "4,884–5,140 steps"
    }
  },
  "baseStats": {
    "hp": {
      "base": 53,
      "min": 216,
      "max": 310
    },
    "attack": {
      "base": 51,
      "min": 96,
      "max": 221
    },
    "defense": {
      "base": 53,
      "min": 99,
      "max": 225
    },
    "spAtk": {
      "base": 61,
      "min": 114,
      "max": 243
    },
    "spDef": {
      "base": 56,
      "min": 105,
      "max": 232
    },
    "speed": {
      "base": 40,
      "min": 76,
      "max": 196
    },
    "total": 314
  },
  "typeDefenses": {
    "abilities": {
      "default": {
        "type_effectiveness": {
          "Normal": 1,
          "Fire": 0.5,
          "Water": 0.5,
          "Electric": "2",
          "Grass": "2",
          "Ice": 0.5,
          "Fighting": 1,
          "Poison": 1,
          "Ground": 1,
          "Flying": 1,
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
  "evolution": [
    {
      "name": "Piplup",
      "number": "#0393",
      "url": "https://img.pokemondb.net/sprites/home/normal/2x/piplup.jpg",
      "method": "– (Base form)",
      "type": [
        "Water"
      ]
    },
    {
      "name": "Prinplup",
      "number": "#0394",
      "url": "https://img.pokemondb.net/sprites/home/normal/2x/prinplup.jpg",
      "method": "Level 16",
      "type": [
        "Water"
      ]
    },
    {
      "name": "Empoleon",
      "number": "#0395",
      "url": "https://img.pokemondb.net/sprites/home/normal/2x/empoleon.jpg",
      "method": "Level 36",
      "type": [
        "Water",
        "Steel"
      ]
    }
  ],
  "pokedexEntries": {
    "diamond": "Because it is very proud, it hates accepting food from people. Its thick down guards it from cold.",
    "pearl": "It lives along shores in northern countries. A skilled swimmer, it dives for over 10 minutes to hunt.",
    "platinum": "A poor walker, it often falls down. However, its strong pride makes it puff up its chest without a care.",
    "heartgold": "It doesn’t like to be taken care of. It’s difficult to bond with since it won’t listen to its Trainer.",
    "soulsilver": "It doesn’t like to be taken care of. It’s difficult to bond with since it won’t listen to its Trainer.",
    "black": "A poor walker, it often falls down. However, its strong pride makes it puff up its chest without a care.",
    "white": "A poor walker, it often falls down. However, its strong pride makes it puff up its chest without a care.",
    "black-2": "A poor walker, it often falls down. However, its strong pride makes it puff up its chest without a care.",
    "white-2": "A poor walker, it often falls down. However, its strong pride makes it puff up its chest without a care.",
    "x": "It doesn’t like to be taken care of. It’s difficult to bond with since it won’t listen to its Trainer.",
    "omega-ruby": "It doesn’t like to be taken care of. It’s difficult to bond with since it won’t listen to its Trainer.",
    "y": "Because it is very proud, it hates accepting food from people. Its thick down guards it from cold.",
    "alpha-sapphire": "Because it is very proud, it hates accepting food from people. Its thick down guards it from cold.",
    "brilliant-diamond": "Because it is very proud, it hates accepting food from people. Its thick down guards it from cold.",
    "shining-pearl": "It lives along the shore in northern countries. A skilled swimmer, it dives for over 10 minutes while hunting.",
    "legends:-arceus": "Prefers cold climes and appears along coasts. It’s an adorable little thing—as cute as any child—but it’s also prideful, unwilling to accept handouts from people."
  },
  "movesLearnt": {
    "moves_learnt_by_level_up": [
      {
        "level": "1",
        "move": "Pound",
        "type": "Normal",
        "category": "physical",
        "power": "40",
        "accuracy": "100"
      },
      {
        "level": "4",
        "move": "Growl",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "100"
      },
      {
        "level": "8",
        "move": "Bubble",
        "type": "Water",
        "category": "special",
        "power": "20",
        "accuracy": "100"
      },
      {
        "level": "11",
        "move": "Water Sport",
        "type": "Water",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "15",
        "move": "Peck",
        "type": "Flying",
        "category": "physical",
        "power": "35",
        "accuracy": "100"
      },
      {
        "level": "18",
        "move": "Bide",
        "type": "Normal",
        "category": "physical",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "22",
        "move": "BubbleBeam",
        "type": "Water",
        "category": "special",
        "power": "65",
        "accuracy": "100"
      },
      {
        "level": "25",
        "move": "Fury Attack",
        "type": "Normal",
        "category": "physical",
        "power": "15",
        "accuracy": "85"
      },
      {
        "level": "29",
        "move": "Brine",
        "type": "Water",
        "category": "special",
        "power": "65",
        "accuracy": "100"
      },
      {
        "level": "32",
        "move": "Whirlpool",
        "type": "Water",
        "category": "special",
        "power": "15",
        "accuracy": "70"
      },
      {
        "level": "36",
        "move": "Mist",
        "type": "Ice",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "39",
        "move": "Drill Peck",
        "type": "Flying",
        "category": "physical",
        "power": "80",
        "accuracy": "100"
      },
      {
        "level": "43",
        "move": "Hydro Pump",
        "type": "Water",
        "category": "special",
        "power": "120",
        "accuracy": "80"
      },
      {
        "level": "18",
        "move": "BubbleBeam",
        "type": "Water",
        "category": "special",
        "power": "65",
        "accuracy": "100"
      },
      {
        "level": "22",
        "move": "Bide",
        "type": "Normal",
        "category": "physical",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "18",
        "move": "Bubble Beam",
        "type": "Water",
        "category": "special",
        "power": "65",
        "accuracy": "100"
      },
      {
        "level": "6",
        "move": "Water Gun",
        "type": "Water",
        "category": "special",
        "power": "40",
        "accuracy": "100"
      },
      {
        "level": "11",
        "move": "Charm",
        "type": "Fairy",
        "category": "status",
        "power": "—",
        "accuracy": "100"
      },
      {
        "level": "22",
        "move": "Swagger",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "85"
      },
      {
        "level": "8",
        "move": "Water Gun",
        "type": "Water",
        "category": "special",
        "power": "40",
        "accuracy": "100"
      }
    ],
    "moves_learnt_by_hm": [
      {
        "level": "01",
        "move": "Cut",
        "type": "Normal",
        "category": "physical",
        "power": "50",
        "accuracy": "95"
      },
      {
        "level": "03",
        "move": "Surf",
        "type": "Water",
        "category": "special",
        "power": "95",
        "accuracy": "100"
      },
      {
        "level": "05",
        "move": "Defog",
        "type": "Flying",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "07",
        "move": "Waterfall",
        "type": "Water",
        "category": "physical",
        "power": "80",
        "accuracy": "100"
      },
      {
        "level": "05",
        "move": "Waterfall",
        "type": "Water",
        "category": "physical",
        "power": "80",
        "accuracy": "100"
      },
      {
        "level": "06",
        "move": "Dive",
        "type": "Water",
        "category": "physical",
        "power": "80",
        "accuracy": "100"
      }
    ],
    "tmMoves": [
      {
        "level": "03",
        "move": "Water Pulse",
        "type": "Water",
        "category": "special",
        "power": "60",
        "accuracy": "100"
      },
      {
        "level": "06",
        "move": "Toxic",
        "type": "Poison",
        "category": "status",
        "power": "—",
        "accuracy": "85"
      },
      {
        "level": "07",
        "move": "Hail",
        "type": "Ice",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "10",
        "move": "Hidden Power",
        "type": "Normal",
        "category": "special",
        "power": "60",
        "accuracy": "100"
      },
      {
        "level": "13",
        "move": "Ice Beam",
        "type": "Ice",
        "category": "special",
        "power": "95",
        "accuracy": "100"
      },
      {
        "level": "14",
        "move": "Blizzard",
        "type": "Ice",
        "category": "special",
        "power": "120",
        "accuracy": "70"
      },
      {
        "level": "17",
        "move": "Protect",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "18",
        "move": "Rain Dance",
        "type": "Water",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "21",
        "move": "Frustration",
        "type": "Normal",
        "category": "physical",
        "power": "—",
        "accuracy": "100"
      },
      {
        "level": "27",
        "move": "Return",
        "type": "Normal",
        "category": "physical",
        "power": "—",
        "accuracy": "100"
      },
      {
        "level": "28",
        "move": "Dig",
        "type": "Ground",
        "category": "physical",
        "power": "80",
        "accuracy": "100"
      },
      {
        "level": "31",
        "move": "Brick Break",
        "type": "Fighting",
        "category": "physical",
        "power": "75",
        "accuracy": "100"
      },
      {
        "level": "32",
        "move": "Double Team",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "39",
        "move": "Rock Tomb",
        "type": "Rock",
        "category": "physical",
        "power": "50",
        "accuracy": "80"
      },
      {
        "level": "40",
        "move": "Aerial Ace",
        "type": "Flying",
        "category": "physical",
        "power": "60",
        "accuracy": "∞"
      },
      {
        "level": "42",
        "move": "Facade",
        "type": "Normal",
        "category": "physical",
        "power": "70",
        "accuracy": "100"
      },
      {
        "level": "43",
        "move": "Secret Power",
        "type": "Normal",
        "category": "physical",
        "power": "70",
        "accuracy": "100"
      },
      {
        "level": "44",
        "move": "Rest",
        "type": "Psychic",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "45",
        "move": "Attract",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "100"
      },
      {
        "level": "55",
        "move": "Brine",
        "type": "Water",
        "category": "special",
        "power": "65",
        "accuracy": "100"
      },
      {
        "level": "56",
        "move": "Fling",
        "type": "Dark",
        "category": "physical",
        "power": "—",
        "accuracy": "100"
      },
      {
        "level": "58",
        "move": "Endure",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "76",
        "move": "Stealth Rock",
        "type": "Rock",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "78",
        "move": "Captivate",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "100"
      },
      {
        "level": "82",
        "move": "Sleep Talk",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "83",
        "move": "Natural Gift",
        "type": "Normal",
        "category": "physical",
        "power": "—",
        "accuracy": "100"
      },
      {
        "level": "86",
        "move": "Grass Knot",
        "type": "Grass",
        "category": "special",
        "power": "—",
        "accuracy": "100"
      },
      {
        "level": "87",
        "move": "Swagger",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "90"
      },
      {
        "level": "88",
        "move": "Pluck",
        "type": "Flying",
        "category": "physical",
        "power": "60",
        "accuracy": "100"
      },
      {
        "level": "90",
        "move": "Substitute",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "48",
        "move": "Round",
        "type": "Normal",
        "category": "special",
        "power": "60",
        "accuracy": "100"
      },
      {
        "level": "49",
        "move": "Echoed Voice",
        "type": "Normal",
        "category": "special",
        "power": "40",
        "accuracy": "100"
      },
      {
        "level": "55",
        "move": "Scald",
        "type": "Water",
        "category": "special",
        "power": "80",
        "accuracy": "100"
      },
      {
        "level": "60",
        "move": "Quash",
        "type": "Dark",
        "category": "status",
        "power": "—",
        "accuracy": "100"
      },
      {
        "level": "88",
        "move": "Sleep Talk",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "100",
        "move": "Confide",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "01",
        "move": "Work Up",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "94",
        "move": "Surf",
        "type": "Water",
        "category": "special",
        "power": "90",
        "accuracy": "100"
      },
      {
        "level": "98",
        "move": "Waterfall",
        "type": "Water",
        "category": "physical",
        "power": "80",
        "accuracy": "100"
      },
      {
        "level": "1",
        "move": "Pound",
        "type": "Normal",
        "category": "physical",
        "power": "40",
        "accuracy": "100"
      },
      {
        "level": "4",
        "move": "Growl",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "100"
      },
      {
        "level": "6",
        "move": "Water Gun",
        "type": "Water",
        "category": "special",
        "power": "40",
        "accuracy": "100"
      },
      {
        "level": "11",
        "move": "Charm",
        "type": "Fairy",
        "category": "status",
        "power": "—",
        "accuracy": "100"
      },
      {
        "level": "15",
        "move": "Peck",
        "type": "Flying",
        "category": "physical",
        "power": "35",
        "accuracy": "100"
      },
      {
        "level": "18",
        "move": "Bubble Beam",
        "type": "Water",
        "category": "special",
        "power": "65",
        "accuracy": "100"
      },
      {
        "level": "22",
        "move": "Swagger",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "85"
      },
      {
        "level": "25",
        "move": "Fury Attack",
        "type": "Normal",
        "category": "physical",
        "power": "15",
        "accuracy": "85"
      },
      {
        "level": "29",
        "move": "Brine",
        "type": "Water",
        "category": "special",
        "power": "65",
        "accuracy": "100"
      },
      {
        "level": "32",
        "move": "Whirlpool",
        "type": "Water",
        "category": "special",
        "power": "35",
        "accuracy": "85"
      },
      {
        "level": "36",
        "move": "Mist",
        "type": "Ice",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "39",
        "move": "Drill Peck",
        "type": "Flying",
        "category": "physical",
        "power": "80",
        "accuracy": "100"
      },
      {
        "level": "43",
        "move": "Hydro Pump",
        "type": "Water",
        "category": "special",
        "power": "110",
        "accuracy": "80"
      },
      {
        "level": "02",
        "move": "Charm",
        "type": "Fairy",
        "category": "status",
        "power": "—",
        "accuracy": "100"
      },
      {
        "level": "04",
        "move": "Agility",
        "type": "Psychic",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "07",
        "move": "Protect",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "11",
        "move": "Water Pulse",
        "type": "Water",
        "category": "special",
        "power": "60",
        "accuracy": "100"
      },
      {
        "level": "19",
        "move": "Disarming Voice",
        "type": "Fairy",
        "category": "special",
        "power": "40",
        "accuracy": "∞"
      },
      {
        "level": "22",
        "move": "Chilling Water",
        "type": "Water",
        "category": "special",
        "power": "50",
        "accuracy": "100"
      },
      {
        "level": "25",
        "move": "Facade",
        "type": "Normal",
        "category": "physical",
        "power": "70",
        "accuracy": "100"
      },
      {
        "level": "27",
        "move": "Aerial Ace",
        "type": "Flying",
        "category": "physical",
        "power": "60",
        "accuracy": "∞"
      },
      {
        "level": "32",
        "move": "Swift",
        "type": "Normal",
        "category": "special",
        "power": "60",
        "accuracy": "∞"
      },
      {
        "level": "34",
        "move": "Icy Wind",
        "type": "Ice",
        "category": "special",
        "power": "55",
        "accuracy": "95"
      },
      {
        "level": "36",
        "move": "Rock Tomb",
        "type": "Rock",
        "category": "physical",
        "power": "60",
        "accuracy": "95"
      },
      {
        "level": "43",
        "move": "Fling",
        "type": "Dark",
        "category": "physical",
        "power": "—",
        "accuracy": "100"
      },
      {
        "level": "47",
        "move": "Endure",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "50",
        "move": "Rain Dance",
        "type": "Water",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "52",
        "move": "Snowscape",
        "type": "Ice",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "58",
        "move": "Brick Break",
        "type": "Fighting",
        "category": "physical",
        "power": "75",
        "accuracy": "100"
      },
      {
        "level": "70",
        "move": "Sleep Talk",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "77",
        "move": "Waterfall",
        "type": "Water",
        "category": "physical",
        "power": "80",
        "accuracy": "100"
      },
      {
        "level": "81",
        "move": "Grass Knot",
        "type": "Grass",
        "category": "special",
        "power": "—",
        "accuracy": "100"
      },
      {
        "level": "85",
        "move": "Rest",
        "type": "Psychic",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "103",
        "move": "Substitute",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "110",
        "move": "Liquidation",
        "type": "Water",
        "category": "physical",
        "power": "85",
        "accuracy": "100"
      },
      {
        "level": "123",
        "move": "Surf",
        "type": "Water",
        "category": "special",
        "power": "90",
        "accuracy": "100"
      },
      {
        "level": "124",
        "move": "Ice Spinner",
        "type": "Ice",
        "category": "physical",
        "power": "80",
        "accuracy": "100"
      },
      {
        "level": "130",
        "move": "Helping Hand",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "135",
        "move": "Ice Beam",
        "type": "Ice",
        "category": "special",
        "power": "90",
        "accuracy": "100"
      },
      {
        "level": "142",
        "move": "Hydro Pump",
        "type": "Water",
        "category": "special",
        "power": "110",
        "accuracy": "80"
      },
      {
        "level": "143",
        "move": "Blizzard",
        "type": "Ice",
        "category": "special",
        "power": "110",
        "accuracy": "70"
      },
      {
        "level": "145",
        "move": "Water Pledge",
        "type": "Water",
        "category": "special",
        "power": "80",
        "accuracy": "100"
      },
      {
        "level": "171",
        "move": "Tera Blast",
        "type": "Normal",
        "category": "special",
        "power": "80",
        "accuracy": "100"
      },
      {
        "level": "174",
        "move": "Haze",
        "type": "Ice",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "193",
        "move": "Weather Ball",
        "type": "Normal",
        "category": "special",
        "power": "50",
        "accuracy": "100"
      },
      {
        "level": "196",
        "move": "Flip Turn",
        "type": "Water",
        "category": "physical",
        "power": "60",
        "accuracy": "100"
      },
      {
        "level": "203",
        "move": "Psych Up",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "level": "208",
        "move": "Whirlpool",
        "type": "Water",
        "category": "special",
        "power": "35",
        "accuracy": "85"
      },
      {
        "level": "212",
        "move": "Triple Axel",
        "type": "Ice",
        "category": "physical",
        "power": "20",
        "accuracy": "90"
      },
      {
        "level": "216",
        "move": "Feather Dance",
        "type": "Flying",
        "category": "status",
        "power": "—",
        "accuracy": "100"
      }
    ],
    "egg_moves": [
      {
        "move": "Agility",
        "type": "Psychic",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "move": "Aqua Ring",
        "type": "Water",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "move": "Double Hit",
        "type": "Normal",
        "category": "physical",
        "power": "35",
        "accuracy": "90"
      },
      {
        "move": "Flail",
        "type": "Normal",
        "category": "physical",
        "power": "—",
        "accuracy": "100"
      },
      {
        "move": "Hydro Pump",
        "type": "Water",
        "category": "special",
        "power": "120",
        "accuracy": "80"
      },
      {
        "move": "Mud Sport",
        "type": "Ground",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "move": "Mud-Slap",
        "type": "Ground",
        "category": "special",
        "power": "20",
        "accuracy": "100"
      },
      {
        "move": "Snore",
        "type": "Normal",
        "category": "special",
        "power": "40",
        "accuracy": "100"
      },
      {
        "move": "Supersonic",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "55"
      },
      {
        "move": "Yawn",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "move": "Bide",
        "type": "Normal",
        "category": "physical",
        "power": "—",
        "accuracy": "—"
      },
      {
        "move": "FeatherDance",
        "type": "Flying",
        "category": "status",
        "power": "—",
        "accuracy": "100"
      },
      {
        "move": "Icy Wind",
        "type": "Ice",
        "category": "special",
        "power": "55",
        "accuracy": "95"
      },
      {
        "move": "Feather Dance",
        "type": "Flying",
        "category": "status",
        "power": "—",
        "accuracy": "100"
      },
      {
        "move": "Power Trip",
        "type": "Dark",
        "category": "physical",
        "power": "20",
        "accuracy": "100"
      },
      {
        "move": "Roost",
        "type": "Flying",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      }
    ],
    "transfer_only_moves": [
      {
        "move": "Captivate",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "100"
      },
      {
        "move": "Defog",
        "type": "Flying",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "move": "Endure",
        "type": "Normal",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "move": "Headbutt",
        "type": "Normal",
        "category": "physical",
        "power": "70",
        "accuracy": "100"
      },
      {
        "move": "Natural Gift",
        "type": "Normal",
        "category": "physical",
        "power": "—",
        "accuracy": "100"
      },
      {
        "move": "Secret Power",
        "type": "Normal",
        "category": "physical",
        "power": "70",
        "accuracy": "100"
      },
      {
        "move": "Water Pulse",
        "type": "Water",
        "category": "special",
        "power": "60",
        "accuracy": "100"
      },
      {
        "move": "Pluck",
        "type": "Flying",
        "category": "physical",
        "power": "60",
        "accuracy": "100"
      },
      {
        "move": "Cut",
        "type": "Normal",
        "category": "physical",
        "power": "50",
        "accuracy": "95"
      },
      {
        "move": "Dig",
        "type": "Ground",
        "category": "physical",
        "power": "80",
        "accuracy": "100"
      },
      {
        "move": "Dive",
        "type": "Water",
        "category": "physical",
        "power": "80",
        "accuracy": "100"
      }
    ],
    "pre_evolution_moves": [],
    "special_moves": [],
    "move_tutor_moves": [
      {
        "move": "Dive",
        "type": "Water",
        "category": "physical",
        "power": "80",
        "accuracy": "100"
      },
      {
        "move": "Icy Wind",
        "type": "Ice",
        "category": "special",
        "power": "55",
        "accuracy": "95"
      },
      {
        "move": "Mud-Slap",
        "type": "Ground",
        "category": "special",
        "power": "20",
        "accuracy": "100"
      },
      {
        "move": "Signal Beam",
        "type": "Bug",
        "category": "special",
        "power": "75",
        "accuracy": "100"
      },
      {
        "move": "Snore",
        "type": "Normal",
        "category": "special",
        "power": "40",
        "accuracy": "100"
      },
      {
        "move": "Water Pledge",
        "type": "Water",
        "category": "special",
        "power": "50",
        "accuracy": "100"
      },
      {
        "move": "Aerial Ace",
        "type": "Flying",
        "category": "physical",
        "power": "60",
        "accuracy": "∞"
      },
      {
        "move": "Baby-Doll Eyes",
        "type": "Fairy",
        "category": "status",
        "power": "—",
        "accuracy": "100"
      },
      {
        "move": "Ice Beam",
        "type": "Ice",
        "category": "special",
        "power": "90",
        "accuracy": "100"
      },
      {
        "move": "Rest",
        "type": "Psychic",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "move": "Rock Smash",
        "type": "Fighting",
        "category": "physical",
        "power": "40",
        "accuracy": "100"
      },
      {
        "move": "Stealth Rock",
        "type": "Rock",
        "category": "status",
        "power": "—",
        "accuracy": "—"
      },
      {
        "move": "Water Pulse",
        "type": "Water",
        "category": "special",
        "power": "60",
        "accuracy": "100"
      }
    ],
    "moves_learnt_on_evolution": [],
    "event_moves": [],
    "form_moves": []
  },
  "locations": [
    {
      "game": "Diamond",
      "locations": [
        "Lake Verity"
      ]
    },
    {
      "game": "Pearl",
      "locations": [
        "Lake Verity"
      ]
    },
    {
      "game": "Platinum",
      "locations": [
        "Route 201"
      ]
    },
    {
      "game": "HeartGold",
      "locations": [
        "Trade/migrate from another game"
      ]
    },
    {
      "game": "SoulSilver",
      "locations": [
        "Trade/migrate from another game"
      ]
    },
    {
      "game": "Black",
      "locations": [
        "Trade/migrate from another game"
      ]
    },
    {
      "game": "White",
      "locations": [
        "Trade/migrate from another game"
      ]
    },
    {
      "game": "Black 2",
      "locations": [
        "Trade/migrate from another game"
      ]
    },
    {
      "game": "White 2",
      "locations": [
        "Trade/migrate from another game"
      ]
    },
    {
      "game": "X",
      "locations": [
        "Trade/migrate from another game"
      ]
    },
    {
      "game": "Y",
      "locations": [
        "Trade/migrate from another game"
      ]
    },
    {
      "game": "Omega Ruby",
      "locations": [
        "Route 101"
      ]
    },
    {
      "game": "Alpha Sapphire",
      "locations": [
        "Route 101"
      ]
    },
    {
      "game": "Sun",
      "locations": [
        "Trade/migrate from another game"
      ]
    },
    {
      "game": "Moon",
      "locations": [
        "Trade/migrate from another game"
      ]
    },
    {
      "game": "Ultra Sun",
      "locations": [
        "Prinplup",
        "Empoleon"
      ]
    },
    {
      "game": "Ultra Moon",
      "locations": [
        "Prinplup",
        "Empoleon"
      ]
    },
    {
      "game": "Let's Go Pikachu",
      "locations": [
        "Not available in this game"
      ]
    },
    {
      "game": "Let's Go Eevee",
      "locations": [
        "Not available in this game"
      ]
    },
    {
      "game": "Sword",
      "locations": [
        "Not available in this game"
      ]
    },
    {
      "game": "Shield",
      "locations": [
        "Not available in this game"
      ]
    },
    {
      "game": "Brilliant Diamond",
      "locations": [
        "Fountainspring Cave",
        "Riverbank Cave",
        "Still-Water Cavern"
      ]
    },
    {
      "game": "Shining Pearl",
      "locations": [
        "Fountainspring Cave",
        "Riverbank Cave",
        "Still-Water Cavern"
      ]
    },
    {
      "game": "Legends: Arceus",
      "locations": [
        "Spring Path"
      ]
    },
    {
      "game": "Scarlet",
      "locations": [
        "Location data not yet available"
      ]
    },
    {
      "game": "Violet",
      "locations": [
        "Location data not yet available"
      ]
    }
  ],
  "cards": [
    {
      "id": "dpp-DP03",
      "name": "Piplup",
      "hp": "60",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic"
      ],
      "evolvesTo": [
        "Prinplup"
      ],
      "attacks": [
        {
          "name": "Peck",
          "cost": [],
          "convertedEnergyCost": 0,
          "damage": "10",
          "text": ""
        },
        {
          "name": "Water Splash",
          "cost": [
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "20+",
          "text": "Flip a coin. If heads, this attack does 20 damage plus 10 more damage."
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "+10"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "dpp",
        "name": "DP Black Star Promos",
        "series": "Diamond & Pearl",
        "printedTotal": 56,
        "total": 56,
        "legalities": {
          "unlimited": "Legal"
        },
        "ptcgoCode": "PR-DPP",
        "releaseDate": "2007/05/01",
        "updatedAt": "2020/08/14 09:35:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/dpp/symbol.png",
          "logo": "https://images.pokemontcg.io/dpp/logo.png"
        }
      },
      "number": "DP03",
      "rarity": "Promo",
      "artist": "Atsuko Nishida",
      "flavorText": "Because it is very proud, it hates accepting food from people. Its thick down guards it from cold.",
      "imageUrl": "https://images.pokemontcg.io/dpp/DP03_hires.png",
      "market": {
        "trendPrice": null,
        "url": "https://prices.pokemontcg.io/cardmarket/dpp-DP03"
      }
    },
    {
      "id": "pop6-15",
      "name": "Piplup",
      "hp": "60",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic"
      ],
      "evolvesTo": [
        "Prinplup"
      ],
      "attacks": [
        {
          "name": "Peck",
          "cost": [],
          "convertedEnergyCost": 0,
          "damage": "10",
          "text": ""
        },
        {
          "name": "Water Spash",
          "cost": [
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "20+",
          "text": "Flip a coin. If heads, this attack does 20 damage plus 10 more damage."
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "+10"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "pop6",
        "name": "POP Series 6",
        "series": "POP",
        "printedTotal": 17,
        "total": 17,
        "legalities": {
          "unlimited": "Legal"
        },
        "releaseDate": "2007/09/01",
        "updatedAt": "2020/05/01 16:06:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/pop6/symbol.png",
          "logo": "https://images.pokemontcg.io/pop6/logo.png"
        }
      },
      "number": "15",
      "rarity": "Common",
      "artist": "Atsuko Nishida",
      "flavorText": "Because it is very proud, it hates accepting food from people. Its thick down guards it from cold.",
      "imageUrl": "https://images.pokemontcg.io/pop6/15_hires.png",
      "market": {
        "trendPrice": 1.59,
        "url": "https://prices.pokemontcg.io/cardmarket/pop6-15"
      }
    },
    {
      "id": "pop9-16",
      "name": "Piplup",
      "hp": "50",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic"
      ],
      "evolvesTo": [
        "Prinplup"
      ],
      "attacks": [
        {
          "name": "Water Sport",
          "cost": [
            "Water"
          ],
          "convertedEnergyCost": 1,
          "damage": "10+",
          "text": "If Piplup has less Energy attached to it than the Defending Pokémon, this attack does 10 damage plus more 10 more damage."
        },
        {
          "name": "Wavelet",
          "cost": [
            "Water",
            "Colorless",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "40",
          "text": "If you have Buizel in play, this attack does 10 damage to each of your opponent's Benched Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)"
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "+10"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "pop9",
        "name": "POP Series 9",
        "series": "POP",
        "printedTotal": 17,
        "total": 17,
        "legalities": {
          "unlimited": "Legal"
        },
        "releaseDate": "2009/03/01",
        "updatedAt": "2020/05/01 16:06:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/pop9/symbol.png",
          "logo": "https://images.pokemontcg.io/pop9/logo.png"
        }
      },
      "number": "16",
      "rarity": "Common",
      "artist": "Midori Harada",
      "flavorText": "It lives along shores in northern countries. A skilled swimmer, it dives for over 10 minutes to hunt.",
      "imageUrl": "https://images.pokemontcg.io/pop9/16_hires.png",
      "market": {
        "trendPrice": 0.65,
        "url": "https://prices.pokemontcg.io/cardmarket/pop9-16"
      }
    },
    {
      "id": "pop8-15",
      "name": "Piplup",
      "hp": "60",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic"
      ],
      "evolvesTo": [
        "Prinplup"
      ],
      "attacks": [
        {
          "name": "Peck",
          "cost": [],
          "convertedEnergyCost": 0,
          "damage": "10",
          "text": ""
        },
        {
          "name": "Water Splash",
          "cost": [
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "20+",
          "text": "Flip a coin. If heads, this attack does 20 damage plus 10 more damage."
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "+10"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "pop8",
        "name": "POP Series 8",
        "series": "POP",
        "printedTotal": 17,
        "total": 17,
        "legalities": {
          "unlimited": "Legal"
        },
        "releaseDate": "2008/09/01",
        "updatedAt": "2018/03/04 10:35:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/pop8/symbol.png",
          "logo": "https://images.pokemontcg.io/pop8/logo.png"
        }
      },
      "number": "15",
      "rarity": "Common",
      "artist": "Atsuko Nishida",
      "flavorText": "Because it is very proud, it hates accepting food from people. Its thick down guards it from cold.",
      "imageUrl": "https://images.pokemontcg.io/pop8/15_hires.png",
      "market": {
        "trendPrice": 0.91,
        "url": "https://prices.pokemontcg.io/cardmarket/pop8-15"
      }
    },
    {
      "id": "sm5-31",
      "name": "Piplup",
      "hp": "60",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic"
      ],
      "evolvesTo": [
        "Prinplup"
      ],
      "attacks": [
        {
          "name": "Splatter",
          "cost": [
            "Water"
          ],
          "convertedEnergyCost": 1,
          "damage": "",
          "text": "This attack does 20 damage to 1 of your opponent's Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)"
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "sm5",
        "name": "Ultra Prism",
        "series": "Sun & Moon",
        "printedTotal": 156,
        "total": 178,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "UPR",
        "releaseDate": "2018/02/02",
        "updatedAt": "2019/02/19 23:25:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/sm5/symbol.png",
          "logo": "https://images.pokemontcg.io/sm5/logo.png"
        }
      },
      "number": "31",
      "rarity": "Common",
      "artist": "Ken Sugimori",
      "flavorText": "Because it is very proud, it hates accepting food from people. Its thick down guards it from cold.",
      "imageUrl": "https://images.pokemontcg.io/sm5/31_hires.png",
      "market": {
        "trendPrice": 0.09,
        "url": "https://prices.pokemontcg.io/cardmarket/sm5-31"
      }
    },
    {
      "id": "bw11-33",
      "name": "Piplup",
      "hp": "60",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic"
      ],
      "evolvesTo": [
        "Prinplup"
      ],
      "attacks": [
        {
          "name": "Water Splash",
          "cost": [
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "10+",
          "text": "Flip a coin. If heads, this attack does 20 more damage."
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "bw11",
        "name": "Legendary Treasures",
        "series": "Black & White",
        "printedTotal": 113,
        "total": 140,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "LTR",
        "releaseDate": "2013/11/06",
        "updatedAt": "2018/03/04 10:35:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/bw11/symbol.png",
          "logo": "https://images.pokemontcg.io/bw11/logo.png"
        }
      },
      "number": "33",
      "rarity": "Common",
      "artist": "Mizue",
      "flavorText": "A poor walker, it often falls down. However, its strong pride makes it puff up its chest without a care.",
      "imageUrl": "https://images.pokemontcg.io/bw11/33_hires.png",
      "market": {
        "trendPrice": 0.63,
        "url": "https://prices.pokemontcg.io/cardmarket/bw11-33"
      }
    },
    {
      "id": "sm5-32",
      "name": "Piplup",
      "hp": "70",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic"
      ],
      "evolvesTo": [
        "Prinplup"
      ],
      "attacks": [
        {
          "name": "Peck",
          "cost": [
            "Colorless"
          ],
          "convertedEnergyCost": 1,
          "damage": "10",
          "text": ""
        },
        {
          "name": "Wave Splash",
          "cost": [
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "20",
          "text": ""
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "sm5",
        "name": "Ultra Prism",
        "series": "Sun & Moon",
        "printedTotal": 156,
        "total": 178,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "UPR",
        "releaseDate": "2018/02/02",
        "updatedAt": "2019/02/19 23:25:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/sm5/symbol.png",
          "logo": "https://images.pokemontcg.io/sm5/logo.png"
        }
      },
      "number": "32",
      "rarity": "Common",
      "artist": "Shibuzoh.",
      "flavorText": "Because it is very proud, it hates accepting food from people. Its thick down guards it from cold.",
      "imageUrl": "https://images.pokemontcg.io/sm5/32_hires.png",
      "market": {
        "trendPrice": 0.09,
        "url": "https://prices.pokemontcg.io/cardmarket/sm5-32"
      }
    },
    {
      "id": "bw5-27",
      "name": "Piplup",
      "hp": "60",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic"
      ],
      "evolvesTo": [
        "Prinplup"
      ],
      "attacks": [
        {
          "name": "Fury Attack",
          "cost": [
            "Water"
          ],
          "convertedEnergyCost": 1,
          "damage": "10×",
          "text": "Flip 3 coins. This attack does 10 damage times the number of heads."
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "bw5",
        "name": "Dark Explorers",
        "series": "Black & White",
        "printedTotal": 108,
        "total": 111,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "DEX",
        "releaseDate": "2012/05/09",
        "updatedAt": "2018/03/04 10:35:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/bw5/symbol.png",
          "logo": "https://images.pokemontcg.io/bw5/logo.png"
        }
      },
      "number": "27",
      "rarity": "Common",
      "artist": "Kouki Saitou",
      "flavorText": "A poor walker, it often falls down. However, its strong pride makes it puff up its chest without a care.",
      "imageUrl": "https://images.pokemontcg.io/bw5/27_hires.png",
      "market": {
        "trendPrice": 0.41,
        "url": "https://prices.pokemontcg.io/cardmarket/bw5-27"
      }
    },
    {
      "id": "sm12-38",
      "name": "Blastoise & Piplup-GX",
      "hp": "270",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic",
        "TAG TEAM",
        "GX"
      ],
      "evolvesTo": [
        "Prinplup"
      ],
      "attacks": [
        {
          "name": "Splash Maker",
          "cost": [
            "Water",
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "150",
          "text": "You may attach up to 3 Water Energy cards from your hand to your Pokémon in any way you like. If you do, heal 50 damage from those Pokémon for each card you attached to them in this way."
        },
        {
          "name": "Bubble Launcher-GX",
          "cost": [
            "Water",
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "100+",
          "text": "Your opponent's Active Pokémon is now Paralyzed. If this Pokémon has at least 3 extra Water Energy attached to it (in addition to this attack's cost), this attack does 150 more damage. (You can't use more than 1 GX attack in a game.)"
        }
      ],
      "weaknesses": [
        {
          "type": "Grass",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless",
        "Colorless",
        "Colorless"
      ],
      "set": {
        "id": "sm12",
        "name": "Cosmic Eclipse",
        "series": "Sun & Moon",
        "printedTotal": 236,
        "total": 272,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "CEC",
        "releaseDate": "2019/11/01",
        "updatedAt": "2021/09/01 05:37:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/sm12/symbol.png",
          "logo": "https://images.pokemontcg.io/sm12/logo.png"
        }
      },
      "number": "38",
      "rarity": "Rare Holo GX",
      "artist": "Mitsuhiro Arita",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/sm12/38_hires.png",
      "market": {
        "trendPrice": 26.15,
        "url": "https://prices.pokemontcg.io/cardmarket/sm12-38"
      }
    },
    {
      "id": "xy8-36",
      "name": "Piplup",
      "hp": "60",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic"
      ],
      "evolvesTo": [
        "Prinplup"
      ],
      "attacks": [
        {
          "name": "Wave Splash",
          "cost": [
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "30",
          "text": ""
        }
      ],
      "weaknesses": [
        {
          "type": "Grass",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "xy8",
        "name": "BREAKthrough",
        "series": "XY",
        "printedTotal": 162,
        "total": 165,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "BKT",
        "releaseDate": "2015/11/04",
        "updatedAt": "2019/04/10 19:59:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/xy8/symbol.png",
          "logo": "https://images.pokemontcg.io/xy8/logo.png"
        }
      },
      "number": "36",
      "rarity": "Common",
      "artist": "Kanako Eo",
      "flavorText": "Because it is very proud, it hates accepting food from people. Its thick down guards it from cold.",
      "imageUrl": "https://images.pokemontcg.io/xy8/36_hires.png",
      "market": {
        "trendPrice": 0.11,
        "url": "https://prices.pokemontcg.io/cardmarket/xy8-36"
      }
    },
    {
      "id": "sm12-54",
      "name": "Piplup",
      "hp": "60",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic"
      ],
      "evolvesTo": [
        "Prinplup"
      ],
      "attacks": [
        {
          "name": "Bubble Hold",
          "cost": [
            "Water",
            "Water",
            "Water"
          ],
          "convertedEnergyCost": 3,
          "damage": "80",
          "text": "If the Defending Pokémon is a Basic Pokémon, it can't attack during your opponent's next turn."
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "sm12",
        "name": "Cosmic Eclipse",
        "series": "Sun & Moon",
        "printedTotal": 236,
        "total": 272,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "CEC",
        "releaseDate": "2019/11/01",
        "updatedAt": "2021/09/01 05:37:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/sm12/symbol.png",
          "logo": "https://images.pokemontcg.io/sm12/logo.png"
        }
      },
      "number": "54",
      "rarity": "Common",
      "artist": "Suwama Chiaki",
      "flavorText": "It doesn't like to be taken care of. It's difficult to bond with since it won't listen to its Trainer.",
      "imageUrl": "https://images.pokemontcg.io/sm12/54_hires.png",
      "market": {
        "trendPrice": 0.06,
        "url": "https://prices.pokemontcg.io/cardmarket/sm12-54"
      }
    },
    {
      "id": "dp5-71",
      "name": "Piplup",
      "hp": "60",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic"
      ],
      "evolvesTo": [
        "Prinplup"
      ],
      "attacks": [
        {
          "name": "Water Splash",
          "cost": [
            "Water"
          ],
          "convertedEnergyCost": 1,
          "damage": "10+",
          "text": "Flip a coin. If heads, this attack does 10 damage plus 10 more damage."
        },
        {
          "name": "Headbutt",
          "cost": [
            "Colorless",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "20",
          "text": ""
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "+10"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "dp5",
        "name": "Majestic Dawn",
        "series": "Diamond & Pearl",
        "printedTotal": 100,
        "total": 100,
        "legalities": {
          "unlimited": "Legal"
        },
        "ptcgoCode": "MD",
        "releaseDate": "2008/05/01",
        "updatedAt": "2018/03/04 10:35:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/dp5/symbol.png",
          "logo": "https://images.pokemontcg.io/dp5/logo.png"
        }
      },
      "number": "71",
      "rarity": "Common",
      "artist": "Kent Kanetsuna",
      "flavorText": "It lives along shores in northern countries. A skilled swimmer, it dives for over 10 minutes to hunt.",
      "imageUrl": "https://images.pokemontcg.io/dp5/71_hires.png",
      "market": {
        "trendPrice": 0.11,
        "url": "https://prices.pokemontcg.io/cardmarket/dp5-71"
      }
    },
    {
      "id": "dp5-72",
      "name": "Piplup",
      "hp": "50",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic"
      ],
      "evolvesTo": [
        "Prinplup"
      ],
      "attacks": [
        {
          "name": "Splatter",
          "cost": [
            "Water"
          ],
          "convertedEnergyCost": 1,
          "damage": "",
          "text": "Choose 1 of your opponent's Pokémon. This attack does 10 damage to that Pokémon. This attack's damage isn't affected by Weakness or Resistance."
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "+10"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "dp5",
        "name": "Majestic Dawn",
        "series": "Diamond & Pearl",
        "printedTotal": 100,
        "total": 100,
        "legalities": {
          "unlimited": "Legal"
        },
        "ptcgoCode": "MD",
        "releaseDate": "2008/05/01",
        "updatedAt": "2018/03/04 10:35:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/dp5/symbol.png",
          "logo": "https://images.pokemontcg.io/dp5/logo.png"
        }
      },
      "number": "72",
      "rarity": "Common",
      "artist": "Naoyo Kimura",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/dp5/72_hires.png",
      "market": {
        "trendPrice": 2.34,
        "url": "https://prices.pokemontcg.io/cardmarket/dp5-72"
      }
    },
    {
      "id": "pl1-85",
      "name": "Piplup",
      "hp": "60",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic"
      ],
      "evolvesTo": [
        "Prinplup"
      ],
      "attacks": [
        {
          "name": "Muddy Water",
          "cost": [
            "Water"
          ],
          "convertedEnergyCost": 1,
          "damage": "10",
          "text": "Does 10 damage to 1 of your opponent's Benched Pokémon. (Don't apply Weakness and Resistance for Benched Pokémon.)"
        },
        {
          "name": "Pound",
          "cost": [
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "20",
          "text": ""
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "+10"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "pl1",
        "name": "Platinum",
        "series": "Platinum",
        "printedTotal": 127,
        "total": 133,
        "legalities": {
          "unlimited": "Legal"
        },
        "ptcgoCode": "PL",
        "releaseDate": "2009/02/11",
        "updatedAt": "2020/08/14 09:35:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/pl1/symbol.png",
          "logo": "https://images.pokemontcg.io/pl1/logo.png"
        }
      },
      "number": "85",
      "rarity": "Common",
      "artist": "Mitsuhiro Arita",
      "flavorText": "A poor walker, it often falls down. However, its strong pride makes it puff up its chest without a care.",
      "imageUrl": "https://images.pokemontcg.io/pl1/85_hires.png",
      "market": {
        "trendPrice": 0.58,
        "url": "https://prices.pokemontcg.io/cardmarket/pl1-85"
      }
    },
    {
      "id": "dp1-93",
      "name": "Piplup",
      "hp": "60",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic"
      ],
      "evolvesTo": [
        "Prinplup"
      ],
      "attacks": [
        {
          "name": "Peck",
          "cost": [],
          "convertedEnergyCost": 0,
          "damage": "10",
          "text": ""
        },
        {
          "name": "Water Splash",
          "cost": [
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "20+",
          "text": "Flip a coin. If heads, this attack does 20 damage plus 10 more damage."
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "+10"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "dp1",
        "name": "Diamond & Pearl",
        "series": "Diamond & Pearl",
        "printedTotal": 130,
        "total": 130,
        "legalities": {
          "unlimited": "Legal"
        },
        "ptcgoCode": "DP",
        "releaseDate": "2007/05/01",
        "updatedAt": "2020/08/14 09:35:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/dp1/symbol.png",
          "logo": "https://images.pokemontcg.io/dp1/logo.png"
        }
      },
      "number": "93",
      "rarity": "Common",
      "artist": "Ken Sugimori",
      "flavorText": "Because it is very proud, it hates accepting food from people. Its thick down guards it from cold.",
      "imageUrl": "https://images.pokemontcg.io/dp1/93_hires.png",
      "market": {
        "trendPrice": 0.25,
        "url": "https://prices.pokemontcg.io/cardmarket/dp1-93"
      }
    },
    {
      "id": "bw11-RC6",
      "name": "Piplup",
      "hp": "60",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic"
      ],
      "evolvesTo": [
        "Prinplup"
      ],
      "attacks": [
        {
          "name": "Charm",
          "cost": [
            "Colorless"
          ],
          "convertedEnergyCost": 1,
          "damage": "",
          "text": "During your opponent's next turn, any damage done by attacks from the Defending Pokémon is reduced by 20 (before applying Weakness and Resistance)."
        },
        {
          "name": "Peck",
          "cost": [
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "20",
          "text": ""
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "bw11",
        "name": "Legendary Treasures",
        "series": "Black & White",
        "printedTotal": 113,
        "total": 140,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "LTR",
        "releaseDate": "2013/11/06",
        "updatedAt": "2018/03/04 10:35:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/bw11/symbol.png",
          "logo": "https://images.pokemontcg.io/bw11/logo.png"
        }
      },
      "number": "RC6",
      "rarity": "Uncommon",
      "artist": "sui",
      "flavorText": "A poor walker, it often falls down. However, its strong pride makes it puff up its chest without a care.",
      "imageUrl": "https://images.pokemontcg.io/bw11/RC6_hires.png",
      "market": {
        "trendPrice": 4.67,
        "url": "https://prices.pokemontcg.io/cardmarket/bw11-RC6"
      }
    },
    {
      "id": "pl3-121",
      "name": "Piplup",
      "hp": "60",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic"
      ],
      "evolvesTo": [
        "Prinplup"
      ],
      "attacks": [
        {
          "name": "Pound",
          "cost": [
            "Colorless"
          ],
          "convertedEnergyCost": 1,
          "damage": "10",
          "text": ""
        },
        {
          "name": "Surf",
          "cost": [
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "20",
          "text": ""
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "+10"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "pl3",
        "name": "Supreme Victors",
        "series": "Platinum",
        "printedTotal": 147,
        "total": 153,
        "legalities": {
          "unlimited": "Legal"
        },
        "ptcgoCode": "SV",
        "releaseDate": "2009/08/19",
        "updatedAt": "2018/03/07 22:40:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/pl3/symbol.png",
          "logo": "https://images.pokemontcg.io/pl3/logo.png"
        }
      },
      "number": "121",
      "rarity": "Common",
      "artist": "Hajime Kusajima",
      "flavorText": "A poor walker, it often falls down. However, its strong pride makes it puff up its chest without a care.",
      "imageUrl": "https://images.pokemontcg.io/pl3/121_hires.png",
      "market": {
        "trendPrice": 0.32,
        "url": "https://prices.pokemontcg.io/cardmarket/pl3-121"
      }
    },
    {
      "id": "sm12-214",
      "name": "Blastoise & Piplup-GX",
      "hp": "270",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic",
        "TAG TEAM",
        "GX"
      ],
      "evolvesTo": [
        "Prinplup"
      ],
      "attacks": [
        {
          "name": "Splash Maker",
          "cost": [
            "Water",
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "150",
          "text": "You may attach up to 3 Water Energy cards from your hand to your Pokémon in any way you like. If you do, heal 50 damage from those Pokémon for each card you attached to them in this way."
        },
        {
          "name": "Bubble Launcher-GX",
          "cost": [
            "Water",
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "100+",
          "text": "Your opponent's Active Pokémon is now Paralyzed. If this Pokémon has at least 3 extra Water Energy attached to it (in addition to this attack's cost), this attack does 150 more damage. (You can't use more than 1 GX attack in a game.)"
        }
      ],
      "weaknesses": [
        {
          "type": "Grass",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless",
        "Colorless",
        "Colorless"
      ],
      "set": {
        "id": "sm12",
        "name": "Cosmic Eclipse",
        "series": "Sun & Moon",
        "printedTotal": 236,
        "total": 272,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "CEC",
        "releaseDate": "2019/11/01",
        "updatedAt": "2021/09/01 05:37:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/sm12/symbol.png",
          "logo": "https://images.pokemontcg.io/sm12/logo.png"
        }
      },
      "number": "214",
      "rarity": "Rare Ultra",
      "artist": "5ban Graphics",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/sm12/214_hires.png",
      "market": {
        "trendPrice": 28.38,
        "url": "https://prices.pokemontcg.io/cardmarket/sm12-214"
      }
    },
    {
      "id": "sm12-215",
      "name": "Blastoise & Piplup-GX",
      "hp": "270",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic",
        "TAG TEAM",
        "GX"
      ],
      "evolvesTo": [
        "Prinplup"
      ],
      "attacks": [
        {
          "name": "Splash Maker",
          "cost": [
            "Water",
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "150",
          "text": "You may attach up to 3 Water Energy cards from your hand to your Pokémon in any way you like. If you do, heal 50 damage from those Pokémon for each card you attached to them in this way."
        },
        {
          "name": "Bubble Launcher-GX",
          "cost": [
            "Water",
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "100+",
          "text": "Your opponent's Active Pokémon is now Paralyzed. If this Pokémon has at least 3 extra Water Energy attached to it (in addition to this attack's cost), this attack does 150 more damage. (You can't use more than 1 GX attack in a game.)"
        }
      ],
      "weaknesses": [
        {
          "type": "Grass",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless",
        "Colorless",
        "Colorless"
      ],
      "set": {
        "id": "sm12",
        "name": "Cosmic Eclipse",
        "series": "Sun & Moon",
        "printedTotal": 236,
        "total": 272,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "CEC",
        "releaseDate": "2019/11/01",
        "updatedAt": "2021/09/01 05:37:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/sm12/symbol.png",
          "logo": "https://images.pokemontcg.io/sm12/logo.png"
        }
      },
      "number": "215",
      "rarity": "Rare Ultra",
      "artist": "Akira Komayama",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/sm12/215_hires.png",
      "market": {
        "trendPrice": 142.56,
        "url": "https://prices.pokemontcg.io/cardmarket/sm12-215"
      }
    },
    {
      "id": "sm12-239",
      "name": "Piplup",
      "hp": "60",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic"
      ],
      "evolvesTo": [
        "Prinplup"
      ],
      "attacks": [
        {
          "name": "Bubble Hold",
          "cost": [
            "Water",
            "Water",
            "Water"
          ],
          "convertedEnergyCost": 3,
          "damage": "80",
          "text": "If the Defending Pokémon is a Basic Pokémon, it can't attack during your opponent's next turn."
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "sm12",
        "name": "Cosmic Eclipse",
        "series": "Sun & Moon",
        "printedTotal": 236,
        "total": 272,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "CEC",
        "releaseDate": "2019/11/01",
        "updatedAt": "2021/09/01 05:37:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/sm12/symbol.png",
          "logo": "https://images.pokemontcg.io/sm12/logo.png"
        }
      },
      "number": "239",
      "rarity": "Rare Secret",
      "artist": "Tomomi Kaneko",
      "flavorText": "It doesn't like to be taken care of. It's difficult to bond with since it won't listen to its Trainer.",
      "imageUrl": "https://images.pokemontcg.io/sm12/239_hires.png",
      "market": {
        "trendPrice": 28.15,
        "url": "https://prices.pokemontcg.io/cardmarket/sm12-239"
      }
    },
    {
      "id": "sm12-253",
      "name": "Blastoise & Piplup-GX",
      "hp": "270",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic",
        "TAG TEAM",
        "GX"
      ],
      "evolvesTo": [
        "Prinplup"
      ],
      "attacks": [
        {
          "name": "Splash Maker",
          "cost": [
            "Water",
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "150",
          "text": "You may attach up to 3 Water Energy cards from your hand to your Pokémon in any way you like. If you do, heal 50 damage from those Pokémon for each card you attached to them in this way."
        },
        {
          "name": "Bubble Launcher-GX",
          "cost": [
            "Water",
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 3,
          "damage": "100+",
          "text": "Your opponent's Active Pokémon is now Paralyzed. If this Pokémon has at least 3 extra Water Energy attached to it (in addition to this attack's cost), this attack does 150 more damage. (You can't use more than 1 GX attack in a game.)"
        }
      ],
      "weaknesses": [
        {
          "type": "Grass",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless",
        "Colorless",
        "Colorless"
      ],
      "set": {
        "id": "sm12",
        "name": "Cosmic Eclipse",
        "series": "Sun & Moon",
        "printedTotal": 236,
        "total": 272,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "CEC",
        "releaseDate": "2019/11/01",
        "updatedAt": "2021/09/01 05:37:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/sm12/symbol.png",
          "logo": "https://images.pokemontcg.io/sm12/logo.png"
        }
      },
      "number": "253",
      "rarity": "Rare Rainbow",
      "artist": "5ban Graphics",
      "flavorText": null,
      "imageUrl": "https://images.pokemontcg.io/sm12/253_hires.png",
      "market": {
        "trendPrice": 93.14,
        "url": "https://prices.pokemontcg.io/cardmarket/sm12-253"
      }
    },
    {
      "id": "mcd21-20",
      "name": "Piplup",
      "hp": "70",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic"
      ],
      "evolvesTo": [
        "Prinplup"
      ],
      "attacks": [
        {
          "name": "Peck",
          "cost": [
            "Colorless"
          ],
          "convertedEnergyCost": 1,
          "damage": "10",
          "text": ""
        },
        {
          "name": "Wave Splash",
          "cost": [
            "Water",
            "Colorless"
          ],
          "convertedEnergyCost": 2,
          "damage": "20",
          "text": ""
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "mcd21",
        "name": "McDonald's Collection 2021",
        "series": "Other",
        "printedTotal": 25,
        "total": 25,
        "legalities": {
          "unlimited": "Legal",
          "expanded": "Legal"
        },
        "releaseDate": "2021/02/09",
        "updatedAt": "2022/10/10 15:12:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/mcd21/symbol.png",
          "logo": "https://images.pokemontcg.io/mcd21/logo.png"
        }
      },
      "number": "20",
      "rarity": null,
      "artist": "Shibuzoh.",
      "flavorText": "Because it is very proud, it hates accepting food from people. Its thick down guards it from cold.",
      "imageUrl": "https://images.pokemontcg.io/mcd21/20_hires.png",
      "market": {
        "trendPrice": 1.43,
        "url": "https://prices.pokemontcg.io/cardmarket/mcd21-20"
      }
    },
    {
      "id": "swsh9-35",
      "name": "Piplup",
      "hp": "60",
      "types": [
        "Water"
      ],
      "subtypes": [
        "Basic"
      ],
      "evolvesTo": [
        "Prinplup"
      ],
      "attacks": [
        {
          "name": "Bubble",
          "cost": [
            "Water"
          ],
          "convertedEnergyCost": 1,
          "damage": "10",
          "text": "Flip a coin. If heads, your opponent's Active Pokémon is now Paralyzed."
        }
      ],
      "weaknesses": [
        {
          "type": "Lightning",
          "value": "×2"
        }
      ],
      "retreatCost": [
        "Colorless"
      ],
      "set": {
        "id": "swsh9",
        "name": "Brilliant Stars",
        "series": "Sword & Shield",
        "printedTotal": 172,
        "total": 186,
        "legalities": {
          "unlimited": "Legal",
          "standard": "Legal",
          "expanded": "Legal"
        },
        "ptcgoCode": "BRS",
        "releaseDate": "2022/02/25",
        "updatedAt": "2022/02/23 09:45:00",
        "images": {
          "symbol": "https://images.pokemontcg.io/swsh9/symbol.png",
          "logo": "https://images.pokemontcg.io/swsh9/logo.png"
        }
      },
      "number": "35",
      "rarity": "Common",
      "artist": "Atsushi Furusawa",
      "flavorText": "Because it is very proud, it hates accepting food from people. Its thick down guards it from cold.",
      "imageUrl": "https://images.pokemontcg.io/swsh9/35_hires.png",
      "market": {
        "trendPrice": 0.04,
        "url": "https://prices.pokemontcg.io/cardmarket/swsh9-35"
      }
    }
  ],
  "sprites": [
    "https://archives.bulbagarden.net/media/upload/3/3b/Spr_4d_393.png",
    "https://archives.bulbagarden.net/media/upload/d/dd/Spr_b_4d_393.png",
    "https://archives.bulbagarden.net/media/upload/a/a1/Spr_4p_393.png",
    "https://archives.bulbagarden.net/media/upload/d/dd/Spr_b_4d_393.png",
    "https://archives.bulbagarden.net/media/upload/a/a1/Spr_4p_393.png",
    "https://archives.bulbagarden.net/media/upload/f/f5/Spr_b_4h_393.png",
    "https://archives.bulbagarden.net/media/upload/2/28/Spr_4d_393_s.png",
    "https://archives.bulbagarden.net/media/upload/7/7e/Spr_b_4d_393_s.png",
    "https://archives.bulbagarden.net/media/upload/7/70/Spr_4p_393_s.png",
    "https://archives.bulbagarden.net/media/upload/7/7e/Spr_b_4p_393_s.png",
    "https://archives.bulbagarden.net/media/upload/7/70/Spr_4p_393_s.png",
    "https://archives.bulbagarden.net/media/upload/7/7e/Spr_b_4p_393_s.png",
    "https://archives.bulbagarden.net/media/upload/a/a7/Spr_5b_393.png",
    "https://archives.bulbagarden.net/media/upload/0/0e/Spr_b_5b_393.png",
    "https://archives.bulbagarden.net/media/upload/a/a7/Spr_5b_393.png",
    "https://archives.bulbagarden.net/media/upload/0/0e/Spr_b_5b_393.png",
    "https://archives.bulbagarden.net/media/upload/d/d5/Spr_5b_393_s.png",
    "https://archives.bulbagarden.net/media/upload/2/27/Spr_b_5b_393_s.png",
    "https://archives.bulbagarden.net/media/upload/d/d5/Spr_5b_393_s.png",
    "https://archives.bulbagarden.net/media/upload/2/27/Spr_b_5b_393_s.png",
    "https://archives.bulbagarden.net/media/upload/6/60/Spr_6x_393.png",
    "https://archives.bulbagarden.net/media/upload/e/ed/Spr_b_6x_393.png",
    "https://archives.bulbagarden.net/media/upload/6/60/Spr_6x_393.png",
    "https://archives.bulbagarden.net/media/upload/e/ed/Spr_b_6x_393.png",
    "https://archives.bulbagarden.net/media/upload/0/0f/Spr_6x_393_s.png",
    "https://archives.bulbagarden.net/media/upload/3/34/Spr_b_6x_393_s.png",
    "https://archives.bulbagarden.net/media/upload/0/0f/Spr_6x_393_s.png",
    "https://archives.bulbagarden.net/media/upload/3/34/Spr_b_6x_393_s.png",
    "https://archives.bulbagarden.net/media/upload/0/07/Spr_7s_393.png",
    "https://archives.bulbagarden.net/media/upload/1/19/Spr_b_7s_393.png",
    "https://archives.bulbagarden.net/media/upload/0/07/Spr_7s_393.png",
    "https://archives.bulbagarden.net/media/upload/1/19/Spr_b_7s_393.png",
    "https://archives.bulbagarden.net/media/upload/2/2f/Spr_7s_393_s.png",
    "https://archives.bulbagarden.net/media/upload/e/e5/Spr_b_7s_393_s.png",
    "https://archives.bulbagarden.net/media/upload/2/2f/Spr_7s_393_s.png",
    "https://archives.bulbagarden.net/media/upload/e/e5/Spr_b_7s_393_s.png",
    "https://archives.bulbagarden.net/media/upload/thumb/4/45/Spr_8a_393.png/200px-Spr_8a_393.png",
    "https://archives.bulbagarden.net/media/upload/thumb/7/7a/Spr_8a_393_s.png/200px-Spr_8a_393_s.png",
    "https://archives.bulbagarden.net/media/upload/thumb/2/2d/HOME0393.png/200px-HOME0393.png",
    "https://archives.bulbagarden.net/media/upload/thumb/1/15/HOME0393_s.png/200px-HOME0393_s.png"
  ]
}







export { pikachuJson, convertSpritesToList, greninjaJson, piplupJson };
