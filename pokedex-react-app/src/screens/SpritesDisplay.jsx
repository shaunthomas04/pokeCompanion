import "./screens.css";
import { genToFullName } from "../functions/general";
import { convertSpritesToList } from "../functions/classic_mode";

export default function SpritesDisplay({ pokemonJson, currentSpriteIndex }) {
  const sprites = pokemonJson.sprites;
  const currentSprite = sprites[currentSpriteIndex];

  return (
    <div
      style={{
        height: "100%",
        width: "100%",
        padding: 16,
        boxSizing: "border-box",
        fontFamily: "'Fredoka One', cursive",
        color: "#212121",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        overflow: "hidden",
      }}
    >
      {/* Sprite Container */}
      <div
        style={{
          width: "180px",
          height: "180px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          border: "3px solid #999",
          borderRadius: "12px",
          backgroundColor: "#f5f5f5",
          marginBottom: "16px",
        }}
      >
        <img
          src={currentSprite.url}
          alt="Pokémon sprite"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            display: "block",
          }}
        />
      </div>

      {/* Bold Description Heading */}
      <div
        style={{
          fontSize: "18px",
          fontWeight: "bold",
          lineHeight: 1.4,
          color: "#333",
          maxWidth: 320,
          textAlign: "center",
          whiteSpace: "pre-wrap",
        }}
      >
        {currentSprite.description}
      </div>
    </div>
  );
}
