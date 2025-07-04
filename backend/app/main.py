# to run locally - fastapi dev backend/app/main.py 
from fastapi import FastAPI
from pokedex_llm import query_pokemon_llm

app = FastAPI()

@app.get("/")
def root():
    return {"Hello": "World"}

@app.get("/query_llm/{query}")
def query_llm(query: str):
    llm_response = query_pokemon_llm(query)
    return llm_response