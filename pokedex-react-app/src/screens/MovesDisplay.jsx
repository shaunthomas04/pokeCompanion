import React, { useState } from "react";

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

const moveCategories = [
  { key: "levelUp", label: "Level Up" },
  { key: "eggMoves", label: "Egg Moves" },
  { key: "tmMoves", label: "TM Moves" },
  { key: "hmMoves", label: "HM Moves" },
  { key: "tutorMoves", label: "Tutor Moves" },
  { key: "transferMoves", label: "Transfer Moves" },
  { key: "eventMoves", label: "Event Moves" },
  { key: "formMoves", label: "Form Moves" },
  { key: "specialMoves", label: "Special Moves" },
];

export default function MovesDisplay({ pokemonJson }) {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const movesData = pokemonJson.movesLearnt || {};

  const availableCategories = moveCategories.filter(
    ({ key }) => Array.isArray(movesData[key]) && movesData[key].length > 0
  );

  const handleBack = () => setSelectedCategory(null);

  function renderMove(move, idx) {
    if (typeof move === "string") {
      // Egg moves
      return (
        <li key={idx} style={{ marginBottom: 6, wordBreak: "break-word" }}>
          {move}
        </li>
      );
    }

    return (
      <li
        key={idx}
        style={{
          marginBottom: 8,
          display: "flex",
          gap: 12,
          flexWrap: "wrap",
          alignItems: "center",
          wordBreak: "break-word",
        }}
      >
        <div
          style={{
            backgroundColor: typeColors[move.type] || "#999",
            color: "#fff",
            padding: "2px 8px",
            borderRadius: 6,
            fontWeight: "bold",
            minWidth: 70,
            textAlign: "center",
            fontSize: "0.9rem",
            userSelect: "none",
          }}
        >
          {move.type}
        </div>

        <div style={{ fontWeight: "bold", flexGrow: 1 }}>{move.move}</div>

        {"level" in move && <div><strong>Lvl:</strong> {move.level}</div>}
        {"tm" in move && <div><strong>TM:</strong> {move.tm}</div>}
        {"hm" in move && <div><strong>HM:</strong> {move.hm}</div>}

        <div>
          <strong>Pow:</strong>{" "}
          {move.power != null ? move.power : "-"}
        </div>

        <div>
          <strong>Acc:</strong>{" "}
          {move.accuracy != null ? move.accuracy : "-"}
        </div>

        {move.category && (
          <div>
            <strong>Cat:</strong> {move.category}
          </div>
        )}
      </li>
    );
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",      // fill the screen container height
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        padding: "10px",
        fontFamily: "'Fredoka One', cursive",
        color: "#212121",
      }}
    >
      {!selectedCategory && (
        <>
          <h1
            style={{
              textAlign: "center",
              fontSize: "38px",
              fontWeight: "900",
              marginTop: "0",
              marginBottom: "15px",
              userSelect: "none",
            }}
          >
            MOVE CATEGORIES
          </h1>

          <div
            style={{
              flexGrow: 1,
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "10px",
            }}
          >
            {availableCategories.length > 0 ? (
              availableCategories.map(({ key, label }) => (
                <div
                  key={key}
                  onClick={() => setSelectedCategory(key)}
                  style={{
                    width: "140px",
                    height: "36px",
                    backgroundColor: "#555",
                    borderRadius: "6px",
                    color: "#fff",
                    fontSize: "0.85rem",
                    fontWeight: "bold",
                    lineHeight: "1.5rem",
                    textAlign: "center",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                    userSelect: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "background-color 0.3s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#777")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "#555")
                  }
                >
                  {label}
                </div>
              ))
            ) : (
              <div style={{ color: "#666", fontStyle: "italic" }}>
                No moves data available.
              </div>
            )}
          </div>
        </>
      )}

      {selectedCategory && (
        <>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 15,
            }}
          >
            <button
              onClick={handleBack}
              aria-label="Go back"
              style={{
                backgroundColor: "#555",
                color: "#fff",
                border: "none",
                padding: "10px",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "16px",
                boxShadow: "0 2px 5px rgba(0,0,0,0.3)",
                userSelect: "none",
                width: "40px",
                height: "40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "background-color 0.3s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#777")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#555")}
            >
              ←
            </button>
            <div
              style={{
                fontWeight: "bold",
                fontSize: "1.5rem",
                userSelect: "none",
                textTransform: "uppercase",
              }}
            >
              {moveCategories.find((c) => c.key === selectedCategory)?.label ||
                selectedCategory}
            </div>
          </div>

          <ul
            style={{
              flexGrow: 1,
              overflowY: "auto",
              margin: 0,
              padding: "0 5px",
              fontSize: "1.1rem",
              lineHeight: "1.5rem",
              listStyle: "none",
            }}
          >
            {movesData[selectedCategory].map((move, idx) => renderMove(move, idx))}
          </ul>
        </>
      )}
    </div>
  );
}
