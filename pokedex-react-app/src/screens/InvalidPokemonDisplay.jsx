import "./screens.css";

export default function InvalidPokemonDisplay({ query }) {
  return (
    <div
      style={{
        height: "100%",
        width: "100%",
        padding: 24,
        boxSizing: "border-box",
        fontFamily: "'Fredoka One', cursive",
        color: "#212121",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        textAlign: "center",
      }}
    >
      {/* Compact Box with Logo + Text */}
      <div
        style={{
          width: "220px",
          minHeight: "220px",
          padding: "12px",
          border: "3px solid #999",
          borderRadius: "12px",
          backgroundColor: "#f5f5f5",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          src="/classic-logo.jpg"
          alt="Pokédex Logo"
          style={{
            width: "130px",
            height: "130px",
            objectFit: "contain",
            marginBottom: "10px",
            opacity: 0.95,
            filter: "brightness(1.2) contrast(1.2)",
            mixBlendMode: "multiply",
          }}
        />

        <div
          style={{
            fontSize: "20px",
            fontWeight: "bold",
            fontFamily: "'Fredoka One', cursive",
            color: "#333",
            lineHeight: 1.3,
            display: "-webkit-box",
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: 2, // clamp to 2 lines
            overflow: "hidden",
            textOverflow: "ellipsis",
            maxWidth: "100%",
          }}
        >
          Unable to find "{query}"
        </div>
      </div>
    </div>
  );
}
