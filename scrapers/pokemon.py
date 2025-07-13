import requests
from bs4 import BeautifulSoup, NavigableString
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

# Function to get the original html of the pokemondb site
def get_pokemon_soup(pokemonUrl):
    # Fetch the HTML content of the Pokémon page
    response = requests.get(pokemonUrl)
    if response.status_code != 200:
        return None

    return BeautifulSoup(response.content, 'html.parser')

def get_pokemon_data(pokemonSoup):
    # Initialize a dictionary to store Pokémon data
    pokemonDataDict = {}

    # get national no
    national_no_th_tag = pokemonSoup.find('th', string="National №")
    if national_no_th_tag:
        national_no_td_tag = national_no_th_tag.find_next_sibling('td')
        if national_no_td_tag:
            pokemonDataDict["nationalNumber"] = national_no_td_tag.get_text(strip=True)
        else:
            pokemonDataDict["nationalNumber"] = None

    # get types
    type_th_tag = pokemonSoup.find('th', string="Type")
    if type_th_tag:
        type_td_tag = type_th_tag.find_next_sibling('td')
        types = []
        if type_td_tag:
           for a_tag in type_td_tag.find_all('a'):
               types.append(a_tag.get_text(strip=True))

        pokemonDataDict["type"] = types

    # get species
    species_th_tag = pokemonSoup.find('th', string="Species")
    if species_th_tag:
        species_td_tag = species_th_tag.find_next_sibling('td')
        if species_td_tag:
            pokemonDataDict["species"] = species_td_tag.get_text(strip=True)
        else:
            pokemonDataDict["species"] = None

    # get img url 
    picture_tag = pokemonSoup.find_all('picture')[1]
    pokemon_img_tag = picture_tag.find('img')
    if pokemon_img_tag and pokemon_img_tag.has_attr('src'):
        pokemonDataDict["url"] = pokemon_img_tag['src']
    else:
        pokemonDataDict["url"] = None

    # get height
    height_th_tag = pokemonSoup.find('th', string="Height")
    if height_th_tag:
        height_td_tag = height_th_tag.find_next_sibling('td')
        if height_td_tag:
            height_raw = height_td_tag.get_text(strip=True)
            height_clean = height_raw.replace('\xa0', ' ')
            import re
            height_clean = re.sub(r'\s*m\s*', ' m ', height_clean)
            pokemonDataDict["height"] = height_clean
        else:
            pokemonDataDict["height"] = None

    # get weight
    weight_th_tag = pokemonSoup.find('th', string="Height")
    if weight_th_tag:
        weight_td_tag = weight_th_tag.find_next_sibling('td')
        if weight_td_tag:
            weight_raw = weight_td_tag.get_text(strip=True)
            weight_clean = weight_raw.replace('\xa0', ' ')
            import re
            height_clean = re.sub(r'\s*m\s*', ' m ', weight_clean)
            pokemonDataDict["weight"] = weight_clean
        else:
            pokemonDataDict["weight"] = None

   # Get abilities
    abilities_th_tag = pokemonSoup.find('th', string="Abilities")
    if abilities_th_tag:
        abilities_td_tag = abilities_th_tag.find_next_sibling('td')
        abilities = []
        if abilities_td_tag:
            # Regular (non-hidden) abilities are in <span>
            for span in abilities_td_tag.find_all('span'):
                a_tag = span.find('a')
                if a_tag:
                    ability_name = a_tag.get_text(strip=True)
                    abilities.append({ "name": ability_name, "hidden": False })

            # Hidden abilities are in <small>
            for small in abilities_td_tag.find_all('small'):
                a_tag = small.find('a')
                if a_tag:
                    ability_name = a_tag.get_text(strip=True)
                    abilities.append({ "name": ability_name, "hidden": True })

        pokemonDataDict["abilities"] = abilities

   # Get local numbers
    local_no_th_tag = pokemonSoup.find('th', string="Local №")
    if local_no_th_tag:
        local_no_td_tag = local_no_th_tag.find_next_sibling('td')
        localNumbers = {}
        if local_no_td_tag:
            current_number = None
            for elem in local_no_td_tag.children:
                if isinstance(elem, NavigableString):
                    text = elem.strip()
                    if text:
                        current_number = text.zfill(4)  # Ensure it's always 4 digits
                elif elem.name == "small":
                    version_text = elem.get_text(strip=True).strip("()")
                    if current_number:
                        localNumbers[version_text] = current_number
                        current_number = None  # Reset for next pair

        pokemonDataDict["localNumbers"] = localNumbers










    return pokemonDataDict

# print(json.dumps(get_pokemon_data("https://pokemondb.net/pokedex/charizard"), ensure_ascii=False, indent=4))
pokemonUrl = "https://pokemondb.net/pokedex/charizard"
pokemonSoup = get_pokemon_soup(pokemonUrl)
print(json.dumps(get_pokemon_data(pokemonSoup), indent=4))