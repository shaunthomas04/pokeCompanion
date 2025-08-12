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

const typeIcons = {
  Normal:
    "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/normal.svg",
  Fire: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/fire.svg",
  Water:
    "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/water.svg",
  Electric:
    "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/electric.svg",
  Grass:
    "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/grass.svg",
  Ice: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/ice.svg",
  Fighting:
    "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/fighting.svg",
  Poison:
    "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/poison.svg",
  Ground:
    "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/ground.svg",
  Flying:
    "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/flying.svg",
  Psychic:
    "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/psychic.svg",
  Bug: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/bug.svg",
  Rock: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/rock.svg",
  Ghost:
    "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/ghost.svg",
  Dragon:
    "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/dragon.svg",
  Dark: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/dark.svg",
  Steel:
    "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/steel.svg",
  Fairy:
    "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/fairy.svg",
};

export default function EffectivenessDisplay({ pokemonJson }) {
  const { typeDefenses } = pokemonJson || {};

  if (!typeDefenses || !typeDefenses.abilities) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          fontFamily: "'Fredoka One', cursive",
          color: "#666",
          fontSize: "16px",
        }}
      >
        No effectiveness data available
      </div>
    );
  }

  const getEffectivenessLabel = (value) => {
    if (value === "0") return "0×";
    if (value === "0.25") return "¼×";
    if (value === "0.5") return "½×";
    if (value === "1") return "1×";
    if (value === "2") return "2×";
    if (value === "4") return "4×";
    return value + "×";
  };

  const renderGrid = (effectiveness) => {
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(45px, 1fr))",
          gap: "6px",
          margin: "10px 0",
          width: "100%",
        }}
      >
        {Object.entries(effectiveness).map(([type, value]) => (
          <div
            key={type}
            title={`${type}: ${getEffectivenessLabel(value)} damage`}
            style={{
              position: "relative",
              width: "47px",
              height: "47px",
              backgroundColor: typeColors[type] || "#bbb",
              color: "#212121",
              fontWeight: "bold",
              fontSize: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "8px",
              textAlign: "center",
              userSelect: "none",
              boxSizing: "border-box",
              boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
            }}
          >
            {getEffectivenessLabel(value)}
            {typeIcons[type] && (
              <img
                src={typeIcons[type]}
                alt={`${type} icon`}
                style={{
                  position: "absolute",
                  bottom: "2px",
                  right: "2px",
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  padding: "1px",
                  boxSizing: "content-box",
                  pointerEvents: "none",
                }}
              />
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div
      style={{
        padding: "16px",
        boxSizing: "border-box",
        fontFamily: "'Fredoka One', cursive",
        height: "100%",
        // overflowY: "auto",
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
      {Object.entries(typeDefenses.abilities).map(([abilityKey, data]) => {
        const displayName =
          abilityKey === "static_ability"
            ? "Base Defense"
            : abilityKey
                .replace(/_/g, " ")
                .replace(/\b\w/g, (c) => c.toUpperCase());

        return (
          <div key={abilityKey} style={{ width: "100%", marginBottom: "24px" }}>
            <h2
              style={{
                margin: "0 0 8px 0",
                textAlign: "center",
                fontFamily: "'Fredoka One', cursive",
                fontSize: "24px",
                color: "#212121",
                fontWeight: "bold",
              }}
            >
              {displayName}
            </h2>
            {renderGrid(data.type_effectiveness)}
          </div>
        );
      })}
    </div>
  );
}
