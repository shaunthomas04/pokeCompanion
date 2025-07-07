import "./screens.css";
import { genToFullName } from "../functions/general";
import { convertSpritesToList } from "../functions/classic_mode";

export default function SpritesDisplay({ pokemonJson, currentSpriteIndex }) {
  const sprites = pokemonJson.sprites;
  const spriteList = convertSpritesToList(sprites);
  const currentSprite = spriteList[currentSpriteIndex];

  return (
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0", // remove extra padding
        boxSizing: "border-box",
        overflow: "hidden", // prevent scrollbars
      }}
    >
      {/* Cropped Sprite */}
      <div
        style={{
          width: "250px",
          height: "250px", // slightly smaller to fit caption
          overflow: "hidden",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <img
          src={currentSprite.url}
          alt={currentSprite.alt || "Pokémon sprite"}
          style={{
            height: "240px",
            width: "auto",
            marginTop: "-10px", // cropped up slightly
            marginLeft: "-5px",
            display: "block",
          }}
        />
      </div>

      {/* Caption */}
      <h1
        style={{
          fontSize: "30px",
          fontFamily: "'Fredoka One', cursive",
          color: "#212121",
          fontWeight: "900",
          textAlign: "center",
          marginTop: "2px",     // reduced spacing
          marginBottom: "0px",
        }}
      >
        {currentSprite.isShiny ? "Shiny " : ""}
        {genToFullName(currentSprite.generation)}
      </h1>
    </div>
  );
}
