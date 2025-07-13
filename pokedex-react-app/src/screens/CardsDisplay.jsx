import React, { useEffect, useRef } from "react";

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
  Colorless: "#A8A77A",
  Lightning: "#F7D02C",
};

export default function CardsDisplay({ pokemonJson, currentCardIndex }) {
  const card = pokemonJson.cards[currentCardIndex];
  const containerRef = useRef(null);

  // Scroll to top on mount and whenever currentCardIndex changes
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [currentCardIndex]);

  const getAttackType = (cost) => cost?.[0] || "Colorless";

  const getCostCounts = (costArray) => {
    return costArray.reduce((acc, type) => {
      acc[type] = (acc[type] || 0) + 1;
      return acc;
    }, {});
  };

  const getFontSizeForType = (type) => {
    if (type.length <= 6) return "14px";
    if (type.length <= 9) return "12px";
    return "10px";
  };
return (
  <div
    ref={containerRef}
    style={{
      width: "100%",
      height: "100%",
      overflowY: "auto",
      scrollbarWidth: "none",       // Firefox
      msOverflowStyle: "none",      // IE 10+
      fontFamily: "'Fredoka One', cursive",
      color: "#212121",
      padding: "10px",
      boxSizing: "border-box",
    }}
  >
    <style>{`
      div::-webkit-scrollbar {
        display: none;
      }
    `}</style>
    
      {/* Card Image */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <a
          href={card.market.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: "block" }}
        >
          <img
            src={card.imageUrl}
            alt={card.name}
            style={{ height: "255px", width: "210px", cursor: "pointer" }}
          />
        </a>
      </div>

      {/* Game Info */}
      <div style={{ marginTop: "10px", fontSize: "14px", textAlign: "center" }}>
        {/* HP and Types */}
        <div style={{ marginBottom: "8px" }}>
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
                }}
              >
                {type}
              </span>
            ))}
          </span>
        </div>

        {/* Subtypes */}
        <div style={{ marginBottom: "12px", fontWeight: "600" }}>
          <strong>Subtype:</strong> {card.subtypes.join(", ")}
        </div>

        {/* Attacks Section */}
        <div>
          <strong
            style={{
              fontSize: "20px",
              userSelect: "none",
              marginBottom: "12px",
              display: "block",
            }}
          >
            Attacks
          </strong>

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
                {/* Attack name + type */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "8px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "18px",
                      fontWeight: "900",
                      color: "#333",
                      userSelect: "none",
                    }}
                  >
                    {attack.name}
                  </span>

                  <span
                    style={{
                      backgroundColor: typeColors[attackType] || "#999",
                      color: "#fff",
                      borderRadius: "8px",
                      padding: "6px 14px",
                      fontWeight: "bold",
                      fontSize: "14px",
                      minWidth: "80px",
                      textAlign: "center",
                      userSelect: "none",
                    }}
                  >
                    {attackType}
                  </span>
                </div>

                {/* Description */}
                <p
                  style={{
                    marginTop: "4px",
                    marginBottom: "12px",
                    fontSize: "14px",
                    color: "#444",
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {attack.text}
                </p>

                {/* Damage on left and Cost badges on right */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "10px",
                    fontWeight: "700",
                    fontSize: "14px",
                    color: "#333",
                    userSelect: "none",
                  }}
                >
                  {/* Damage */}
                  <div>Damage: {attack.damage ? attack.damage : "-"}</div>

                  {/* Cost label + badges */}
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <div style={{ fontWeight: "700", userSelect: "none" }}>Cost:</div>
                    {Object.entries(costCounts).map(([type, count]) => (
                      <span
                        key={type}
                        style={{
                          backgroundColor: typeColors[type] || "#999",
                          color: "#fff",
                          borderRadius: "8px",
                          fontWeight: "bold",
                          userSelect: "none",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          width: "60px",
                          height: "28px",
                          padding: "0 8px",
                          fontSize:
                            type.length <= 6
                              ? "14px"
                              : type.length <= 9
                              ? "12px"
                              : "10px",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                        title={`${count}x ${type} energy`}
                      >
                        {count > 1 ? `${count}x ` : ""}
                        {type}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Weakness */}
        {card.weaknesses?.length > 0 && (
          <div style={{ marginTop: "16px" }}>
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
                }}
              >
                {w.type} ×{w.value}
              </span>
            ))}
          </div>
        )}

        {/* Retreat Cost */}
        {card.retreatCost?.length > 0 && (
          <div style={{ marginTop: "12px" }}>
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
                }}
              >
                {type}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Collector Info Section */}
        <div
        style={{
            marginTop: "20px",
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
            marginBottom: "10px",
            textAlign: "center",
            }}
        >
            Collector Info
        </div>

        <div style={{ marginBottom: "6px" }}>
            <strong>Set:</strong> {card.set.name}
        </div>

        <div style={{ marginBottom: "6px" }}>
            <strong>Series:</strong> {card.set.series}
        </div>

        <div style={{ marginBottom: "6px" }}>
            <strong>Release Date:</strong> {card.set.releaseDate}
        </div>

        <div style={{ marginBottom: "10px" }}>
            <strong>Artist:</strong> {card.artist}
        </div>

        {card.flavorText && (
            <div
            style={{
                fontStyle: "italic",
                color: "#333",
                backgroundColor: "#fefefe",
                padding: "10px",
                borderRadius: "6px",
                fontSize: "14px",
                lineHeight: "1.4",
                boxShadow: "inset 0 0 3px rgba(0,0,0,0.05)",
            }}
            >
            “{card.flavorText}”
            </div>
        )}
        </div>
    </div>
  );
}
