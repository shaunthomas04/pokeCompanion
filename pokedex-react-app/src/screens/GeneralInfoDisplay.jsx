import React, { useEffect, useRef } from "react";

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
  "u.sun": "#FFA07A",
  "u.moon": "#9370DB",
  "let's go pikachu": "#FFDDC1",
  "let's go eevee": "#FFE4B5",
  sword: "#C0C0C0",
  shield: "#00008B",
  "brilliant diamond": "#B9F2FF",
  "shining pearl": "#E6E6FA",
  "legends: arceus": "#8B4513",
  scarlet: "#FF6347",
  violet: "#8A2BE2",
  "the isle of armor": "#7BA05B",
  "the teal mask": "#008080",
};

const typeColors = {
  Normal: "#A8A77A",
  Fire: "#EE8130",
  Water: "#6390F0",
  Electric: "#F7D02C",
  Grass: "#7AC74C",
  Ice: "#96D9D6",
  Fighting: "#C22E28",
  Poison: "#A33EA1",
  Ground: "#E2BF65",
  Flying: "#A98FF3",
  Psychic: "#F95587",
  Bug: "#A6B91A",
  Rock: "#B6A136",
  Ghost: "#735797",
  Dragon: "#6F35FC",
  Dark: "#705746",
  Steel: "#B7B7CE",
  Fairy: "#D685AD",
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

  const containerRef = useRef(null);

  // Scroll to top whenever pokemonJson changes
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo(0, 0);
    }
  }, [pokemonJson]);

  function cleanGameName(game) {
    return game
      .toLowerCase()
      .trim()
      .split(/\s*[-–—]\s*/)[0];
  }

  return (
    <div
      ref={containerRef}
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

      {/* General Info Header */}
      <div
        style={{
          fontSize: "18px",
          width: "100%",
          maxWidth: 360,
          textAlign: "center",
          marginBottom: 0,
          fontWeight: "bold",
        }}
      >
        <h2 style={{ margin: 0 }}>General Info</h2>
      </div>

      {/* General Info Section */}
      <div
        style={{
          width: "100%",
          maxWidth: 360,
          marginBottom: 10,
          fontSize: "18px",
          lineHeight: 1.6,
          userSelect: "none",
          display: "flex",
          flexDirection: "column",
          gap: 6,
          alignItems: "flex-start",
        }}
      >
        {/* Type as colored boxes */}
        {type.length > 0 && (
          <div
            style={{
              display: "flex",
              gap: 8,
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontWeight: "700",
                fontSize: 18,
                userSelect: "none",
                marginRight: 8,
                minWidth: 60,
              }}
            >
              Type:
            </span>
            {type.map((t, i) => {
              const color = typeColors[t] || "#777";
              return (
                <span
                  key={i}
                  style={{
                    backgroundColor: color,
                    color: "#fff",
                    padding: "4px 12px",
                    borderRadius: 12,
                    fontWeight: "bold",
                    fontSize: 14,
                    textTransform: "capitalize",
                    userSelect: "none",
                    boxShadow: `0 0 5px ${color}`,
                    width: 50, // fixed width for all boxes
                    display: "inline-flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  {t}
                </span>
              );
            })}
          </div>
        )}

        {species && (
          <div>
            <span style={{ fontWeight: "700", fontSize: 18, marginRight: 6 }}>
              Species:
            </span>
            <span style={{ fontSize: 16, color: "#333" }}>{species}</span>
          </div>
        )}

        {height && (
          <div>
            <span style={{ fontWeight: "700", fontSize: 18, marginRight: 6 }}>
              Height:
            </span>
            <span style={{ fontSize: 16, color: "#333" }}>{height}</span>
          </div>
        )}

        {weight && (
          <div>
            <span style={{ fontWeight: "700", fontSize: 18, marginRight: 6 }}>
              Weight:
            </span>
            <span style={{ fontSize: 16, color: "#333" }}>{weight}</span>
          </div>
        )}

        {abilities.length > 0 && (
          <div style={{ marginBottom: 0 }}>
            <span style={{ fontWeight: "700", fontSize: 18 }}>Abilities:</span>
            <ul
              style={{
                marginTop: 6,
                paddingLeft: 20,
                color: "#555",
                fontWeight: "500",
                fontSize: 16,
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
      </div>

      {/* Local Dex Numbers */}
      {localNumbers && Object.keys(localNumbers).length > 0 && (
        <div
          style={{
            fontSize: "18px",
            width: "100%",
            maxWidth: 360,
            alignContent: "center",
            textAlign: "center",
            marginTop: 0,
            marginBottom: 0,
          }}
        >
          <h2 style={{ margin: 0, marginBottom: 20 }}>Local Dex Numbers</h2>
          <ul
            style={{
              marginTop: 6,
              marginBottom: 0,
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

      {/* Description Header */}
      <div
        style={{
          fontSize: "18px",
          width: "100%",
          maxWidth: 360,
          alignContent: "center",
          textAlign: "center",
          marginTop: 24,
          marginBottom: 4,
        }}
      >
        <h2 style={{ margin: 0, marginBottom: 5 }}>Description</h2>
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
