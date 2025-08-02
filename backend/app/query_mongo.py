from pymongo import MongoClient

# setup connection
uri = "mongodb://localhost:27017/"
client = MongoClient(uri)
db = client["poke_companion"]
collection = db["pokemon"]

# functiont o find the pokemon
def find_pokemon(query):
    result = collection.find_one({"name": query.lower().title()})
    if result and "_id" in result:
        result["_id"] = str(result["_id"])

    return result
