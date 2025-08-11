import React from "react";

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

export default function GeneralInfoDisplay({ pokemonJson }) {
  const { name, description = "", pokemonData = {} } = pokemonJson;

  const {
    nationalNumber,
    url,
    type = [],
    species,
    height,
    weight,
    abilities = [],
    localNumbers = {},
  } = pokemonData;

  function cleanGameName(game) {
    return game
      .toLowerCase()
      .trim()
      .split(/\s*[-–—]\s*/)[0];
  }

  return (
    <div
      style={{
        padding: 16,
        boxSizing: "border-box",
        fontFamily: "'Fredoka One', cursive",
        height: "100%",
        overflowY: "auto",
        color: "#212121",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        scrollbarWidth: "none",
        msOverflowStyle: "none",
        maxWidth: 400,
        margin: "0 auto",
      }}
    >
      {/* Name + National Number */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: 16,
          userSelect: "none",
          gap: 10,
          width: "100%",
          justifyContent: "center",
        }}
      >
        <h1
          style={{
            fontSize: "35px",
            margin: 0,
            fontWeight: "bold",
            textAlign: "center",
          }}
        >
          {name}
        </h1>
        {nationalNumber && (
          <span
            style={{
              fontSize: "18px",
              color: "#666",
              userSelect: "none",
              fontWeight: "600",
            }}
          >
            #{nationalNumber}
          </span>
        )}
      </div>

      {/* Artwork container */}
      {url && (
        <div
          style={{
            width: "180px",
            height: "180px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            border: "3px solid #999",
            borderRadius: "12px",
            backgroundColor: "#ffffffff",
            marginBottom: 24,
            flexShrink: 0,
            alignSelf: "center",
          }}
        >
          <img
            src={url}
            alt={`${name} artwork`}
            style={{
              width: "90%",
              height: "90%",
              objectFit: "contain",
              display: "block",
              userSelect: "none",
            }}
            draggable={false}
          />
        </div>
      )}

      {/* Info Section */}
      <div
        style={{
          width: "100%",
          marginBottom: 24,
          userSelect: "none",
          fontSize: "16px",
          lineHeight: 1.6,
          color: "#333",
          display: "flex",
          flexDirection: "column",
          gap: 12,
          alignItems: "center",
        }}
      >
        {type.length > 0 && (
          <div style={{ width: "100%", maxWidth: 360 }}>
            <strong>Type:</strong> {type.join(" · ")}
          </div>
        )}
        {species && (
          <div style={{ width: "100%", maxWidth: 360 }}>
            <strong>Species:</strong> {species}
          </div>
        )}
        {height && (
          <div style={{ width: "100%", maxWidth: 360 }}>
            <strong>Height:</strong> {height}
          </div>
        )}
        {weight && (
          <div style={{ width: "100%", maxWidth: 360 }}>
            <strong>Weight:</strong> {weight}
          </div>
        )}
        {abilities.length > 0 && (
          <div style={{ width: "100%", maxWidth: 360 }}>
            <strong>Abilities:</strong>
            <ul
              style={{
                marginTop: 6,
                paddingLeft: 20,
                color: "#555",
                fontWeight: "500",
              }}
            >
              {abilities.map(({ name, hidden }, i) => (
                <li key={i}>
                  {name} {hidden ? "(hidden ability)" : ""}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Local Dex Numbers */}
        {localNumbers && Object.keys(localNumbers).length > 0 && (
          <div
            style={{
              fontSize: "18px",
              width: "100%",
              maxWidth: 360,
              alignContent: "center",
              textAlign: "center",
              marginBottom: 0, // remove bottom margin here
            }}
          >
            <h2 style={{ marginBottom: 6 }}>Local Dex Numbers</h2>
            <ul
              style={{
                marginTop: 6,
                marginBottom: 0, // remove bottom margin on ul
                paddingLeft: 0,
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                alignItems: "center",
              }}
            >
              {Object.entries(localNumbers).flatMap(([games, number], i) => {
                const splitGames = games.split("/").map(cleanGameName);
                return splitGames.map((game, idx) => (
                  <li
                    key={`${i}-${idx}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      backgroundColor: "#eee",
                      padding: "6px 12px",
                      borderRadius: "8px",
                      userSelect: "none",
                      width: 210,
                      boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                      justifyContent: "center",
                    }}
                  >
                    <span
                      style={{
                        backgroundColor: gameColors[game] || "#999",
                        color:
                          game === "white" || game === "white 2"
                            ? "#000"
                            : "#fff",
                        padding: "4px 12px",
                        borderRadius: "6px",
                        fontWeight: "bold",
                        fontSize: "12px",
                        whiteSpace: "nowrap",
                        textTransform: "capitalize",
                        userSelect: "none",
                        display: "inline-block",
                        width: 110,
                        textAlign: "center",
                      }}
                    >
                      {game}
                    </span>
                    <span
                      style={{
                        fontWeight: "600",
                        color: "#444",
                        width: 40,
                        textAlign: "left",
                      }}
                    >
                      {number}
                    </span>
                  </li>
                ));
              })}
            </ul>
          </div>
        )}
      </div>

      {/* Description Header */}
      <div
        style={{
          fontSize: "18px",
          width: "100%",
          maxWidth: 360,
          alignContent: "center",
          textAlign: "center",
          marginTop: 0, // remove top margin here
          marginBottom: 4,
        }}
      >
        <h2 style={{ margin: 0 }}>Description</h2>
      </div>

      {/* Description */}
      <div
        style={{
          maxWidth: 360,
          fontSize: "16px",
          lineHeight: 1.5,
          color: "#444",
          whiteSpace: "pre-wrap",
          textAlign: "left",
          userSelect: "text",
          alignSelf: "center",
          width: "100%",
        }}
      >
        {description.replace(/\s+/g, " ").trim()}
      </div>
    </div>
  );
}
