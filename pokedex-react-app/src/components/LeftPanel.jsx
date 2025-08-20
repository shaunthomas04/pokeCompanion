import React from "react";
import SpritesDisplay from "../screens/SpritesDisplay";
import CardsDisplay from "../screens/CardsDisplay";
import EntriesDisplay from "../screens/EntriesDisplay";
import LocationsDisplay from "../screens/LocationsDisplay";
import MovesDisplay from "../screens/MovesDisplay";
import EffectivenessDisplay from "../screens/EffectivenessDisplay";
import StatsDisplay from "../screens/StatsDisplay";
import EvolutionDisplay from "../screens/EvolutionDisplay";
import GeneralInfoDisplay from "../screens/GeneralInfoDisplay";
import TrainingDisplay from "../screens/TrainingDisplay";
import LlmDisplay from "../screens/LlmDisplay";
import ClassicHomeDisplay from "../screens/ClassicHomeDisplay";
import AiHomeDisplay from "../screens/AiHomeDisplay";
import LoadingDisplay from "../screens/LoadingDisplay";
import InvalidDisplay from "../screens/InvalidDisplay";

import { useState, useEffect, useRef } from "react";

// map for screen components
const screenComponents = {
  sprites: SpritesDisplay,
  cards: CardsDisplay, //Not finished yet
  entries: EntriesDisplay,
  locations: LocationsDisplay,
  effectiveness: EffectivenessDisplay,
  moves: MovesDisplay,
  stats: StatsDisplay,
  evolution: EvolutionDisplay,
  generalInfo: GeneralInfoDisplay,
  training: TrainingDisplay,
  ai: LlmDisplay,
  classicHome: ClassicHomeDisplay,
  aiHome: AiHomeDisplay,
  loading: LoadingDisplay,
  invalid: InvalidDisplay,
};

export default function LeftPanel({
  pokemonJson,
  currentScreen,
  LlmResponse,
  resetFunction,
}) {
  //State for the back buttons to work
  const [selectedCategory, setSelectedCategory] = useState(null);

  //Set state to get the current screen component needed to be displayed
  const ScreenComponent = screenComponents[currentScreen] || ClassicHomeDisplay;

  // get the sprite image data from the pokemonJson
  const totalSprites = pokemonJson?.sprites?.length || 0;
  const [currentIndexSprites, setCurrentIndexSprites] = useState(0);

  // get the card data from the pokemonJson
  const totalCards = pokemonJson?.cards?.length || 0;
  const [currentIndexCards, setCurrentIndexCards] = useState(0);

  // get the card data from the pokemonJson
  const totalEvolution = pokemonJson?.evolution?.length || 0;
  const [currentEvolutionIndex, setEvolutionIndex] = useState(0);

  //Effect to turn the state to null when the screen is changed
  useEffect(() => {
    setSelectedCategory(null);
    setEvolutionIndex(0);
    setCurrentIndexSprites(0);
    setCurrentIndexCards(0);
  }, [ScreenComponent]);

  const handleLeftClick = () => {
    if (currentScreen == "evolution") {
      setEvolutionIndex((prev) => (prev - 1 + totalEvolution) % totalEvolution);
    }
    if (currentScreen == "sprites") {
      setCurrentIndexSprites(
        (prev) => (prev - 1 + totalSprites) % totalSprites
      );
    }
    if (currentScreen == "cards") {
      setCurrentIndexCards((prev) => (prev - 1 + totalCards) % totalCards);
    }
  };

  const handleRightClick = () => {
    if (currentScreen == "evolution") {
      setEvolutionIndex((prev) => (prev + 1) % totalEvolution);
    }
    if (currentScreen == "sprites") {
      setCurrentIndexSprites((prev) => (prev + 1) % totalSprites);
    }
    if (currentScreen == "cards") {
      setCurrentIndexCards((prev) => (prev + 1) % totalCards);
    }
  };

  return (
    <div className="outer-left-red-shell">
      <div className="top-section">
        <div className="camera"></div>
        <div className="light-container">
          <div
            className="circle-light"
            style={{ backgroundColor: "red" }}
          ></div>
          <div
            className="circle-light"
            style={{ backgroundColor: "yellow" }}
          ></div>
          <div
            className="circle-light"
            style={{ backgroundColor: "green" }}
          ></div>
        </div>
        <div className="right-indentation"></div>
      </div>

      <div className="middle-section">
        <div className="screen-container">
          <div className="red-lights-container">
            <div className="red-light"></div>
            <div className="red-light"></div>
          </div>
          <div className="screen" id="screen">
            {currentScreen === "loading" ? (
              <LoadingDisplay />
            ) : currentScreen === "aiHome" ? (
              <AiHomeDisplay />
            ) : currentScreen === "invalid" ? (
              <InvalidDisplay />
            ) : currentScreen === "ai" ? (
              <LlmDisplay AiResponseObject={LlmResponse} />
            ) : currentScreen === "classicHome" ? (
              <ClassicHomeDisplay />
            ) : (
              <ScreenComponent
                AiResponseObject={LlmResponse}
                pokemonJson={pokemonJson}
                currentCardIndex={currentIndexCards}
                currentSpriteIndex={currentIndexSprites}
                evolutionIndex={currentEvolutionIndex}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
            )}
          </div>

          <div className="bottom-screen-container">
            <div
              className="bottom-screen-button"
              id="bottom-screen-button"
              onClick={() => setSelectedCategory(null)}
            ></div>
            <div className="pattern-lines"></div>
          </div>
        </div>
      </div>

      <div className="bottom-section">
        <div className="bottom-section-left">
          <div className="button-container">
            <div className="circle-button" onClick={resetFunction}></div>
            <div
              className="oval-button"
              style={{ backgroundColor: "red" }}
            ></div>
            <div
              className="oval-button"
              style={{ backgroundColor: "green" }}
            ></div>
          </div>
          <div className="green-screen"></div>
        </div>

        <div className="bottom-section-right">
          <div className="dpad">
            <div className="top-dpad">
              <div
                className="dpad-arrow"
                style={{
                  borderTopRightRadius: "5px",
                  borderTopLeftRadius: "5px",
                }}
              >
                <div className="triangle-up"></div>
              </div>
            </div>
            <div className="middle-dpad">
              {/* left arrow */}
              <div
                className="nested-dpad-button"
                style={{
                  borderTopLeftRadius: "5px",
                  borderBottomLeftRadius: "5px",
                }}
                onClick={handleLeftClick}
              >
                <div className="triangle-left "></div>
              </div>
              <div className="dpad-center-div">
                <div className="dpad-enter-button" />
              </div>
              {/* right arrow */}
              <div
                className="nested-dpad-button"
                style={{
                  borderTopRightRadius: "5px",
                  borderBottomRightRadius: "5px",
                }}
                onClick={handleRightClick}
              >
                <div className="triangle-right"></div>
              </div>
            </div>
            <div className="bottom-dpad">
              <div
                className="dpad-arrow"
                style={{
                  borderBottomRightRadius: "5px",
                  borderBottomLeftRadius: "5px",
                }}
              >
                <div className="triangle-down"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
