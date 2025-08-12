import React, { useState, useEffect, useRef } from "react";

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
  { key: "moves_learnt_by_level_up", label: "Level Up" },
  { key: "egg_moves", label: "Egg Moves" },
  { key: "moves_learnt_by_tm", label: "TM Moves" },
  { key: "moves_learnt_by_hm", label: "HM Moves" },
  { key: "move_tutor_moves", label: "Tutor Moves" },
  { key: "transfer_only_moves", label: "Transfer Moves" },
  { key: "event_moves", label: "Event Moves" },
  { key: "form_moves", label: "Form Moves" },
  { key: "special_moves", label: "Special Moves" },
  { key: "pre_evolution_moves", label: "Pre-Evolution Moves" },
  { key: "moves_learnt_on_evolution", label: "Evolution Moves" },
];

export default function MovesDisplay({
  pokemonJson,
  selectedCategory,
  setSelectedCategory,
}) {
  // const [selectedCategory, setSelectedCategory] = useState(null);
  const movesData = pokemonJson.movesLearnt || {};
  const containerRef = useRef(null);

  const availableCategories = moveCategories.filter(
    ({ key }) => Array.isArray(movesData[key]) && movesData[key].length > 0
  );

  // Scroll to top whenever selectedCategory changes
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [selectedCategory]);

  // Handle ESC key to clear selected category
  useEffect(() => {
    function handleEsc(e) {
      if (e.key === "Escape" && selectedCategory !== null) {
        setSelectedCategory(null);
      }
    }
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [selectedCategory]);

  function renderMove(move, idx) {
    if (typeof move === "string") {
      return (
        <li
          key={idx}
          style={{
            marginBottom: 12,
            padding: "12px",
            borderRadius: "8px",
            backgroundColor: "#f5f5f5",
            fontWeight: "bold",
          }}
        >
          {move}
        </li>
      );
    }

    return (
      <li
        key={idx}
        style={{
          marginBottom: "20px",
          padding: "16px",
          borderRadius: "10px",
          backgroundColor: "#f3f3f3",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          fontSize: "1rem",
          wordBreak: "break-word",
        }}
      >
        {/* Centered container for Type + Name */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "12px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "1px",
              width: "100%",
              maxWidth: "400px",
            }}
          >
            <div
              style={{
                backgroundColor: typeColors[move.type] || "#999",
                color: "#fff",
                padding: "6px 12px",
                borderRadius: "6px",
                fontWeight: "bold",
                minWidth: "70px",
                textAlign: "center",
                flexShrink: 0,
              }}
            >
              {move.type}
            </div>
            <div
              style={{
                fontSize: "1.3rem",
                fontWeight: "900",
                color: "#333",
                textAlign: "center",
                flexGrow: 1,
              }}
            >
              {move.move}
            </div>
          </div>
        </div>

        {/* Centered Column Details */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "left",
            gap: "6px",
          }}
        >
          {"level" in move && (
            <div>
              <strong>Level:</strong> {move.level}
            </div>
          )}
          {move.power != null && (
            <div>
              <strong>Power:</strong> {move.power}
            </div>
          )}
          {move.accuracy != null && (
            <div>
              <strong>Accuracy:</strong> {move.accuracy}
            </div>
          )}
          {"tm" in move && (
            <div>
              <strong>TM:</strong> {move.tm}
            </div>
          )}
          {"hm" in move && (
            <div>
              <strong>HM:</strong> {move.hm}
            </div>
          )}
          {move.category && (
            <div>
              <strong>Category:</strong> {move.category}
            </div>
          )}
        </div>
      </li>
    );
  }

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        overflow: "auto",
        padding: "10px",
        fontFamily: "'Fredoka One', cursive",
        color: "#212121",
        scrollbarWidth: "none",
      }}
    >
      <style>{`
        div::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      {!selectedCategory && (
        <>
          <h1
            style={{
              textAlign: "center",
              fontSize: "40px",
              fontWeight: "900",
              marginTop: "0",
              marginBottom: "20px",
              userSelect: "none",
            }}
          >
            MOVES
          </h1>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "12px",
            }}
          >
            {availableCategories.length > 0 ? (
              availableCategories.map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setSelectedCategory(key)}
                  style={{
                    width: "200px",
                    height: "48px",
                    backgroundColor: "#555",
                    borderRadius: "8px",
                    color: "#fff",
                    fontSize: "1rem",
                    fontWeight: "bold",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    boxShadow: "0 2px 4px rgba(0,0,0,0.3)",
                    border: "none",
                    userSelect: "none",
                    transition: "background-color 0.3s",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#777")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "#555")
                  }
                >
                  {label}
                </button>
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
              fontWeight: "bold",
              fontSize: "28px",
              userSelect: "none",
              textTransform: "uppercase",
              textAlign: "center",
              margin: "10px 0 20px 0",
            }}
          >
            {moveCategories.find((c) => c.key === selectedCategory)?.label ||
              selectedCategory}
          </div>

          <ul
            style={{
              margin: 0,
              padding: "0 5px",
              fontSize: "1.1rem",
              lineHeight: "1.5rem",
              listStyle: "none",
            }}
          >
            {movesData[selectedCategory].map((move, idx) =>
              renderMove(move, idx)
            )}
          </ul>
        </>
      )}
    </div>
  );
}
