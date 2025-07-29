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
import time
import requests
from bs4 import BeautifulSoup, NavigableString
import json
import copy
import re

from dotenv import load_dotenv
load_dotenv()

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

# Funciton to get the pokemon description
def get_pokemon_description(pokemonName):
    # Fetch the HTML content of the Pokémon page from bulbapedia
    bulbapedia_url = f"https://bulbapedia.bulbagarden.net/wiki/{pokemonName}_(Pok%C3%A9mon)"
    response = requests.get(bulbapedia_url)
    if response.status_code != 200:
        return None
    
    description = ""

    soup = BeautifulSoup(response.content, 'html.parser')
    first_p_tag = soup.find_all('p')
    description += first_p_tag[0].get_text()

    biology_h2 = soup.find("h2", string=lambda t: t and "Biology" in t)
    if biology_h2:
        next_sibling = biology_h2.find_next_sibling()
        while next_sibling and next_sibling.name != "p":
            next_sibling = next_sibling.find_next_sibling()
        if next_sibling and next_sibling.name == "p":
            biology_paragraph = next_sibling.get_text()
            description = f"{description}{biology_paragraph}"

    return description

# Function to get the pokemonData key in the main object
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


    # get training and breeding data
    pokemonDataDict["training"] = get_training_data(pokemonSoup)
    pokemonDataDict["breeding"] = get_breeding_data(pokemonSoup)





    return pokemonDataDict

# function to get the training data info
def get_training_data(pokemonSoup):
     # Initialize a dictionary to store Pokémon training data
    training = {}

    # get ev yield
    ev_yield_th_tag = pokemonSoup.find('th', string="EV yield")
    if ev_yield_th_tag:
        ev_yield_td_tag = ev_yield_th_tag.find_next_sibling('td')
        if ev_yield_td_tag:
            training["evYield"] = ev_yield_td_tag.get_text(strip=True)
        else:
            training["evYield"] = None

    # get catch rate
    catch_rate_th_tag = pokemonSoup.find('th', string="Catch rate")
    if catch_rate_th_tag:
        catch_rate_td_tag = catch_rate_th_tag.find_next_sibling('td')
        if catch_rate_td_tag:
            training["catchRate"] = catch_rate_td_tag.get_text(strip=True)
        else:
            training["catchRate"] = None

    # get friendship
    for th in pokemonSoup.find_all('th'):
        if "Friendship" in th.get_text():
            friendship_td_tag = th.find_next_sibling('td')
            if friendship_td_tag:
                # Get only the number before any <small> tag or parentheses
                number = friendship_td_tag.find(text=True, recursive=False)
                training["baseFriendship"] = number.strip() if number else None
            else:
                training["baseFriendship"] = None
            break

    # get catch rate
    base_exp_th_tag = pokemonSoup.find('th', string="Base Exp.")
    if base_exp_th_tag:
        base_exp_td_tag = base_exp_th_tag.find_next_sibling('td')
        if base_exp_td_tag:
            training["baseExp"] = base_exp_td_tag.get_text(strip=True)
        else:
            training["baseExp"] = None

    # get Growth Rate	
    growth_rate_th_tag = pokemonSoup.find('th', string="Growth Rate")
    if growth_rate_th_tag:
        growth_rate_td_tag = growth_rate_th_tag.find_next_sibling('td')
        if growth_rate_td_tag:
            training["growthRate"] = growth_rate_td_tag.get_text(strip=True)
        else:
            training["growthRate"] = None

    return training

# function to get the breeding data info
def get_breeding_data(pokemonSoup):
    breeding = {}

    # Find the breeding section table
    breeding_table = pokemonSoup.find("h2", string="Breeding")
    if not breeding_table:
        return breeding

    breeding_section = breeding_table.find_next("table", class_="vitals-table")
    if not breeding_section:
        return breeding

    for row in breeding_section.find_all("tr"):
        th = row.find("th")
        td = row.find("td")

        if not th or not td:
            continue

        th_text = th.get_text(strip=True)

        # Egg Groups
        if "Egg Groups" in th_text:
            egg_groups = [a.get_text(strip=True) for a in td.find_all("a")]
            breeding["eggGroups"] = egg_groups

        # Gender Ratio
        elif "Gender" in th_text:
            male_span = td.find("span", class_="text-blue")
            female_span = td.find("span", class_="text-pink")
            male = male_span.get_text(strip=True).replace(" male", "") if male_span else None
            female = female_span.get_text(strip=True).replace(" female", "") if female_span else None
            breeding["genderRatio"] = {
                "male": male,
                "female": female
            }

        # Egg Cycles and Steps
        elif "Egg cycles" in th_text or "Egg Cycles" in th_text:
            cycles_text = td.find(text=True, recursive=False)
            small_tag = td.find("small")
            steps_text = small_tag.get_text(strip=True) if small_tag else None

            if steps_text and steps_text.startswith("(") and steps_text.endswith(")"):
                steps_text = steps_text[1:-1]  # Remove the parentheses

            breeding["eggCycles"] = int(cycles_text.strip()) if cycles_text else None
            breeding["steps"] = steps_text

    return breeding

# function to get base stats
def get_base_stats(pokemonSoup):
    baseStats = {}

    # Find the Base stats <h2> section
    base_stats_h2_tag = pokemonSoup.find('h2', string="Base stats")
    base_stats_div = base_stats_h2_tag.find_next("div", class_="resp-scroll") if base_stats_h2_tag else None
    stats_table = base_stats_div.find("table") if base_stats_div else None

    if not stats_table:
        return baseStats

    # Mapping for consistent keys
    stat_name_map = {
        "HP": "hp",
        "Attack": "attack",
        "Defense": "defense",
        "Sp. Atk": "spAtk",
        "Sp. Def": "spDef",
        "Speed": "speed",
        "Total": "total"
    }

    # Parse <tbody> rows
    for row in stats_table.select("tbody tr"):
        th = row.find("th")
        if not th:
            continue

        stat_name = th.get_text(strip=True)
        key = stat_name_map.get(stat_name)
        if not key:
            continue

        tds = row.find_all("td", class_="cell-num")
        if len(tds) >= 3:
            base = int(tds[0].get_text(strip=True))
            min_val = int(tds[1].get_text(strip=True))
            max_val = int(tds[2].get_text(strip=True))
            baseStats[key] = {
                "base": base,
                "min": min_val,
                "max": max_val
            }

    # Get total from <tfoot>
    tfoot_row = stats_table.find("tfoot").find("tr") if stats_table.find("tfoot") else None
    if tfoot_row:
        total_td = tfoot_row.find("td", class_="cell-total")
        if total_td:
            baseStats["total"] = int(total_td.get_text(strip=True))

    return baseStats

# function to get defense
def get_defense_data(pokemonSoup, url):
    # container for the defense data
    abilities = {}

    type_defense_h2_tag = pokemonSoup.find('h2', string="Type defenses")
    abilities_defense_container = type_defense_h2_tag.find_next("div", class_="tabset-typedefcol sv-tabs-wrapper")

    # use selenium for multiple defenses
    if abilities_defense_container:
        
        for a_tag in abilities_defense_container.find_all('a', class_=lambda c: c and 'sv-tabs-tab' in c and 'text-small' in c):
            # abilities_defense_modifiers.append(a_tag.get_text().strip())
            
            ability_text = a_tag.get_text().strip()
            updated_html = get_multiple_ability_defenses(url, ability_text)
            abilities[ability_text.lower().strip().replace(" ", "_")] = updated_html
   
    # use regular beautiful soup for singular defense
    else:
        tr_tags_list = type_defense_h2_tag.find_all_next("tr", limit=4)
        if tr_tags_list:
            
            default = {"type_effectiveness": {}}
            
            nor_to_gro = tr_tags_list[1]
            fly_to_fai = tr_tags_list[3]

            for td_tag in nor_to_gro.find_all('td'):
                specific_type = td_tag.get('title').split()[0]
                type_effectiveness = td_tag.get_text()

                if type_effectiveness == "":
                    type_effectiveness = 1
                if type_effectiveness == "½":
                    type_effectiveness = 0.5
                if type_effectiveness == "¼":
                    type_effectiveness = 0.25

                default["type_effectiveness"][specific_type] = type_effectiveness

            for td_tag in fly_to_fai.find_all('td'):
                specific_type = td_tag.get('title').split()[0]
                type_effectiveness = td_tag.get_text()

                if type_effectiveness == "":
                    type_effectiveness = 1
                if type_effectiveness == "½":
                    type_effectiveness = 0.5
                if type_effectiveness == "¼":
                    type_effectiveness = 0.25

                default["type_effectiveness"][specific_type] = type_effectiveness

            abilities["default"] = default
    
    # why did i model the data like this?
    return {"abilities": abilities}                    

#Helper function to get multipls defenses from abilites using selenium  
def get_multiple_ability_defenses(url, text):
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
        type_defense_h2_tag = soup.find('h2', string="Type defenses")
        tr_tags_list = type_defense_h2_tag.find_all_next("tr", limit=4)
        if tr_tags_list:
            
            type_effectiveness_dict = {"type_effectiveness": {}}
            
            nor_to_gro = tr_tags_list[1]
            fly_to_fai = tr_tags_list[3]

            for td_tag in nor_to_gro.find_all('td'):
                specific_type = td_tag.get('title').split()[0]
                type_effectiveness = td_tag.get_text()

                if type_effectiveness == "":
                    type_effectiveness = 1
                if type_effectiveness == "½":
                    type_effectiveness = 0.5
                if type_effectiveness == "¼":
                    type_effectiveness = 0.25

                type_effectiveness_dict["type_effectiveness"][specific_type] = type_effectiveness

            for td_tag in fly_to_fai.find_all('td'):
                specific_type = td_tag.get('title').split()[0]
                type_effectiveness = td_tag.get_text()

                if type_effectiveness == "":
                    type_effectiveness = 1
                if type_effectiveness == "½":
                    type_effectiveness = 0.5
                if type_effectiveness == "¼":
                    type_effectiveness = 0.25

                type_effectiveness_dict["type_effectiveness"][specific_type] = type_effectiveness

    
        # return the abilitiy defense data
        print(f"Finished {text}")
        return type_effectiveness_dict

    except Exception as e:
        print(f"Failed to get info for {text} ability")
        print(f"Error: {e}")

    finally:
        driver.quit()
        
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

# function that gets all of the locations
def get_locations_data(pokemonSoup):
    where_to_find_h2 = pokemonSoup.find('h2', string=lambda text: text and "Where to find" in text)
    if not where_to_find_h2:
        return []

    locations_div = where_to_find_h2.find_next("div", class_="resp-scroll")
    if not locations_div:
        return []

    locations_data = []

    def is_route_number(loc):
        # Remove commas and spaces to check numeric
        cleaned = loc.replace(",", "").strip()
        return cleaned.isdigit()

    for tr in locations_div.find_all("tr"):
        th = tr.find("th")
        td = tr.find("td")
        if not th or not td:
            continue

        game_names = [span.get_text(strip=True) for span in th.find_all("span", class_="igame")]

        location_links = td.find_all("a")
        locations = [link.get_text(strip=True) for link in location_links]

        if locations:
            # Prepend "Route " to all locations that are numeric after cleaning commas and spaces
            locations = [f"Route {loc.strip()}" if is_route_number(loc) else loc for loc in locations]

            # Check if this looks like evolution links
            small_tag = td.find("small")
            if small_tag and "evolve" in small_tag.get_text(strip=True).lower():
                locations = [f"Evolve {'/'.join(locations)}"]

        else:
            small_tag = td.find("small")
            if small_tag:
                loc_text = small_tag.get_text(strip=True)
                locations = [loc_text] if loc_text else []
            else:
                loc_text = td.get_text(strip=True)
                locations = [loc_text] if loc_text else []

        for game in game_names:
            locations_data.append({
                "game": game,
                "locations": locations
            })

    return locations_data

# Function to get all the cards for a pokemon
def get_all_cards_for_pokemon(pokemon_name):
    base_url = "https://api.pokemontcg.io/v2/cards"
    headers = {
        "X-Api-Key": os.getenv("TCG_API_KEY"),
    }

    # Get total number of cards first (pageSize=1 to get count)
    params = {
        "q": f'name:"{pokemon_name}"',
        "pageSize": 1,
        "page": 1,
    }
    response = requests.get(base_url, headers=headers, params=params)
    response.raise_for_status()
    total_count = response.json().get("totalCount", 0)

    if total_count == 0:
        print(f"No cards found for Pokémon: {pokemon_name}")
        return []

    total_pages = math.ceil(total_count / 250)
    print(f"Fetching {total_count} cards for '{pokemon_name}' across {total_pages} pages...")

    all_cards = []

    for page in range(1, total_pages + 1):
        params = {
            "q": f'name:"{pokemon_name}"',
            "pageSize": 250,
            "page": page,
        }
        print(f"Requesting page {page}...")
        page_response = requests.get(base_url, headers=headers, params=params)
        page_response.raise_for_status()
        cards = page_response.json().get("data", [])

        for card in cards:
            trimmed_card = {
                "id": card.get("id"),
                "name": card.get("name"),
                "hp": card.get("hp"),
                "types": card.get("types", []),
                "subtypes": card.get("subtypes", []),
                "evolvesTo": card.get("evolvesTo", []),
                "attacks": card.get("attacks", []),
                "weaknesses": card.get("weaknesses", []),
                "retreatCost": card.get("retreatCost", []),
                "set": card.get("set", {}),
                "number": card.get("number"),
                "rarity": card.get("rarity"),
                "artist": card.get("artist"),
                "flavorText": card.get("flavorText"),
                "imageUrl": card.get("images", {}).get("large"),
                "market": {
                    "trendPrice": card.get("cardmarket", {}).get("prices", {}).get("trendPrice"),
                    "url": f"https://prices.pokemontcg.io/cardmarket/{card.get('id')}"
                }
            }
            all_cards.append(trimmed_card)

        # Wait between requests except after last page
        if page < total_pages:
            print("Waiting 60 seconds to avoid rate limiting...")
            time.sleep(60)

    return all_cards
 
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

                if moves_tbody.find_all('tr'):
                    for tr in moves_tbody.find_all('tr'):   
                        try:       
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

                        except Exception as e:
                            print(f"Failed: {e}")

                    movesDict[title.lower().strip().replace(" ", "_").replace("-", "_")] = moves



    return movesDict

# gets all the moves for a pokemon
def get_all_moves(pokemonSoup):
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

# function to get the entries from all the games of the pokemon a little sketchy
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
            pokemon_dict["type"] = [infocard.find_all('small')[-1].text]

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
            html_snapshots.append([BeautifulSoup(driver.page_source, 'html.parser'), a_tags[i].text])

    except Exception as e:
        print(f"Not multiple variations")
        return None


    finally:
        # Always quit the driver to avoid leaving browser processes open
        driver.quit()

    return html_snapshots

# function to get whole pokemon item
def get_pokemon_object(pokemonSoup, pokemonName):
    pokemon_objects = []
    pokemonInfo = {}
    pokemonUrl = f"https://pokemondb.net/pokedex/{pokemonName}"
    
    # constant for multiple variants of pokemon 
    pokemonInfo['description'] = get_pokemon_description(pokemonName)
    pokemonInfo['evolution'] = get_evolution_data(pokemonSoup)
    pokemonInfo['pokedexEntries'] = get_entries_data(pokemonSoup) 
    pokemonInfo['movesLearnt'] = get_all_moves(pokemonSoup) 
    pokemonInfo['locations'] = get_locations_data(pokemonSoup) 
    pokemonInfo['cards'] = get_all_cards_for_pokemon(pokemonName)
    pokemonInfo['sprites'] = get_sprite_links(pokemonName)


    # For variations of pokemon
    variations = click_all_variation_links_and_get_html(pokemonUrl)
    if variations:
        for variation in variations:
            cloned_pokemon_object = copy.deepcopy(pokemonInfo)
            cloned_pokemon_object['name'] = variation[1]
            cloned_pokemon_object['pokemonData'] = get_pokemon_data(variation[0])
            cloned_pokemon_object['baseStats'] = get_base_stats(variation[0])
            cloned_pokemon_object['typeDefenses'] = get_defense_data(variation[0], pokemonUrl)

            img_tag = variation[0].find("img", alt=re.compile(cloned_pokemon_object['name'], re.IGNORECASE))
            if img_tag:
               cloned_pokemon_object['pokemonData']['url'] = img_tag['src'] 

            pokemon_objects.append(cloned_pokemon_object)

    else:
        pokemonInfo['name'] = pokemonName.strip().capitalize()
        pokemonInfo['pokemonData'] = get_pokemon_data(pokemonSoup)
        pokemonInfo['baseStats'] = get_base_stats(pokemonSoup)
        pokemonInfo['typeDefenses'] = get_defense_data(pokemonSoup, pokemonUrl)
        pokemon_objects.append(pokemonInfo)

    return pokemon_objects

# function to save data as a json locally
def save_data_locally(pokemonObject, pokemonName):
     # Save to local JSON file
    for object in pokemonObject:
        output_dir = f"scrapers/data"
        os.makedirs(output_dir, exist_ok=True)
        output_path = f"{output_dir}/{object['name']}.json"
        with open(output_path, "w", encoding="utf-8") as f:
            json.dump(object, f, ensure_ascii=False, indent=2)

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
