import React from "react";

export default function TrainingDisplay({ pokemonJson }) {
  const training = pokemonJson.pokemonData?.training || {};
  const breeding = pokemonJson.pokemonData?.breeding || {};

  const evYieldText = training.evYield
    ? Object.entries(training.evYield)
        .map(
          ([stat, val]) =>
            `${val} ${stat.charAt(0).toUpperCase() + stat.slice(1)}`
        )
        .join(", ")
    : "—";

  const catchRateText = training.catchRate
    ? `${training.catchRate}${
        training.catchRatePercent ? ` (${training.catchRatePercent})` : ""
      }`
    : "—";

  return (
    <section
      style={{
        fontFamily: "'Fredoka One', cursive",
        maxWidth: 460,
        margin: "0 auto",
        padding: 16,
        color: "#212121",
        display: "flex",
        flexDirection: "column",
        gap: 28,
      }}
    >
      {/* Training Section */}
      <div
        style={{
          backgroundColor: "#fff",
          padding: 20,
          borderRadius: 16,
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
          display: "flex",
          flexDirection: "column",
          gap: 18,
          alignItems: "center",
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: 36,
            fontWeight: "900",
            color: "#000",
            userSelect: "none",
            textTransform: "uppercase",
            letterSpacing: 3,
            textAlign: "center",
            width: "100%",
            borderBottom: "2px solid #212121",
            paddingBottom: 10,
          }}
        >
          Training
        </h2>

        <DataBlock label="EV Yield" value={evYieldText} />
        <DataBlock label="Catch Rate" value={catchRateText} />
        <DataBlock
          label="Base Friendship"
          value={training.baseFriendship ?? "—"}
        />
        <DataBlock label="Base Exp" value={training.baseExp ?? "—"} />
        <DataBlock label="Growth Rate" value={training.growthRate || "—"} />
      </div>

      {/* Breeding Section */}
      <div
        style={{
          backgroundColor: "#fff",
          padding: 20,
          borderRadius: 16,
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
          display: "flex",
          flexDirection: "column",
          gap: 18,
          alignItems: "center",
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: 36,
            fontWeight: "900",
            color: "#000",
            userSelect: "none",
            textTransform: "uppercase",
            letterSpacing: 3,
            textAlign: "center",
            width: "100%",
            borderBottom: "2px solid #212121",
            paddingBottom: 10,
          }}
        >
          Breeding
        </h2>

        <DataBlock
          label="Egg Groups"
          value={breeding.eggGroups?.join(", ") || "—"}
        />
        <DataBlock
          label="Gender"
          value={
            breeding.genderRatio
              ? `${breeding.genderRatio.male} male, ${breeding.genderRatio.female} female`
              : "—"
          }
        />
        <DataBlock
          label="Egg Cycles"
          value={`${breeding.eggCycles ?? "—"} ${
            breeding.steps ? `(${breeding.steps})` : ""
          }`}
        />
      </div>
    </section>
  );
}

function DataBlock({ label, value }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 2,
        userSelect: "none",
        maxWidth: "90%",
        textAlign: "center",
      }}
    >
      <span
        style={{
          fontWeight: "900",
          fontSize: 22,
          color: "#000",
          textTransform: "capitalize",
          whiteSpace: "nowrap",
        }}
      >
        {label}:
      </span>
      <span
        style={{
          fontWeight: 500,
          fontSize: 16,
          color: "#444",
          whiteSpace: "normal",
          wordWrap: "break-word",
        }}
        title={value}
      >
        {value}
      </span>
    </div>
  );
}
