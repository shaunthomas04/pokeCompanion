import React, { useEffect, useRef } from "react";

export default function EntriesDisplay({
  pokemonJson,
  selectedCategory,
  setSelectedCategory,
}) {
  const entries = pokemonJson.pokedexEntries || {};
  const containerRef = useRef(null);

  console.log(entries);
  const gameColors = {
    red: "#FF0000",
    blue: "#3B4CCA",
    yellow: "#FFDE00",
    gold: "#FFD700",
    silver: "#C0C0C0",
    crystal: "#00FFFF",
    ruby: "#E0115F",
    sapphire: "#0F52BA",
    emerald: "#50C878",
    firered: "#FF4500",
    leafgreen: "#32CD32",
    diamond: "#B9F2FF",
    pearl: "#E6E6FA",
    platinum: "#E5E4E2",
    heartgold: "#FFA500",
    soulsilver: "#A9A9A9",
    black: "#000000",
    white: "#FFFFFF",
    "black 2": "#111111",
    "white 2": "#F0F0F0",
    x: "#FF69B4",
    y: "#8A2BE2",
    "omega ruby": "#B22222",
    "alpha sapphire": "#4682B4",
    sun: "#FFD700",
    moon: "#DDA0DD",
    "ultra sun": "#FFA07A",
    "ultra moon": "#9370DB",
    "let's go pikachu": "#FFDDC1",
    "let's go eevee": "#FFE4B5",
    sword: "#C0C0C0",
    shield: "#00008B",
    "brilliant diamond": "#B9F2FF",
    "shining pearl": "#E6E6FA",
    "legends: arceus": "#8B4513",
    scarlet: "#FF6347",
    violet: "#8A2BE2",
    "the isle of armor": "#7BA05B",
    "the teal mask": "#008080",
  };

  const getBgColor = (name) => gameColors[name.toLowerCase()] || "#dbdbdb";
  const getTextColor = (name) =>
    ["white", "white 2"].includes(name.toLowerCase()) ? "#000" : "#fff";

  useEffect(() => {
    function handleEsc(e) {
      if (e.key === "Escape" && selectedCategory !== null) {
        setSelectedCategory(null);
      }
    }
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [selectedCategory]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [selectedCategory]);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100%",
        overflowY: "auto",
        padding: "10px",
        boxSizing: "border-box",
        fontFamily: "'Fredoka One', cursive",
        color: "#212121",
        scrollbarWidth: "none", // Firefox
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
              marginBottom: "15px",
              color: "#212121",
            }}
          >
            ENTRIES
          </h1>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: "100%",
            }}
          >
            {Object.entries(entries).map(([key]) => (
              <div
                key={key}
                onClick={() => setSelectedCategory(key)}
                style={{
                  width: "140px",
                  height: "36px",
                  marginBottom: "15px",
                  background: getBgColor(
                    key.replaceAll("-", " ").toLowerCase()
                  ),
                  border: "1px solid rgba(0, 0, 0, 0.2)",
                  borderRadius: "6px",
                  color: getTextColor(key.replaceAll("-", " ").toLowerCase()),
                  fontSize: "0.85rem",
                  fontWeight: "bold",
                  lineHeight: "1.5rem",
                  textAlign: "center",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                  textShadow: "1px 1px 2px rgba(0, 0, 0, 0.7)",
                  userSelect: "none",
                }}
              >
                {key.replaceAll("-", " ").toLowerCase()}
              </div>
            ))}
          </div>
        </>
      )}

      {selectedCategory && (
        <>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginTop: 10,
              marginBottom: 20,
            }}
          >
            <div
              style={{
                minWidth: "160px",
                height: "40px",
                background: getBgColor(selectedCategory),
                border: "1px solid rgba(0, 0, 0, 0.2)",
                borderRadius: "6px",
                color: getTextColor(selectedCategory),
                fontSize: "1.25rem",
                fontWeight: "bold",
                lineHeight: "2rem",
                textAlign: "center",
                textTransform: "uppercase",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                userSelect: "none",
                padding: "0 10px",
              }}
            >
              {selectedCategory}
            </div>
          </div>

          <div
            style={{
              maxWidth: "600px",
              margin: "0 auto",
              padding: "0 5px",
              fontSize: "1.1rem",
              lineHeight: "1.6rem",
              textAlign: "center",
              userSelect: "text",
              height: "140px",
              marginBottom: "20px",
              overflowY: "auto",
            }}
          >
            {Array.isArray(entries[selectedCategory]) ? (
              (() => {
                // Group entries by variant name (extracted from parentheses)
                const groups = {};

                entries[selectedCategory].forEach((text) => {
                  const variantMatch = text.match(/\(([^)]+)\)$/); // match text inside last ()
                  const variant = variantMatch ? variantMatch[1] : null;
                  const cleanText = variantMatch
                    ? text.replace(/\s*\([^)]+\)$/, "")
                    : text;

                  if (!groups[variant || ""]) groups[variant || ""] = [];
                  groups[variant || ""].push(cleanText);
                });

                return Object.entries(groups).map(([variant, texts], i) => (
                  <div
                    key={i}
                    style={{ marginBottom: "20px", textAlign: "center" }}
                  >
                    {variant && (
                      <h3
                        style={{
                          marginBottom: "12px",
                          fontWeight: "bold",
                          textTransform: "capitalize",
                          color: "#444",
                        }}
                      >
                        {variant}
                      </h3>
                    )}
                    {texts.map((text, idx) => (
                      <p
                        key={idx}
                        style={{ marginBottom: "8px", textAlign: "center" }}
                      >
                        {text}
                      </p>
                    ))}
                  </div>
                ));
              })()
            ) : (
              <p>{entries[selectedCategory]}</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
