import requests
from bs4 import BeautifulSoup
import json

def get_pokemon_urls():
    baseUrl = "https://pokemondb.net/pokedex/national"
    response = requests.get(baseUrl)

    if response.status_code != 200:
        raise Exception(f"Failed to fetch data from {baseUrl}")
    
    soup = BeautifulSoup(response.content, 'html.parser')
    pokemonLinksATags = soup.find_all("a", class_="ent-name")

    pokemonUrls = []
    for tag in pokemonLinksATags:
        if (tag.get("href")):
            pokemonUrls.append(f"https://pokemondb.net{tag.get('href')}")

    return pokemonUrls


def get_pokemon_data(pokemonUrl):
    # Fetch the HTML content of the Pokémon page
    response = requests.get(pokemonUrl)
    if response.status_code != 200:
        return None

    soup = BeautifulSoup(response.content, 'html.parser')

    # Initialize a dictionary to store Pokémon data
    pokemonDict = {}

    # Extract the Pokémon name and inital description and details
    pokemonName = soup.find("h1").text.strip()
    pokemonIntroduction = soup.find("p").text.strip()

    pokemonDict["name"] = pokemonName
    pokemonDict["introduction"] = pokemonIntroduction

    # Extract the pokedex entries
    pokedex_entries = {}
    pokedexEntriesHeader = soup.find("h2", string=lambda text: text and "Pokédex entries" in text)
    if pokedexEntriesHeader:
        table = pokedexEntriesHeader.find_next("table")
        if table:
            entriesRows = table.find_all("tr")
            for row in entriesRows:
                games_spans = []
                for games in row.find_all("th"):
                    spans = games.find_all("span", class_="igame")
                    games_spans.extend(spans)

                game_names = [
                    span.text.strip().lower().replace(" ", "_") 
                    for span in games_spans
                ]

                games_var_name = "_".join(game_names) if game_names else None

                if games_var_name:
                    pokedex_entries[games_var_name] = entry = row.find("td").text.strip()
   
    pokemonDict["pokedex_entries"] = pokedex_entries


    return pokemonDict

print(json.dumps(get_pokemon_data("https://pokemondb.net/pokedex/charizard"), ensure_ascii=False, indent=4))