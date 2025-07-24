import requests
from bs4 import BeautifulSoup, NavigableString
import json
import os
import time
import math
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from webdriver_manager.chrome import ChromeDriverManager
from selenium.webdriver.chrome.options import Options


        
# function to get the entries from all the games of the pokemon
def get_evolution_data(pokemonSoup):
    # Find the section heading for "Evolution chart"
    start_h2 = next(
        (h2 for h2 in pokemonSoup.find_all("h2") if h2.get_text(strip=True) == "Evolution chart"),
        None
    )
    if not start_h2:
        return {}

    # Find the next section to determine end of current content
    end_h2 = start_h2.find_next("h2")

    # Extract HTML between the two <h2> tags
    collected_html = []
    for sibling in start_h2.find_next_siblings():
        if sibling == end_h2:
            break
        collected_html.append(str(sibling))

    sub_soup = BeautifulSoup(''.join(collected_html), 'html.parser')

    # find the evolution descriptions
    evolution_texts = sub_soup.find_all('span', class_="infocard infocard-arrow")
    evolution_reqs = []
    for t in evolution_texts:
        evolution_reqs.append(t.get_text().replace('(', '').replace(')','').strip().title())

    # get pokemon invloved in evolution chain
    pokemon_in_tree = []
    pokemon_infocard_div = sub_soup.find_all('div', class_="infocard")
    for infocard in pokemon_infocard_div:
        pokemon_dict = {}

        img_url = infocard.find('img')['src']
        pokemon_dict["name"] = img_url.split('/')[-1].replace('.jpg', '').replace('-', ' ').title()
        pokemon_dict["number"] = infocard.find_all('small')[0].text
        pokemon_dict["url"] = img_url
        pokemon_dict["method"] = "- (Base form)"
        

        if "·" in infocard.find_all('small')[-1].text:
            pokemon_dict["type"] = [t.strip() for t in infocard.find_all('small')[-1].text.split('·')]
        else:
            pokemon_dict["type"] = infocard.find_all('small')[-1].text

        # Gather base form names
        base_names = [p["name"] for p in pokemon_in_tree if p["method"] == "– (Base form)"]

        # Check if current Pokémon name contains any base form name
        contains_base = any(base_name in pokemon_dict["name"] for base_name in base_names)

        # Decide method and add Pokémon
        if len(pokemon_in_tree) < 1:
            # First Pokémon — base form
            pokemon_dict["method"] = "– (Base form)"
            pokemon_in_tree.append(pokemon_dict)
        else:
            if contains_base:
                # Duplicate base form: assign base method but DON'T pop evolution req
                pokemon_dict["method"] = "– (Base form)"
                pokemon_in_tree.append(pokemon_dict)
            else:
                # Normal evolved form, assign next evolution requirement if available
                if len(evolution_reqs) > 0:
                    pokemon_dict["method"] = evolution_reqs.pop(0)
                else:
                    pokemon_dict["method"] = "---"
                pokemon_in_tree.append(pokemon_dict)



    return pokemon_in_tree

# Function to get the original html of the pokemondb site
def get_pokemon_soup(pokemonUrl):
    # Fetch the HTML content of the Pokémon page
    response = requests.get(pokemonUrl)
    if response.status_code != 200:
        return None

    return BeautifulSoup(response.content, 'html.parser')

pokemon = "applin"

soup = get_pokemon_soup(f"https://pokemondb.net/pokedex/{pokemon}")
entries = get_evolution_data(soup)
print(json.dumps(entries, indent=4))

issues = ["wurmple", "burmy"]