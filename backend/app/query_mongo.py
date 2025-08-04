from pymongo import MongoClient
from dotenv import load_dotenv
import os

# Load environment variables and setup mongoclient
load_dotenv()
uri = os.getenv("MONGO_API_KEY")
client = MongoClient(uri)
db = client["poke_companion"]
collection = db["pokemon"]

# functiont o find the pokemon
def find_pokemon(query):
    result = collection.find_one({"name": query.lower().title()})
    if result and "_id" in result:
        result["_id"] = str(result["_id"])

    return result
