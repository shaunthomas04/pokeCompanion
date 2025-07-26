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


 
# function to get the links for the sprites
def get_sprite_links(pokemonName):
    sprites = []
    
    # sprite urls
    sprite_url = f"https://pokemondb.net/sprites/{pokemonName}"
    response = requests.get(sprite_url)
    soup = BeautifulSoup(response.content, "html.parser")  
    
    images = soup.find_all("img")
    for image in images:
        if image["src"] and image["alt"]:
            if "sprites" in image["src"]:
                sprites.append({"url": image["src"], "description": image["alt"].replace(" sprite ", " ")})
    
    
    
    
    # additional art urls
    additional_art_url = f"https://pokemondb.net/artwork/{pokemonName}"
    response = requests.get(additional_art_url)
    soup = BeautifulSoup(response.content, "html.parser")    
    
    images = soup.find_all("img")
    for image in images:
        if image["src"] and image["alt"]:
            if "artwork" in image["src"]:
                sprites.append({"url": image["src"], "description": image["alt"]})
    



    return sprites





# Function to get the original html of the pokemondb site
def get_pokemon_soup(pokemonUrl):
    # Fetch the HTML content of the Pokémon page
    response = requests.get(pokemonUrl)
    if response.status_code != 200:
        return None

    return BeautifulSoup(response.content, 'html.parser')



# function to save data as a json locally
def save_data_locally(pokemonObject, pokemonName):
     # Save to local JSON file
    output_dir = f"scrapers/data"
    os.makedirs(output_dir, exist_ok=True)
    output_path = f"{output_dir}/{pokemonName}.json"
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(pokemonObject, f, ensure_ascii=False, indent=2)


pokemon = "charizard"
sprites = get_sprite_links(pokemon)

# soup = get_pokemon_soup(f"https://pokemondb.net/pokedex/{pokemon}")
# entries = get_sprite_links(soup)
save_data_locally(sprites, "sprites_testing")
# print(json.dumps(sprites, indent=4))

issues = ["wurmple", "burmy"]