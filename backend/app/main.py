# to run locally: fastapi dev backend/app/main.py 
from fastapi import FastAPI
from fastapi import HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pokedex_llm import query_pokemon_llm
from query_mongo import find_pokemon

app = FastAPI()

origins = [
    "http://localhost:5173",  
    "http://127.0.0.1:5173",   
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,       # ["*"] to allow all (not recommended for production)
    allow_credentials=True,
    allow_methods=["*"],       
    allow_headers=["*"],         
)

@app.get("/")
def root():
    return {"Hello": "World"}

@app.get("/query_llm/{query}")
def query_llm(query: str):
    llm_response = query_pokemon_llm(query)
    return llm_response

@app.get("/query_pokemon/{pokemon}")
def query_pokemon(pokemon: str):
    pokemon_response = find_pokemon(pokemon)
    if pokemon_response is None:
        raise HTTPException(status_code=404, detail="Pokemon not found")
    return pokemon_response