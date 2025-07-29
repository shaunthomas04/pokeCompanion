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
import re
from bs4 import BeautifulSoup

# function to grab all pokemon names
def get_all_pokemon_names():
    pokemon = []

    parent_url = "https://pokemondb.net/pokedex/national"
    response = requests.get(parent_url)
    soup = BeautifulSoup(response.content, "html.parser")

    outer_info_cards = soup.find_all('div', class_="infocard")
    for info_card in outer_info_cards:
        span_container = info_card.find('span', class_=['infocard-lg-data', 'text-muted'])
        if span_container:
            a_tag = span_container.find('a')
            if a_tag:
                pokemon.append(a_tag.get_text().strip())

    
    
    output_path = "pokemon.json"
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(pokemon, f, ensure_ascii=False, indent=2)


    return pokemon

get_all_pokemon_names()