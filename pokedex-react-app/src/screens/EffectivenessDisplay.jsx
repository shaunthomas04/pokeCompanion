import React from "react";

const typeColors = {
  Normal: "#AAA67F",
  Fire: "#FF6C00",
  Water: "#1E90FF",
  Electric: "#FFD700",
  Grass: "#4CAF50",
  Ice: "#00CED1",
  Fighting: "#D32F2F",
  Poison: "#9C27B0",
  Ground: "#D4A12C",
  Flying: "#7B68EE",
  Psychic: "#FF4081",
  Bug: "#9ACD32",
  Rock: "#C2B280",
  Ghost: "#6A5ACD",
  Dragon: "#5F3DC4",
  Dark: "#5A5A5A",
  Steel: "#B0C4DE",
  Fairy: "#FFB6C1"
};

export default function EffectivenessDisplay({ pokemonJson }) {
  const { typeDefenses } = pokemonJson;

  const renderGrid = (effectiveness) => {
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(50px, 1fr))",
          gap: "8px",
          margin: "10px 0"
        }}
      >
        {Object.entries(effectiveness).map(([type, value]) => (
          <div
            key={type}
            title={type}
            style={{
              width: "50px",
              height: "50px",
              backgroundColor: typeColors[type] || "#bbb",
              color: "white",
              fontWeight: "bold",
              fontSize: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "6px",
              textAlign: "center"
            }}
          >
            {value}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "0px",
        margin: "0px",
        backgroundColor: "transparent",
        boxShadow: "none",
        border: "none",
        overflow: "visible"
      }}
    >
      <h1 style={{ margin: "10px 0", textAlign: "center", fontSize:"30px", fontFamily: "'Fredoka One', cursive", fontWeight:"900px" }}>Type Effectiveness</h1>

      {Object.entries(typeDefenses.abilities).map(([abilityKey, data]) => {
        const displayName =
          abilityKey === "static_ability"
            ? "Base"
            : abilityKey.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

        return (
          <div key={abilityKey} style={{ width: "100%", marginBottom: "16px" }}>
            <h2 style={{ margin: "4px 0", textAlign: "center",fontFamily: "'Fredoka One', cursive", fontSize:"23px" }}>{displayName}</h2>
            {renderGrid(data.type_effectiveness)}
          </div>
        );
      })}
    </div>
  );
}
