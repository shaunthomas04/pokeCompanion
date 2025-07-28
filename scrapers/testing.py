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


pokemon = "pikachu"
pokemonurl = f"https://pokemondb.net/pokedex/{pokemon}"
# get_pokemon_variations_soup(get_pokemon_soup(pokemonurl))

issues = ["wurmple", "burmy"]




from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from bs4 import BeautifulSoup
import time

def click_all_variation_links_and_get_html(pokemonurl):
    html_snapshots = []

    # Setup the Selenium driver
    options = Options()
    options.add_argument("--headless")  # run without GUI
    options.add_argument("--disable-gpu")
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")
    options.add_argument("--log-level=3")  # suppress logs

    # Create Chrome driver with service and options
    driver = webdriver.Chrome(
        service=Service(ChromeDriverManager().install()),
        options=options
    )

    try:
        driver.get(pokemonurl)

        # Wait for the parent container to load
        WebDriverWait(driver, 10).until(
            EC.presence_of_element_located((By.CSS_SELECTOR, "div.tabset-basics.sv-tabs-wrapper"))
        )

        # Get all the <a> elements inside the tab list
        variations_container = driver.find_element(By.CLASS_NAME, "sv-tabs-tab-list")
        a_tags = variations_container.find_elements(By.TAG_NAME, "a")

        for i in range(len(a_tags)):
            # Re-find the tab list and <a> tags each time to avoid stale references
            variations_container = WebDriverWait(driver, 10).until(
                EC.presence_of_element_located((By.CLASS_NAME, "sv-tabs-tab-list"))
            )
            a_tags = variations_container.find_elements(By.TAG_NAME, "a")

            print(f"Clicking: {a_tags[i].text}")
            a_tags[i].click()

            # Wait for any potential content change
            time.sleep(1)

            # Get and store the current HTML snapshot
            html_snapshots.append(BeautifulSoup(driver.page_source, 'html.parser'))

    except Exception as e:
        print(f"Not multiple variations")
        return None


    finally:
        # Always quit the driver to avoid leaving browser processes open
        driver.quit()

    return html_snapshots


html_pages = click_all_variation_links_and_get_html(pokemonurl)
# print(html_pages)

for html in html_pages:
    img_tag = html.find("img", alt=re.compile("PaRtnEr PiKAchu", re.IGNORECASE))
    if img_tag:
        print(img_tag['src'])
