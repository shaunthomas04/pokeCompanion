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
  Normal: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/normal.svg",
  Fire: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/fire.svg",
  Water: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/water.svg",
  Electric: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/electric.svg",
  Grass: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/grass.svg",
  Ice: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/ice.svg",
  Fighting: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/fighting.svg",
  Poison: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/poison.svg",
  Ground: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/ground.svg",
  Flying: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/flying.svg",
  Psychic: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/psychic.svg",
  Bug: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/bug.svg",
  Rock: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/rock.svg",
  Ghost: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/ghost.svg",
  Dragon: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/dragon.svg",
  Dark: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/dark.svg",
  Steel: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/steel.svg",
  Fairy: "https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/fairy.svg",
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
              position: "relative",
              width: "50px",
              height: "50px",
              backgroundColor: typeColors[type] || "#bbb",
              color: "#212121", // same as heading text color
              fontWeight: "bold",
              fontSize: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "6px",
              textAlign: "center",
              userSelect: "none",
              boxSizing: "border-box",
              padding: "4px"
            }}
          >
            {value}
            {typeIcons[type] && (
              <img
                src={typeIcons[type]}
                alt={`${type} icon`}
                style={{
                  position: "absolute",
                  bottom: "4px",
                  right: "2px",   
                  width: "10px",      
                  height: "10px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(255,255,255,0.8)",
                  padding: "2px",
                  boxSizing: "content-box",
                  pointerEvents: "none"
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
      <h1
        style={{
          margin: "10px 0",
          textAlign: "center",
          fontSize: "45px",
          fontFamily: "'Fredoka One', cursive",
          fontWeight: "900",
          color: "#212121"
        }}
      >
        DEFENSE
      </h1>

      {Object.entries(typeDefenses.abilities).map(([abilityKey, data]) => {
        const displayName =
          abilityKey === "static_ability"
            ? "Base"
            : abilityKey
                .replace(/_/g, " ")
                .replace(/\b\w/g, (c) => c.toUpperCase());

        return (
          <div key={abilityKey} style={{ width: "100%", marginBottom: "16px" }}>
            <h2
              style={{
                margin: "4px 0",
                textAlign: "center",
                fontFamily: "'Fredoka One', cursive",
                fontSize: "30px",
                color: "#212121"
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
