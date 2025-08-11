import React from "react";

export default function GeneralInfoDisplay({ pokemonJson }) {
  const { name, description = "", pokemonData = {} } = pokemonJson;

  const {
    nationalNumber,
    url,
    type = [],
    species,
    height,
    weight,
    abilities = [],
    localNumbers = {},
  } = pokemonData;

  return (
    <div
      style={{
        padding: 16,
        boxSizing: "border-box",
        fontFamily: "'Fredoka One', cursive",
        height: "100%",
        overflowY: "auto",
        color: "#212121",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        scrollbarWidth: "none",
        msOverflowStyle: "none",
      }}
    >
      {/* Name + National Number */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: 16,
          userSelect: "none",
          gap: 10,
        }}
      >
        <h1
          style={{
            fontSize: "35px",
            margin: 0,
            fontWeight: "bold",
          }}
        >
          {name}
        </h1>
        {nationalNumber && (
          <span
            style={{
              fontSize: "18px",
              color: "#666",
              userSelect: "none",
              fontWeight: "600",
            }}
          >
            #{nationalNumber}
          </span>
        )}
      </div>

      {/* Artwork container (styled like sprite box) */}
      {url && (
        <div
          style={{
            width: "180px",
            height: "180px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            border: "3px solid #999",
            borderRadius: "12px",
            backgroundColor: "#ffffffff",
            marginBottom: 24,
            flexShrink: 0,
          }}
        >
          <img
            src={url}
            alt={`${name} artwork`}
            style={{
              width: "90%",
              height: "90%",
              objectFit: "contain",
              display: "block",
              userSelect: "none",
            }}
            draggable={false}
          />
        </div>
      )}

      {/* Info Section */}
      <div
        style={{
          width: "100%",
          maxWidth: 360,
          marginBottom: 24,
          userSelect: "none",
          fontSize: "16px",
          lineHeight: 1.6,
          color: "#333",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {type.length > 0 && (
          <div>
            <strong>Type:</strong> {type.join(" · ")}
          </div>
        )}
        {species && (
          <div>
            <strong>Species:</strong> {species}
          </div>
        )}
        {height && (
          <div>
            <strong>Height:</strong> {height}
          </div>
        )}
        {weight && (
          <div>
            <strong>Weight:</strong> {weight}
          </div>
        )}
        {abilities.length > 0 && (
          <div>
            <strong>Abilities:</strong>
            <ul
              style={{
                marginTop: 6,
                paddingLeft: 20,
                color: "#555",
                fontWeight: "500",
              }}
            >
              {abilities.map(({ name, hidden }, i) => (
                <li key={i}>
                  {name} {hidden ? "(hidden ability)" : ""}
                </li>
              ))}
            </ul>
          </div>
        )}
        {localNumbers && Object.keys(localNumbers).length > 0 && (
          <div style={{ fontSize: "14px", color: "#666" }}>
            <strong>Local Dex Numbers:</strong>
            <ul style={{ marginTop: 6, paddingLeft: 20 }}>
              {Object.entries(localNumbers).map(([game, number], i) => (
                <li key={i}>
                  {game}: {number}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Description */}
      <div
        style={{
          maxWidth: 360,
          fontSize: "14px",
          lineHeight: 1.5,
          color: "#444",
          whiteSpace: "pre-wrap",
          textAlign: "left",
          userSelect: "text",
        }}
      >
        {description}
      </div>
    </div>
  );
}
