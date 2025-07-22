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
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0",
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      {/* Cropped Sprite with Border */}
      <div
        style={{
          width: "250px",
          height: "250px",
          overflow: "hidden",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          border: "3px solid #999",
          borderRadius: "12px",
          backgroundColor: "#f5f5f5",
        }}
      >
        <img
          src={currentSprite}
          alt="Pokémon sprite"
          style={{
            height: "240px",
            width: "auto",
            marginTop: "-10px",
            marginLeft: "-5px",
            display: "block",
          }}
        />
      </div>
    </div>
  );
}
