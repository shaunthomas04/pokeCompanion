from dotenv import load_dotenv
from openai import OpenAI
from pydantic import BaseModel
import json

# Load environment variables and initialize OpenAI client
load_dotenv()
client = OpenAI()

# response object layout
class PokemonLLMResponse(BaseModel):
    response: str
    follow_up_1: str
    follow_up_2: str
    follow_up_3: str
    follow_up_4: str
    follow_up_5: str
    follow_up_6: str
    follow_up_7: str
    follow_up_8: str
    follow_up_9: str
    follow_up_10: str

# Function to take in a user question and return the answer and follow up questions
def query_pokemon_llm(query):
    response = client.responses.parse(
        model="gpt-4o-2024-08-06",
        input=[
            {"role": "system", "content": "You are a pokemon expert. Your job is to answer the question to the best of your ability. Provide 10 follow up questions the user may want to know. DO NOT HAVE ANY NON POKEMON RELATED DISCUSSIONS"},
            {
                "role": "user",
                "content": query,
            },
        ],
        text_format=PokemonLLMResponse,
    )

    return response.output_parsed
    
