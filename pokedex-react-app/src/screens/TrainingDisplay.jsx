import React from "react";

export default function TrainingDisplay({ pokemonJson }) {
  const training = pokemonJson.pokemonData?.training || {};
  const breeding = pokemonJson.pokemonData?.breeding || {};

  const evYieldText = training.evYield
    ? Object.entries(training.evYield)
        .map(
          ([stat, value]) =>
            `${value} ${stat.charAt(0).toUpperCase() + stat.slice(1)}`
        )
        .join(", ")
    : "—";

  return (
    <div
      style={{
        padding: "10px",
        boxSizing: "border-box",
        fontFamily: "'Fredoka One', cursive",
        height: "100%",
        overflowY: "auto",
        color: "#212121",
        fontSize: "1.2rem",
        lineHeight: 1.7,
        scrollbarWidth: "none",
        msOverflowStyle: "none",
      }}
    >
      <style>
        {`
          div::-webkit-scrollbar {
            display: none;
          }
        `}
      </style>

      {/* Training Section */}
      <h1
        style={{
          fontSize: "45px",
          marginTop: "0px",
          marginBottom: "16px",
          textAlign: "center",
          fontWeight: "900",
        }}
      >
        TRAINING
      </h1>

      <div style={{ padding: "0 10px" }}>
        <div><strong>EV Yield:</strong> {evYieldText}</div>
        <div><strong>Catch Rate:</strong> {training.catchRate || "—"}</div>
        <div><strong>Base Friendship:</strong> {training.baseFriendship ?? "—"}</div>
        <div><strong>Base Exp:</strong> {training.baseExp ?? "—"}</div>
        <div><strong>Growth Rate:</strong> {training.growthRate || "—"}</div>
      </div>

      {/* Breeding Section */}
      <h1
        style={{
          fontSize: "45px",
          marginTop: "25px",
          marginBottom: "15px",
          textAlign: "center",
          fontWeight: "900",
        }}
      >
        BREEDING
      </h1>

      <div style={{ padding: "0 10px" }}>
        <div><strong>Egg Groups:</strong> {breeding.eggGroups?.join(", ") || "—"}</div>
        <div>
          <strong>Gender:</strong>{" "}
          {breeding.genderRatio
            ? `${breeding.genderRatio.male} male, ${breeding.genderRatio.female} female`
            : "—"}
        </div>
        <div>
          <strong>Egg Cycles:</strong> {breeding.eggCycles ?? "—"}{" "}
          {breeding.steps ? `(${breeding.steps})` : ""}
        </div>
      </div>
    </div>
  );
}
