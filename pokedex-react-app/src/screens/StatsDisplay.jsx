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
    if (percentage < 0.4) return "#ff4d4d";
    if (percentage < 0.7) return "#f2c94c";
    return "#6fcf97";
  };

  const renderStatBar = (statKey) => {
    const stat = baseStats[statKey];
    if (!stat) return null;

    const percentage = stat.min !== 0 ? stat.base / stat.min : 0;
    const barWidth = `${Math.min(percentage, 1) * 100}%`;

    return (
      <div
        key={statKey}
        style={{
          width: "100%",
          marginBottom: "12px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Stat Label */}
        <div
          style={{
            fontFamily: "'Fredoka One', cursive",
            fontSize: "20px",
            color: "#212121",
            fontWeight: "bold",
            marginBottom: "2px",
          }}
        >
          {statNames[statKey]}
        </div>

        {/* Stat Bar */}
        <div
          style={{
            width: "80%",
            height: "14px",
            backgroundColor: "#e0e0e0",
            borderRadius: "4px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: barWidth,
              height: "100%",
              backgroundColor: getBarColor(percentage),
              transition: "width 0.3s ease",
            }}
          />
        </div>

        {/* Under-bar Values */}
        <div
          style={{
            width: "80%",
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "'Fredoka One', cursive",
            fontSize: "13px",
            marginTop: "2px",
            color: "#212121",
          }}
        >
          <div>Base: {stat.base}</div>
          <div>Min: {stat.min} | Max: {stat.max}</div>
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        width: "100%",
        padding: "8px 12px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        fontFamily: "'Fredoka One', cursive",
        color: "#212121",
      }}
    >
      <h1
        style={{
          marginBottom: "12px",
          fontSize: "45px",
          marginTop: "10px",
          fontWeight: "bold",
        }}
      >
        Stats
      </h1>

      {Object.keys(statNames).map((key) => renderStatBar(key))}

      <div
        style={{
          marginTop: "10px",
          fontSize: "24px",
          fontWeight: "bold",
          color: "#212121",
        }}
      >
        Total: {baseStats.total}
      </div>
    </div>
  );
}
