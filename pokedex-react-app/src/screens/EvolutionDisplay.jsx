import React from "react";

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

export default function EvolutionDisplay({ pokemonJson, evolutionIndex }) {
  const evolution = pokemonJson.evolution || [];
  const current = evolution[evolutionIndex];

  if (!current) {
    return (
      <div
        style={{
          padding: "6px",
          fontFamily: "'Fredoka One', cursive",
          textAlign: "center",
          color: "#212121",
        }}
      >
        <div style={{ fontSize: "14px", marginTop: "6px" }}>
          No evolution data available.
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        padding: "10px",
        boxSizing: "border-box",
        fontFamily: "'Fredoka One', cursive",
        textAlign: "center",
        color: "#212121",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
      }}
    >
      {/* Name + Number */}
      <div
        style={{
          fontWeight: "bold",
          fontSize: "24px",
          marginBottom: "6px",
        }}
      >
        {current.name}
        <span style={{ fontSize: "13px", marginLeft: "4px", color: "#555" }}>
          {current.number}
        </span>
      </div>

      {/* Sprite-style Image Box */}
      <div
        style={{
          width: "150px",
          height: "150px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          border: "3px solid #999",
          borderRadius: "12px",
          backgroundColor: "#fff",
          marginBottom: "8px",
          flexShrink: 0,
        }}
      >
        <img
          src={current.url}
          alt={current.name}
          style={{
            width: "85%",
            height: "85%",
            objectFit: "contain",
            display: "block",
          }}
        />
      </div>

      {/* Types */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "5px",
          marginBottom: "6px",
        }}
      >
        {current.type.map((t, i) => (
          <div
            key={i}
            style={{
              backgroundColor: typeColors[t] || "#ccc",
              color: "#fff",
              padding: "2px 8px",
              borderRadius: "8px",
              fontSize: "13px",
              fontWeight: "bold",
              minWidth: "36px",
              textAlign: "center",
            }}
          >
            {t}
          </div>
        ))}
      </div>

      {/* Method */}
      <div
        style={{
          fontSize: "14px",
          fontWeight: "bold",
        }}
      >
        {current.method}
      </div>
    </div>
  );
}
