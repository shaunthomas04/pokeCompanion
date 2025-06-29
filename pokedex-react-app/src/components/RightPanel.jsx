import React from "react";
import { useState } from "react";

const selectScreenClick = (index, setScreenType, isClassic) => {
  switch (index) {
    case 0:
      console.log("Pokémon Data / Training / Breeding button clicked" + index);
      isClassic && setScreenType("generalInfo");
      break;
    case 1:
      console.log("Base Stats Button clicked");
      isClassic && setScreenType("stats");
      break;
    case 2:

      console.log("Type Defenses button clicked");
      isClassic && setScreenType("effectiveness");
      break;
    case 3:
      console.log("Evolution Button clicked");
      isClassic && setScreenType("evolution");
      break;
    case 4:
      console.log("Moves Learnt Button clicked");
      isClassic && setScreenType("moves");
      break;
    case 5:
      console.log("Locations Button clicked");
      isClassic && setScreenType("locations");
      break;
    case 6:
      console.log("Training Button clicked");
      isClassic && setScreenType("training");
      break;
    case 7:
      console.log("Entries Button clicked");
      isClassic && setScreenType("entries");
      break;
    case 8:
      console.log("Sprites Button clicked");
      isClassic && setScreenType("sprites");
      break;
    case 9:
      console.log("Cards Button clicked");
      isClassic && setScreenType("cards");
      break;
    default:
      console.log("Somehow you managed to click a button that doesn't exist");
  }
}




export default function RightPanel({setScreenType}) {
  // State to toggle between classic and ai mode when mode is changed
  const [isClassicMode, setIsClassicMode] = useState(true);
  const apiColor = isClassicMode ? "green" : "black";
  const llmColor = isClassicMode ? "black" : "green";
  var buttonLabels = [];

  if(isClassicMode){
    buttonLabels = ["General", "Stats", "Defense", "Evolution", "Moves", "Locations", "Training", "Entries", "Sprites", "Cards"];

  }
  else {
    buttonLabels = ["Ai", "Ai", "Ai", "Ai", "Ai", "Ai", "Ai", "Ai", "Ai", "Ai"];
  }

  
  return (
    <div className="red-right-cover">
      <div className="red-right-cover-spacing"></div>
      <div className="red-right-cover-flap">
        <div className="red-right-cover-flap-body">
          <div className="left-indentation"></div>
        </div>

        <div className="red-right-cover-gadgets-body">
          <textarea
            className="black-screen"
            rows="4"
            cols="50"
            placeholder="Start typing here..."
            id="text-area"
          ></textarea>

          <div className="blue-button-container">
            {buttonLabels.map((label, i) => (
              <div
                className="blue-button"
                id={`blue-button-${i + 1}`}
                key={i}
                onClick={() => selectScreenClick(i, setScreenType, isClassicMode)}
              >
                <span>{label}</span>
              </div>
            ))}
          </div>

          <div className="misc-container">
            <div className="gray-button-container">
              {/* allow the user to toggle the mode the pokedex is in */}
              <div className="gray-button" id="api-toggle-button" onClick={()=> setIsClassicMode(true)}><span>Classic</span></div>
              <div className="gray-button" id="llm-toggle-button" onClick={()=> setIsClassicMode(false)}><span>AI</span></div>
            </div>
            <div className="black-buttons-yellow-button">
              <div style={{ display: "flex" }}>
                <div
                  className="oval-button"
                  id="api-toggle-button-indicator"
                  style={{ backgroundColor: apiColor, marginRight: "1px" }}
                ></div>
                <div
                  className="oval-button"
                  id="llm-toggle-button-indicator"
                  style={{ backgroundColor: llmColor, marginLeft: "1px" }}
                ></div>
              </div>
              <div className="yellow-button" id="yellow-enter-button"></div>
            </div>
          </div>

          <div className="black-speakers-container">
            <div className="black-speaker"></div>
            <div className="black-speaker"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
