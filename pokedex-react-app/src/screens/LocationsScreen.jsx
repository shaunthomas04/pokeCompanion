import React, { useState } from "react";

export default function LocationsScreen({ pokemonJson }) {
  const entries = pokemonJson.pokedexEntries || [];
  const locations = pokemonJson.locations || [];

  const gameColors = {
    red: "#FF0000",
    blue: "#3B4CCA",
    yellow: "#FFDE00",
    gold: "#FFD700",
    silver: "#C0C0C0",
    crystal: "#00FFFF",
    ruby: "#E0115F",
    sapphire: "#0F52BA",
    emerald: "#50C878",
    firered: "#FF4500",
    leafgreen: "#32CD32",
    diamond: "#B9F2FF",
    pearl: "#E6E6FA",
    platinum: "#E5E4E2",
    heartgold: "#FFA500",
    soulsilver: "#A9A9A9",
    black: "#000000",
    white: "#FFFFFF",
    "black 2": "#111111",
    "white 2": "#F0F0F0",
    x: "#FF69B4",
    y: "#8A2BE2",
    "omega ruby": "#B22222",
    "alpha sapphire": "#4682B4",
    sun: "#FFD700",
    moon: "#DDA0DD",
    "ultra sun": "#FFA07A",
    "ultra moon": "#9370DB",
    "lets go pikachu": "#FFDDC1",
    "lets go eevee": "#FFE4B5",
    sword: "#C0C0C0",
    shield: "#00008B",
    "brilliant diamond": "#B9F2FF",
    "shining pearl": "#E6E6FA",
    "legends arceus": "#8B4513",
    scarlet: "#FF6347",
    violet: "#8A2BE2",
  };

  const [selectedGame, setSelectedGame] = useState(null);

  // Handle click on game entry
  function handleSelectGame(key) {
    setSelectedGame(key);
  }

  // Handle click on Back button
  function handleBack() {
    setSelectedGame(null);
  }

  // Normalize function for color lookup
  function getBgColor(name) {
    const lower = name.toLowerCase();
    return gameColors[lower] || "#dbdbdb";
  }

  // Text color helper for contrast
  function getTextColor(name) {
    const lower = name.toLowerCase();
    return lower === "white" || lower === "white 2" ? "#000" : "#fff";
  }

  return (
    <>
      {!selectedGame && (
        <>
          <h1
            style={{
              textAlign: "center",
              fontSize: "45px",
              fontWeight: "900",
              marginTop: "3px",
              marginBottom: "15px",
              fontFamily: "'Fredoka One', cursive",
              color: "#212121",
            }}
          >
            LOCATIONS
          </h1>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: "100%",
            }}
          >
            {locations.map(({ game }) => (
                <div
                    key={game}
                    style={{
                    width: "140px",
                    height: "36px",
                    marginBottom: "15px",
                    background: getBgColor(game),
                    border: "1px solid rgba(0, 0, 0, 0.2)",
                    borderRadius: "6px",
                    color: getTextColor(game),
                    fontSize: "0.85rem",
                    fontWeight: "bold",
                    lineHeight: "1.5rem",
                    textAlign: "center",
                    textShadow: "1px 1px 2px rgba(0, 0, 0, 0.7)",
                    textTransform: "uppercase",
                    transition: "opacity 0.3s",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                    }}
                    onClick={() => handleSelectGame(game)}
                >
                    {game}
                </div>
                ))}

          </div>
        </>
      )}

    {selectedGame && (
    <>
        {/* Game header centered */}
        <div
        style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: 10,
            marginBottom: 20,
        }}
        >
        <div
            style={{
            minWidth: "160px",
            height: "40px",
            background: getBgColor(selectedGame),
            border: "1px solid rgba(0, 0, 0, 0.2)",
            borderRadius: "6px",
            color: getTextColor(selectedGame),
            fontSize: "1.25rem",
            fontWeight: "bold",
            lineHeight: "2rem",
            textAlign: "center",
            textShadow: "1px 1px 2px rgba(0, 0, 0, 0.7)",
            textTransform: "uppercase",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
            userSelect: "none",
            padding: "0 10px",
            }}
        >
            {selectedGame}
        </div>
        </div>

        {/* Location list */}
        <div
        style={{
            maxWidth: "600px",
            margin: "0 auto",
            padding: "0 10px",
            fontSize: "1.1rem",
            lineHeight: "1.6rem",
            textAlign: "left",
            userSelect: "text",
            marginBottom: "20px",
            fontFamily: "'Fredoka One', cursive",
            color: "#212121",
        }}
        >
        <ul style={{ paddingLeft: "20px", }}>
            {locations
            .find((entry) => entry.game === selectedGame)
            ?.locations.map((loc, idx) => (
                <li key={idx}>{loc}</li>
            ))}
        </ul>
        </div>

        {/* Back button below, aligned left */}
        <div
        style={{
            width: "300px",
            padding: "0 0px",
            display: "flex",
            justifyContent: "flex-start",
        }}
        >
        <button
            onClick={handleBack}
            aria-label="Go back"
            style={{
            backgroundColor: "#555",
            color: "#fff",
            border: "none",
            padding: "10px",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "16px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.3)",
            transition: "background-color 0.3s",
            userSelect: "none",
            width: "30px",
            height: "30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#777")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#555")}
        >
            ←
        </button>
        </div>
    </>
    )}



    </>
  );
}
