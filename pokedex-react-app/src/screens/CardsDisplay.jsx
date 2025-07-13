import { useEffect, useRef } from "react";

const typeColors = {
  // Standard TCG types
  Colorless: "#A8A77A",
  Fire: "#EE8130",
  Water: "#6390F0",
  Lightning: "#F7D02C",   // TCG Electric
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
  Darkness: "#705746",    // TCG Dark
  Metal: "#B7B7CE",       // TCG Steel
  Fairy: "#D685AD",

  // Aliases / alternative names to unify with above
  Normal: "#A8A77A",      // treated same as Colorless/Normal
  Electric: "#F7D02C",    // alias for Lightning
  Dark: "#705746",        // alias for Darkness
  Steel: "#B7B7CE",       // alias for Metal
  Leaf: "#7AC74C",        // old alias for Grass
};


export default function CardsDisplay({ pokemonJson, currentCardIndex }) {
  const card = pokemonJson.cards[currentCardIndex];
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [card]);

  const getAttackType = (cost = []) => {
    const filtered = cost.filter((c) => c !== "Colorless");
    return filtered.length > 0 ? filtered[0] : "Colorless";
  };

  const getCostCounts = (costArray = []) => {
    return costArray.reduce((acc, type) => {
      acc[type] = (acc[type] || 0) + 1;
      return acc;
    }, {});
  };

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100%",
        overflowY: "auto",
        fontFamily: "'Fredoka One', cursive",
        color: "#212121",
        padding: "10px",
        boxSizing: "border-box",
        scrollbarWidth: "none",
      }}
    >
      <style>{`
        div::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      {/* Card Image */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <a
          href={card.market.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: "block" }}
        >
          <img
            src={card.imageUrl}
            alt={card.name}
            style={{
              height: "255px",
              width: "215px",
              cursor: "pointer",
            }}
          />
        </a>
      </div>

      {/* Game Info Section */}
      <div
        style={{
          marginTop: "16px",
          padding: "16px",
          borderRadius: "10px",
          backgroundColor: "#e0f5ff",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        <div
          style={{
            fontSize: "18px",
            fontWeight: "900",
            marginBottom: "12px",
            textAlign: "center",
          }}
        >
          Game Info
        </div>

        {/* HP and Types */}
        <div style={{ marginBottom: "8px", textAlign: "center" }}>
          <strong>HP:</strong> {card.hp}
          <span style={{ marginLeft: "10px" }}>
            <strong>Type:</strong>{" "}
            {card.types.map((type) => (
              <span
                key={type}
                style={{
                  backgroundColor: typeColors[type] || "#999",
                  color: "#fff",
                  borderRadius: "6px",
                  padding: "3px 10px",
                  marginLeft: "6px",
                  fontWeight: "bold",
                  fontSize: "12px",
                  display: "inline-block",
                  minWidth: "50px",
                  userSelect: "none",
                  textAlign: "center",
                }}
              >
                {type}
              </span>
            ))}
          </span>
        </div>

        {/* Subtypes */}
        <div style={{ marginBottom: "8px", textAlign: "center" }}>
          <strong>Subtype:</strong> {card.subtypes.join(", ")}
        </div>

        {/* Weakness */}
        {card.weaknesses?.length > 0 && (
          <div style={{ marginBottom: "8px", textAlign: "center" }}>
            <strong>Weakness:</strong>{" "}
            {card.weaknesses.map((w, i) => (
              <span
                key={i}
                style={{
                  backgroundColor: typeColors[w.type] || "#999",
                  color: "#fff",
                  borderRadius: "6px",
                  padding: "3px 10px",
                  marginLeft: "6px",
                  fontWeight: "bold",
                  fontSize: "12px",
                  display: "inline-block",
                  userSelect: "none",
                  textAlign: "center",
                }}
              >
                {w.type} ×{w.value}
              </span>
            ))}
          </div>
        )}

        {/* Retreat Cost */}
        {card.retreatCost?.length > 0 && (
          <div style={{ marginBottom: "16px", textAlign: "center" }}>
            <strong>Retreat Cost:</strong>{" "}
            {card.retreatCost.map((type, i) => (
              <span
                key={i}
                style={{
                  backgroundColor: typeColors[type] || "#999",
                  color: "#fff",
                  borderRadius: "6px",
                  padding: "3px 10px",
                  marginLeft: "6px",
                  fontWeight: "bold",
                  fontSize: "12px",
                  display: "inline-block",
                  userSelect: "none",
                  textAlign: "center",
                }}
              >
                {type}
              </span>
            ))}
          </div>
        )}

        {/* Attacks */}
        {card.attacks.map((attack, i) => {
          const attackType = getAttackType(attack.cost);
          const costCounts = getCostCounts(attack.cost || []);
          return (
            <div
              key={i}
              style={{
                marginBottom: "16px",
                padding: "16px",
                borderRadius: "10px",
                backgroundColor: "#f3f3f3",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                textAlign: "left",
              }}
            >
              {/* Type + Name */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "10px",
                }}
              >
                <div
                  style={{
                    backgroundColor: typeColors[attackType] || "#999",
                    color: "#fff",
                    padding: "6px 10px",
                    borderRadius: "6px",
                    fontWeight: "bold",
                    fontSize: "12px",
                    minWidth: "7px",
                    textAlign: "center",
                    flexShrink: 0,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {attackType}
                </div>
                <div
                  style={{
                    fontSize: "16px",
                    fontWeight: "900",
                    color: "#333",
                    flexGrow: 1,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                  title={attack.name}
                >
                  {attack.name}
                </div>
              </div>

              {/* Description */}
              <div style={{ fontSize: "0.95rem", marginBottom: "10px" }}>
                {attack.text}
              </div>

              {/* Damage & Cost (stacked vertically) */}
              <div style={{ fontSize: "0.95rem" }}>
                <div style={{ marginBottom: "6px" }}>
                  <strong>Damage:</strong> {attack.damage || "-"}
                </div>
                <div style={{ display: "flex", alignItems: "center" }}>
                  <strong style={{ marginRight: "6px" }}>Cost:</strong>
                  {Object.entries(costCounts).map(([type, count], i) => (
                    <span
                      key={i}
                      style={{
                        backgroundColor: typeColors[type] || "#999",
                        color: "#fff",
                        borderRadius: "6px",
                        padding: "3px 10px",
                        marginLeft: "4px",
                        fontWeight: "bold",
                        fontSize: type.length > 7 ? "10px" : "12px",
                        minWidth: "65px",
                        textAlign: "center",
                        userSelect: "none",
                      }}
                    >
                      {count}x {type}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Collector Info Section */}
      <div
        style={{
          marginTop: "16px",
          padding: "16px",
          borderRadius: "10px",
          backgroundColor: "#e0f5ff",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        <div
          style={{
            fontSize: "18px",
            fontWeight: "900",
            marginBottom: "12px",
            textAlign: "center",
          }}
        >
          Collector Info
        </div>
        <div>
          <strong>Set:</strong> {card.set.name}
        </div>
        <div>
          <strong>Series:</strong> {card.set.series}
        </div>
        <div>
          <strong>Release Date:</strong> {card.set.releaseDate}
        </div>
        <div>
          <strong>Artist:</strong> {card.artist}
        </div>
        <div style={{ marginTop: "8px", fontStyle: "italic" }}>
          {card.flavorText}
        </div>
      </div>
    </div>
  );
}
