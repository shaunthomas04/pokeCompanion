from pokemon import get_pokemon_soup, get_pokemon_object, save_data_locally
import json
from pymongo import MongoClient
import time

# set up mongo
client = MongoClient("mongodb://localhost:27017/")
db = client['poke_companion']
collection = db["pokemon"]

# Load Pokemon lists
with open("scrapers/pokemon.json", "r") as f:
    all_pokemon = json.load(f)

with open("scrapers/failed.json", "r") as f:
    all_failed = json.load(f)

remaining_pokemon = all_pokemon.copy()

for this_pokemon in remaining_pokemon[:1]:
    try:
        pokemon_url = f"https://pokemondb.net/pokedex/{this_pokemon}"
        pokemon_soup = get_pokemon_soup(pokemon_url)
        pokemon_objects = get_pokemon_object(pokemon_soup, this_pokemon)

        # save list obejcts into mongo
        result = collection.insert_many(pokemon_objects)
        print(f"Inserted document IDs: {result.inserted_ids}")

        # Save updated failed list
        all_failed = [entry for entry in all_failed if entry["name"] != this_pokemon]
        with open("scrapers/failed.json", "w", encoding="utf-8") as f:
            json.dump(all_failed, f, ensure_ascii=False, indent=2)

        # Remove from remaining list and save progress
        all_pokemon.remove(this_pokemon)
        with open("scrapers/pokemon.json", "w", encoding="utf-8") as f:
            json.dump(all_pokemon, f, ensure_ascii=False, indent=2)

        # rest between requests
        time.sleep(30)

    except Exception as e:
        print(f"Failed on {this_pokemon}: {e}")
        if not any(entry["name"] == this_pokemon for entry in all_failed):
            all_failed.append({"name": this_pokemon, "error": str(e)})

        # Save failed list
        with open("scrapers/failed.json", "w", encoding="utf-8") as f:
            json.dump(all_failed, f, ensure_ascii=False, indent=2)
