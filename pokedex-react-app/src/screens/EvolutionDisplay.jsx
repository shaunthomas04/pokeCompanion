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
          fontFamily: "Arial, sans-serif",
          textAlign: "center",
          color: "#212121",
        }}
      >
        <h1
          style={{
            fontSize: "45px",
            margin: "0",
            fontFamily: "'Fredoka One', cursive",
            color: "#212121",
          }}
        >
          Evolution
        </h1>
        <div style={{ fontSize: "13px", marginTop: "6px" }}>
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
        padding: "0",
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif",
        textAlign: "center",
        color: "#212121",
        overflowY: "auto",
      }}
    >
      {/* Header */}
      <h1
        style={{
          fontSize: "45px",
          margin: "0 0 8px 0",
          fontFamily: "'Fredoka One', cursive",
        }}
      >
        Evolution
      </h1>

      {/* Image */}
      <img
        src={current.url}
        alt={current.name}
        style={{
          width: "113px",
          height: "113px",
          marginBottom: "4px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          backgroundColor: "#f9f9f9",
        }}
      />

      {/* Name + Number */}
      <div
        style={{
          fontWeight: "bold",
          fontSize: "25px",
          marginBottom: "1px",
        }}
      >
        {current.name}
        <span style={{ fontSize: "11px", marginLeft: "4px" }}>
          #{current.number}
        </span>
      </div>

      {/* Types */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "4px",
          marginBottom: "4px",
          padding: "0 10px",
        }}
      >
        {current.type.map((t, i) => (
          <div
            key={i}
            style={{
              backgroundColor: typeColors[t] || "#ccc",
              color: "#fff",
              padding: "1px 6px",
              borderRadius: "8px",
              fontSize: "14px",
              fontWeight: "bold",
              minWidth: "40px",
            }}
          >
            {t}
          </div>
        ))}
      </div>

      {/* Method */}
      <div
        style={{
          fontSize: "13px",
          marginBottom: "4px",
          padding: "0 8px",
        }}
      >
        <strong>Method:</strong> {current.method}
      </div>
    </div>
  );
}
