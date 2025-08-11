import React from "react";

const MAX_STAT = 255;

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

export default function StatsDisplay({ pokemonJson }) {
  const baseStats = pokemonJson.baseStats || {};

  const renderStatBar = (statKey) => {
    const stat = baseStats[statKey];
    if (!stat) return null;

    const percentage = stat.base / MAX_STAT;
    const barWidth = `${Math.min(percentage, 1) * 100}%`;

    return (
      <div
        key={statKey}
        style={{
          width: "100%",
          marginBottom: 14,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          userSelect: "none",
        }}
        aria-label={`${statNames[statKey]} base stat is ${stat.base}`}
      >
        {/* Stat Label */}
        <div
          style={{
            fontFamily: "'Fredoka One', cursive",
            fontSize: 16,
            color: "#212121",
            fontWeight: "700",
            marginBottom: 6,
            textTransform: "capitalize",
            alignSelf: "flex-start",
          }}
        >
          {statNames[statKey]}
        </div>

        {/* Stat Bar Container */}
        <div
          style={{
            width: "100%",
            height: 14,
            backgroundColor: "#e0e0e0",
            borderRadius: 8,
            overflow: "hidden",
            boxShadow: "inset 0 1px 3px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{
              width: barWidth,
              height: "100%",
              backgroundColor: getBarColor(percentage),
              transition: "width 0.3s ease",
              borderRadius: "8px 0 0 8px",
            }}
          />
        </div>

        {/* Stat Base and Max Values */}
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "'Fredoka One', cursive",
            fontSize: 12,
            marginTop: 4,
            color: "#212121",
            fontWeight: "600",
          }}
        >
          <span>Current: {stat.base}</span>
          <span>Max: {stat.max ?? MAX_STAT}</span>
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        width: "16rem", // slightly wider container
        maxHeight: "100%",
        padding: 16,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        fontFamily: "'Fredoka One', cursive",
        color: "#212121",
        backgroundColor: "#fff",
        borderRadius: 14,
        overflowY: "auto",
        scrollbarWidth: "none", // Firefox
        msOverflowStyle: "none", // IE 10+
        margin: "auto", // centers horizontally & vertically in flex parent if parent uses flex
      }}
      className="stats-container"
    >
      {/* Header */}
      <h1
        style={{
          fontSize: 36,
          fontWeight: "900",
          marginBottom: 18,
          color: "#212121",
          userSelect: "none",
          marginTop: 0,
        }}
      >
        Stats
      </h1>

      {/* Render all stats */}
      {Object.keys(statNames).map(renderStatBar)}

      {/* Total stat */}
      <div
        style={{
          marginTop: 16,
          fontSize: 18,
          fontWeight: "700",
          color: "#212121",
          userSelect: "none",
          width: "100%",
          textAlign: "center",
        }}
      >
        Total: {baseStats.total ?? "N/A"}
      </div>

      {/* Hide scrollbar for Webkit */}
      <style>{`
        .stats-container::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
