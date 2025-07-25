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


 
# helper function to get all the moves from a page source
def get_html_moves(movesSoup):
    movesDict = {}

    titles_to_look_for = ["Moves learnt by level up", "Moves learnt by HM", "Moves learnt by TM", "Egg moves", "Transfer-only moves", "Pre-evolution moves", "Special moves", "Move Tutor moves", "Moves learnt on evolution"]

    for title in titles_to_look_for:
        
        title_h3 = movesSoup.find('h3', string=title)
        moves = []
        if title_h3:
            moves_tbody = title_h3.find_next('tbody')
            if moves_tbody:

                for tr in moves_tbody.find_all('tr'):          
                    if tr:
                        this_tr_move_dict = {}

                        if title in ["Egg moves", "Transfer-only moves", "Pre-evolution moves", "Special moves", "Move Tutor moves", "Moves learnt on evolution"]:
                            this_tr_move_dict["move"] = tr.find_all('td')[0].get_text()
                            this_tr_move_dict["type"] = tr.find_all('td')[1].get_text()
                            this_tr_move_dict["category"] = tr.find_all('td')[2]['data-sort-value']
                            this_tr_move_dict["power"] = tr.find_all('td')[3].get_text()
                            this_tr_move_dict["accuracy"] = tr.find_all('td')[4].get_text()
                            moves.append(this_tr_move_dict)
                        
                        else:
                            this_tr_move_dict["level"] = tr.find_all('td')[0].get_text()
                            this_tr_move_dict["move"] = tr.find_all('td')[1].get_text()
                            this_tr_move_dict["type"] = tr.find_all('td')[2].get_text()
                            this_tr_move_dict["category"] = tr.find_all('td')[3]['data-sort-value']
                            this_tr_move_dict["power"] = tr.find_all('td')[4].get_text()
                            this_tr_move_dict["accuracy"] = tr.find_all('td')[5].get_text()
                            moves.append(this_tr_move_dict)

                # print(moves)
                movesDict[title.lower().strip().replace(" ", "_").replace("-", "_")] = moves



    return movesDict

# gets all the moves for a pokemon
def get_all_moves(pokemonSoup):
    movesLearnt = {
        "moves_learnt_by_level_up":[],
        "egg_moves": [],
        "moves_learnt_by_tm": [],
        "moves_learnt_by_hm": [],
        "move_tutor_moves": [],
        "eventMoves": [],
        "formMoves": [],
        "specialMoves": [],
        "pre-evolution_moves": []
    }
        

    movesLearnt = {
        'moves_learnt_by_level_up': [],
        'moves_learnt_by_hm': [],
        'moves_learnt_by_tm': [],
        'egg_moves': [],
        'transfer_only_moves': [],
        'pre_evolution_moves': [],
        'special_moves': [],
        'move_tutor_moves': [],
        'moves_learnt_on_evolution': [],
        'event_moves': [],
        'form_moves': []
    }

    movesLearnt = {
        'moves_learnt_by_level_up': [],
        'moves_learnt_by_hm': [],
        'moves_learnt_by_tm': [],
        'egg_moves': [],
        'transfer_only_moves': [],
        'pre_evolution_moves': [],
        'special_moves': [],
        'move_tutor_moves': [],
        'moves_learnt_on_evolution': [],
        'event_moves': [],
        'form_moves': []
    }



    h2_moves_learned_tag = pokemonSoup.find("h2", string=lambda text: text and "Moves learned by" in text)
    urls_container = h2_moves_learned_tag.find_next("ul")

    hrefs = []
    for a_tag in urls_container.find_all("a", href=True):
        hrefs.append(f"https://pokemondb.net/{a_tag['href']}")
    
    for link in hrefs:
        this_moves_page = requests.get(link)
        print(f"Starting {link}")

        this_moves_page_soup = BeautifulSoup(this_moves_page.text, 'html.parser')
        games_container = this_moves_page_soup.find('div', class_="sv-tabs-tab-list")
        for a_tag in games_container.find_all('a'):
            # print(a_tag.get_text())
            generation_specific_game_html = get_game_html_for_href(link, a_tag.get_text())
            generation_specific_game_moves = get_html_moves(generation_specific_game_html)

            for key, move_list in generation_specific_game_moves.items():
                if key not in movesLearnt:
                    movesLearnt[key] = []

                existing = movesLearnt[key]
                seen = { (m["move"], m.get("level")) for m in existing }

                for move in move_list:
                    key_tuple = (move["move"], move.get("level"))
                    if key_tuple not in seen:
                        existing.append(move)
                        seen.add(key_tuple)


        print(f"Ending {link}")

    return movesLearnt



# helper function that gets selenium scraper for each individual game moves
def get_game_html_for_href(url, text):
    print(f"starting {text}")
    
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
    driver.get(url)

    try:
        wait = WebDriverWait(driver, 7)

        # Find <a> tag with exact visible text
        link = wait.until(EC.element_to_be_clickable((By.LINK_TEXT, text)))
        link.click()

        print(f"Clicked <a> with text: {text}")
        time.sleep(3)
        print("finished sleep")
        soup = BeautifulSoup(driver.page_source, 'html.parser')  # parse with BeautifulSoup

        print(f"Finished {text}")
        return soup

    except Exception as e:
        print(f"Failed to get info for {text} ability")
        print(f"Error: {e}")

    finally:
        driver.quit()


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


pokemon = "greninja"

soup = get_pokemon_soup(f"https://pokemondb.net/pokedex/{pokemon}")
entries = get_all_moves(soup)
save_data_locally(entries, "moves_testing")
print(json.dumps(entries, indent=4))

issues = ["wurmple", "burmy"]