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


def get_sprite_links(pokemon):
    url = f"https://bulbapedia.bulbagarden.net/wiki/{pokemon}_(Pok%C3%A9mon)#Sprites"
    response = requests.get(url)
    soup = BeautifulSoup(response.text, "html.parser")
    
    sprites_h3_tag = soup.find('h3', string="Sprites")
    sprites_table = sprites_h3_tag.find_next('table')
    image_tags = sprites_table.find_all('img')
    image_srcs = [img['src'] for img in image_tags if img.get('src')]

    return image_srcs


print(get_sprite_links("Charizard"))


