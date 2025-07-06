import React, { useEffect } from "react";

export default function EntriesDisplay({ pokemonJson, selectedCategory, setSelectedCategory }) {
  const entries = pokemonJson.pokedexEntries || [];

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

  function getBgColor(name) {
    const lower = name.toLowerCase();
    return gameColors[lower] || "#dbdbdb";
  }

  function getTextColor(name) {
    const lower = name.toLowerCase();
    return lower === "white" || lower === "white 2" ? "#000" : "#fff";
  }

  // ESC key closes entry view
  useEffect(() => {
    function handleEsc(e) {
      if (e.key === "Escape" && selectedCategory !== null) {
        setSelectedCategory(null);
      }
    }
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [selectedCategory]);

  return (
    <>
      {!selectedCategory && (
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
            ENTRIES
          </h1>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: "100%",
            }}
          >
            {Object.entries(entries).map(([key]) => (
              <div
                key={key}
                style={{
                  width: "140px",
                  height: "36px",
                  marginBottom: "15px",
                  background: getBgColor(key),
                  border: "1px solid rgba(0, 0, 0, 0.2)",
                  borderRadius: "6px",
                  color: getTextColor(key),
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
                onClick={() => setSelectedCategory(key)}
              >
                {key}
              </div>
            ))}
          </div>
        </>
      )}

      {selectedCategory && (
        <>
          {/* Game Title */}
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
                background: getBgColor(selectedCategory),
                border: "1px solid rgba(0, 0, 0, 0.2)",
                borderRadius: "6px",
                color: getTextColor(selectedCategory),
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
              {selectedCategory}
            </div>
          </div>

          {/* Entry Text */}
          <div
            style={{
              maxWidth: "600px",
              margin: "0 auto",
              padding: "0 5px",
              fontSize: "1.4rem",
              lineHeight: "1.6rem",
              textAlign: "center",
              userSelect: "text",
              height: "140px",
              marginBottom: "20px",
              fontFamily: "'Fredoka One', cursive",
              color: "#212121",
              overflowY: "auto",
            }}
          >
            {entries[selectedCategory]}
          </div>
        </>
      )}
    </>
  );
}
