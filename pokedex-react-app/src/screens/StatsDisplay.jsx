import React from "react";

export default function StatsDisplay({ pokemonJson }) {
  const baseStats = pokemonJson.baseStats || {};

  const statNames = {
    hp: "HP",
    attack: "Attack",
    defense: "Defense",
    spAtk: "Sp. Atk",
    spDef: "Sp. Def",
    speed: "Speed",
  };

  const getBarColor = (percentage) => {
    if (percentage < 0.4) return "#ff4d4d"; // red
    if (percentage < 0.7) return "#f2c94c"; // yellow
    return "#6fcf97"; // green
  };

  const renderStatBar = (statKey) => {
    const stat = baseStats[statKey];
    if (!stat) return null;

    const percentage = stat.min !== 0 ? stat.base / stat.min : 0;
    const barWidth = `${Math.min(percentage, 1) * 100}%`; // cap at 100%
    const barColor = getBarColor(percentage);

    return (
      <div
        key={statKey}
        style={{
          width: "100%",
          marginBottom: "10px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: "14px",
        }}
      >
        {/* Left label */}
        <div style={{ width: "60px", fontWeight: "bold" }}>
          {statNames[statKey]}: {stat.base}
        </div>

        {/* Stat bar */}
        <div
          style={{
            flexGrow: 1,
            height: "16px",
            backgroundColor: "#ddd",
            borderRadius: "4px",
            margin: "0 8px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: barWidth,
              height: "100%",
              backgroundColor: barColor,
              transition: "width 0.3s ease",
            }}
          />
        </div>

        {/* Right label */}
        <div
          style={{
            width: "90px",
            textAlign: "right",
            fontSize: "12px",
            whiteSpace: "nowrap",
            fontWeight: "bold",
          }}
        >
          Min: {stat.min} | Max: {stat.max}
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        width: "100%",
        padding: "6px 8px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ marginBottom: "12px", fontSize: "20px" }}>Stats</h1>
      {Object.keys(statNames).map((key) => renderStatBar(key))}
      <div style={{ marginTop: "12px", fontSize: "16px", fontWeight: "bold" }}>
        Total: {baseStats.total}
      </div>
    </div>
  );
}
