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
        padding: 16,
        boxSizing: "border-box",
        fontFamily: "Arial, sans-serif",
        height: "100%",
        overflowY: "scroll",
        color: "#222",
        fontSize: 18,
        lineHeight: 1.8,
        scrollbarWidth: "none", // Firefox
        msOverflowStyle: "none", // IE 10+
        position: "relative",
      }}
    >
      <style>
        {`
          div::-webkit-scrollbar {
            width: 0px;
            background: transparent;
          }
        `}
      </style>

      {/* Training Section */}
      <h1 style={{ fontSize: 28, marginBottom: 12 }}>Training</h1>
      <div>
        <div><strong>EV Yield:</strong> {evYieldText}</div>
        <div><strong>Catch Rate:</strong> {training.catchRate || "—"}</div>
        <div><strong>Base Friendship:</strong> {training.baseFriendship ?? "—"}</div>
        <div><strong>Base Exp:</strong> {training.baseExp ?? "—"}</div>
        <div><strong>Growth Rate:</strong> {training.growthRate || "—"}</div>
      </div>

      {/* Breeding Section */}
      <h1 style={{ fontSize: 28, margin: "24px 0 12px" }}>Breeding</h1>
      <div>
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
