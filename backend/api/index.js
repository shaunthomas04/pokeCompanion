import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";
import { z } from "zod";
import { zodResponseFormat } from "openai/helpers/zod";
import { MongoClient } from "mongodb";

dotenv.config();

const app = express();

// CORS setup
app.use(
  cors({
    origin: "*",
    credentials: true,
    methods: ["GET"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// --- OpenAI setup ---
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const PokemonLLMResponse = z.object({
  response: z.string(),
  follow_up_1: z.string(),
  follow_up_2: z.string(),
  follow_up_3: z.string(),
  follow_up_4: z.string(),
  follow_up_5: z.string(),
  follow_up_6: z.string(),
  follow_up_7: z.string(),
  follow_up_8: z.string(),
  follow_up_9: z.string(),
  follow_up_10: z.string(),
});

export async function queryPokemonLLM(query) {
  const completion = await openai.chat.completions.parse({
    model: "gpt-4o-2024-08-06",
    messages: [
      {
        role: "system",
        content:
          "You are a Pokémon expert. Your job is to answer the question to the best of your ability. Provide 10 follow up questions the user may want to know. DO NOT HAVE ANY NON POKEMON RELATED DISCUSSIONS",
      },
      { role: "user", content: query },
    ],
    response_format: zodResponseFormat(PokemonLLMResponse, "pokemon_response"),
  });

  const message = completion.choices[0]?.message;

  if (message?.parsed) {
    return message.parsed; // already validated against schema
  } else {
    throw new Error("No structured response parsed from OpenAI");
  }
}

// --- MongoDB setup ---
const mongoClient = new MongoClient(process.env.MONGO_API_KEY);

async function findPokemon(query) {
  await mongoClient.connect();
  const db = mongoClient.db("poke_companion");
  const collection = db.collection("pokemon");

  const result = await collection.findOne({
    name: query.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()),
  });

  if (result && result._id) {
    result._id = result._id.toString();
  }
  return result;
}

// --- Routes ---
app.get("/", (req, res) => {
  res.json({ Hello: "World" });
});

app.get("/query_llm/:query", async (req, res) => {
  try {
    const result = await queryPokemonLLM(req.params.query);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/query_pokemon/:pokemon", async (req, res) => {
  try {
    const result = await findPokemon(req.params.pokemon);
    if (!result) {
      return res.status(404).json({ detail: "Pokemon not found" });
    }
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

export default app;
