/**
 * Firebase 2nd Gen HTTPS function for Pokémon OpenAI + Mongo API
 * ✅ Uses Firebase Functions secrets for secure configuration
 */

const { onRequest } = require("firebase-functions/v2/https");
const { defineSecret } = require("firebase-functions/params");
const express = require("express");
const cors = require("cors");
const OpenAI = require("openai").default;
const { z } = require("zod");
const { zodResponseFormat } = require("openai/helpers/zod");
const { MongoClient } = require("mongodb");

// --- Define Secrets ---
const openaiKey = defineSecret("OPENAI_SECRET");
const mongoUri = defineSecret("MONGO_SECRET");

// --- Express App Setup ---
const app = express();
app.use(
  cors({
    origin: "*",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());

// --- Zod Schema for LLM Response ---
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

// --- Lazy OpenAI Client ---
function getOpenAIClient() {
  const apiKey = openaiKey.value();
  if (!apiKey) throw new Error("Missing OPENAI_SECRET secret");
  return new OpenAI({ apiKey });
}

// --- MongoDB Client with Connection Management ---
let mongoClient = null;

async function getMongoClient() {
  try {
    // If no client exists or connection is closed, create a new one
    if (!mongoClient) {
      const uri = mongoUri.value();
      if (!uri) throw new Error("Missing MONGO_SECRET secret");
      mongoClient = new MongoClient(uri, {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
      });
      await mongoClient.connect();
    }

    // Test the connection
    await mongoClient.db("admin").command({ ping: 1 });
    return mongoClient;
  } catch (error) {
    console.error("MongoDB connection error:", error);
    // Reset client on connection failure
    mongoClient = null;
    throw error;
  }
}

// --- Query OpenAI LLM ---
async function queryPokemonLLM(query) {
  const openai = getOpenAIClient();
  const completion = await openai.chat.completions.parse({
    model: "gpt-4o-2024-08-06",
    messages: [
      {
        role: "system",
        content:
          "You are a Pokémon expert. Answer the question and provide 10 follow-up questions. Only Pokémon-related content.",
      },
      { role: "user", content: query },
    ],
    response_format: zodResponseFormat(PokemonLLMResponse, "pokemon_response"),
  });

  const message = completion.choices[0]?.message;
  if (message?.parsed) return message.parsed;
  throw new Error("No structured response parsed from OpenAI");
}

// --- Query Pokémon from Mongo (Fresh Connection) ---
async function findPokemon(query) {
  let client;
  try {
    const uri = mongoUri.value();
    if (!uri) throw new Error("Missing MONGO_SECRET secret");

    // Create fresh connection for each request
    client = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });

    await client.connect();
    const db = client.db("poke_companion");
    const collection = db.collection("pokemon");

    const result = await collection.findOne({
      name: query.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()),
    });

    if (result && result._id) result._id = result._id.toString();
    return result;
  } catch (error) {
    console.error("MongoDB query error:", error);
    throw error;
  } finally {
    // Always close the connection
    if (client) {
      await client.close();
    }
  }
}

// --- Routes ---
app.get("/", (req, res) => {
  res.json({ hello: "world, this works" });
});

// Add a test route to verify MongoDB connection
app.get("/test-db", async (req, res) => {
  let client;
  try {
    const uri = mongoUri.value();
    client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
    });

    await client.connect();
    await client.db("admin").command({ ping: 1 });
    res.json({
      status: "MongoDB connection successful",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("MongoDB test error:", error);
    res.status(500).json({
      error: "MongoDB connection failed",
      message: error.message,
      timestamp: new Date().toISOString(),
    });
  } finally {
    if (client) {
      await client.close();
    }
  }
});

app.get("/query_llm/:query", async (req, res) => {
  try {
    const result = await queryPokemonLLM(req.params.query);
    res.json(result);
  } catch (err) {
    console.error("LLM Query Error:", err);
    res.status(500).json({ error: err.message });
  }
});

app.get("/query_pokemon/:pokemon", async (req, res) => {
  try {
    const result = await findPokemon(req.params.pokemon);
    if (!result) return res.status(404).json({ detail: "Pokemon not found" });
    res.json(result);
  } catch (err) {
    console.error("Pokemon Query Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// --- Export as Firebase HTTPS Function with Secrets ---
exports.api = onRequest(
  {
    secrets: [openaiKey, mongoUri],
    cors: true,
  },
  app
);
