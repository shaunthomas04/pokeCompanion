import React from "react";

export default function GeneralInfoDisplay({ pokemonJson }) {
  const {
    name,
    description = "",
    pokemonData = {},
  } = pokemonJson;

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
          marginBottom: 12,
          userSelect: "none",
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
              marginLeft: 10,
              userSelect: "none",
            }}
          >
            #{nationalNumber}
          </span>
        )}
      </div>

      {/* Artwork */}
      {url && (
        <img
          src={url}
          alt={`${name} artwork`}
          style={{
            width: 180,
            height: 180,
            objectFit: "contain",
            marginBottom: 20,
            borderRadius: 12,
            border: "1px solid #ccc",
            backgroundColor: "#fafafa",
          }}
          draggable={false}
        />
      )}

      {/* Info Section */}
      <div
        style={{
          width: "100%",
          maxWidth: 340,
          marginBottom: 16,
          userSelect: "none",
          fontSize: "16px",
          lineHeight: 1.6,
        }}
      >
        {type.length > 0 && (
          <div style={{ marginBottom: 10 }}>
            <strong>Type:</strong> {type.join(" · ")}
          </div>
        )}
        {species && (
          <div style={{ marginBottom: 10 }}>
            <strong>Species:</strong> {species}
          </div>
        )}
        {height && (
          <div style={{ marginBottom: 10 }}>
            <strong>Height:</strong> {height}
          </div>
        )}
        {weight && (
          <div style={{ marginBottom: 10 }}>
            <strong>Weight:</strong> {weight}
          </div>
        )}
        {abilities.length > 0 && (
          <div style={{ marginBottom: 10 }}>
            <strong>Abilities:</strong>
            <ul style={{ marginTop: 6, paddingLeft: 20 }}>
              {abilities.map(({ name, hidden }, i) => (
                <li key={i}>
                  {name} {hidden ? "(hidden ability)" : ""}
                </li>
              ))}
            </ul>
          </div>
        )}
        {localNumbers && Object.keys(localNumbers).length > 0 && (
          <div style={{ fontSize: "14px", color: "#444", marginBottom: 10 }}>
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
          maxWidth: 340,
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
