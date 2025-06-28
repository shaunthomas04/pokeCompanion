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
        padding: 12,
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif",
        height: "100%",
        overflowY: "auto",
        color: "#222",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        scrollbarWidth: "none", // Firefox hide scrollbar
        msOverflowStyle: "none", // IE 10+
      }}
      // Note: WebKit scrollbar hiding requires CSS outside inline styles
    >
      {/* Name + National Number above image */}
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
            fontSize: 26,
            margin: 0,
          }}
        >
          {name}
        </h1>
        {nationalNumber && (
          <span
            style={{
              fontSize: 16,
              color: "#666",
              marginLeft: 8,
              userSelect: "none",
            }}
          >
            #{nationalNumber}
          </span>
        )}
      </div>

      {/* Splash Image */}
      {url && (
        <img
          src={url}
          alt={`${name} artwork`}
          style={{
            width: 160,
            height: 160,
            objectFit: "contain",
            marginBottom: 16,
            borderRadius: 8,
            border: "1px solid #ccc",
            backgroundColor: "#fafafa",
          }}
          draggable={false}
        />
      )}

      {/* Basic Info */}
      <div
        style={{
          width: "100%",
          maxWidth: 320,
          marginBottom: 16,
          userSelect: "none",
        }}
      >
        {type.length > 0 && (
          <div style={{ fontSize: 16, marginBottom: 6 }}>
            <strong>Type:</strong> {type.join(" · ")}
          </div>
        )}
        {species && (
          <div style={{ fontSize: 14, marginBottom: 4 }}>
            <strong>Species:</strong> {species}
          </div>
        )}
        {(height || weight) && (
          <div style={{ fontSize: 14, marginBottom: 12 }}>
            {height && (
              <>
                <strong>Height:</strong> {height}
                {weight && <> &nbsp; | &nbsp; </>}
              </>
            )}
            {weight && <><strong>Weight:</strong> {weight}</>}
          </div>
        )}
        {abilities.length > 0 && (
          <div style={{ fontSize: 14, marginBottom: 12 }}>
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

        {/* Local Dex Numbers */}
        {localNumbers && Object.keys(localNumbers).length > 0 && (
          <div style={{ fontSize: 12, color: "#444" }}>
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
          maxWidth: 320,
          fontSize: 14,
          lineHeight: 1.4,
          color: "#444",
          whiteSpace: "pre-wrap",
          userSelect: "text",
        }}
      >
        {description}
      </div>
    </div>
  );
}
