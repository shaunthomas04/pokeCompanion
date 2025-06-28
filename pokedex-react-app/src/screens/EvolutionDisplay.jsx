import React from "react";

export default function EvolutionDisplay({ pokemonJson, evolutionIndex }) {
  const evolution = pokemonJson.evolution || [];
  const current = evolution[evolutionIndex];

  if (!current) {
    return (
      <div
        style={{
          padding: "10px",
          fontFamily: "Arial, sans-serif",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "20px" }}>Evolution</h1>
        <div style={{ fontSize: "14px", marginTop: "8px" }}>
          No evolution data available.
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        width: "100%",
        padding: "10px",
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif",
        textAlign: "center",
      }}
    >
      {/* Header */}
      <h1 style={{ fontSize: "20px", marginBottom: "12px" }}>Evolution</h1>

      {/* Image */}
      <img
        src={current.url}
        alt={current.name}
        style={{
          width: "100px",
          height: "100px",
          marginBottom: "8px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          backgroundColor: "#f9f9f9",
        }}
      />

      {/* Name and Number */}
      <div
        style={{
          fontWeight: "bold",
          fontSize: "18px",
          marginBottom: "4px",
        }}
      >
        {current.name}
        <span style={{ fontSize: "14px", marginLeft: "6px" }}>
          #{current.number}
        </span>
      </div>

      {/* Type */}
      <div
        style={{
          fontSize: "14px",
          margin: "4px 0",
        }}
      >
        <strong>Type:</strong> {current.type.join(" · ")}
      </div>

      {/* Method */}
      <div
        style={{
          fontSize: "14px",
          marginBottom: "10px",
        }}
      >
        <strong>Method:</strong> {current.method}
      </div>
    </div>
  );
}
