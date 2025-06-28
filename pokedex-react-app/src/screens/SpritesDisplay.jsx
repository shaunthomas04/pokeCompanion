import "./screens.css"
import { genToFullName } from "../functions/general";
import { convertSpritesToList } from "../functions/classic_mode";

export default function SpritesDisplay({ pokemonJson, currentSpriteIndex }) {

    const sprites = pokemonJson.sprites;

    // Convert the sprites object to a list format and get current sprite
    const spriteList = convertSpritesToList(sprites);
    const currentSprite = spriteList[currentSpriteIndex]

    return (
        <>
            <img src={currentSprite.url} style={{width:"auto", height: "300px", marginBottom:"0px"}}/>
            <h1 style={{ fontSize: "clamp(10px, 5vw, 30px)", fontFamily: "'Fredoka One', cursive", color: "#212121", fontWeight: "900", textAlign: "center" , marginTop: "5px", marginBottom: "3px"}}>
                {currentSprite.isShiny ? "Shiny" : ""} {genToFullName(currentSprite.generation)} 
            </h1>
        </>
    );
}