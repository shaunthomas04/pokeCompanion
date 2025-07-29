from pokemon import get_pokemon_soup
from pokemon import get_pokemon_object
from pokemon import save_data_locally
import json

with open("scrapers/pokemon.json", "r") as f:
    data = json.load(f)


# pokemonName = "charizard"
# pokemonUrl = f"https://pokemondb.net/pokedex/{pokemonName}"
# pokemonSoup = get_pokemon_soup(pokemonUrl)
# pokemonObject = get_pokemon_object(pokemonSoup, pokemonName)
