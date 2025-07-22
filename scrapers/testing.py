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
def get_entries_data(pokemonSoup):
    # Find the section heading for "Pokédex entries"
    start_h2 = next(
        (h2 for h2 in pokemonSoup.find_all("h2") if h2.get_text(strip=True) == "Pokédex entries"),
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

    entries = {}
    base_name = pokemonSoup.find("h1").get_text(strip=True).lower()
    h3_tags = sub_soup.find_all("h3")

    if len(h3_tags) > 0:
        # Variant structure exists
        for h3 in h3_tags:
            variant_name = h3.get_text(strip=True)
            div = h3.find_next_sibling("div", class_="resp-scroll")

            if not div:
                continue

            for tr in div.find_all("tr"):
                th = tr.find("th")
                td = tr.find("td")
                if not th or not td:
                    continue

                description = td.get_text(strip=True)
                game_names = [span.get_text(strip=True).lower().replace(" ", "-") for span in th.find_all("span")]

                for game in game_names:
                    # Format variant
                    if variant_name.lower() != base_name:
                        entry_text = f"{description} ({variant_name})"
                    else:
                        entry_text = description

                    # Handle duplicates
                    if game not in entries:
                        entries[game] = entry_text
                    else:
                        if isinstance(entries[game], list):
                            entries[game].append(entry_text)
                        else:
                            if entries[game] != entry_text:
                                entries[game] = [entries[game], entry_text]
    else:
        # Fallback: no variants, single block
        div = start_h2.find_next_sibling("div", class_="resp-scroll")
        if div:
            for tr in div.find_all("tr"):
                th = tr.find("th")
                td = tr.find("td")
                if not th or not td:
                    continue

                description = td.get_text(strip=True)
                game_names = [span.get_text(strip=True).lower().replace(" ", "-") for span in th.find_all("span")]

                for game in game_names:
                    entry_text = description

                    if game not in entries:
                        entries[game] = entry_text
                    else:
                        if isinstance(entries[game], list):
                            entries[game].append(entry_text)
                        else:
                            if entries[game] != entry_text:
                                entries[game] = [entries[game], entry_text]

    return entries

# Function to get the original html of the pokemondb site
def get_pokemon_soup(pokemonUrl):
    # Fetch the HTML content of the Pokémon page
    response = requests.get(pokemonUrl)
    if response.status_code != 200:
        return None

    return BeautifulSoup(response.content, 'html.parser')

# pokemon = "greninja"
pokemon = "pikachu"
soup = get_pokemon_soup(f"https://pokemondb.net/pokedex/{pokemon}")
entries = get_entries_data(soup)
print(json.dumps(entries, indent=4))