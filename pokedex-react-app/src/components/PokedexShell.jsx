import React from "react";
import LeftPanel from "./LeftPanel";
import MiddlePanel from "./MiddlePanel";
import RightPanel from "./RightPanel";
import{ pikachuJson, greninjaJson, piplupJson }  from "../functions/classic_mode"
import test_data from "./test_data.json"
import { useState } from "react"; 

export default function PokedexShell() {
  // allow changing the screen of the pokedex
  const [screenType, setScreenType] = useState("classicHome");
  
  // State to toggle between classic and ai mode when mode is changed
  const [isClassicMode, setIsClassicMode] = useState(true);
  
  //allow for pokemon to change and also the current ai payload
  const [AiPayload, setAiPayload] = useState(null);
  const [currentPokemonJson, setCurrentPokemonJson] = useState(null)

  //function to reset to the home screens
  const resetToHome = () => {
  if (isClassicMode) {
    setCurrentPokemonJson(null);
    setScreenType("classicHome");
  } else {
    setAiPayload(null)
    setScreenType("aiHome");
  }
};



  return (
    <div className="outer-shell">
      <LeftPanel pokemonJson={currentPokemonJson} currentScreen={screenType} LlmResponse={AiPayload} resetFunction={resetToHome}/>
      <MiddlePanel />
      <RightPanel setScreenType={setScreenType} setLlmResponse={setAiPayload} currentPokemonJsonState={setCurrentPokemonJson} 
      pokemonJson={currentPokemonJson} LlmResponse={AiPayload} isClassicMode={isClassicMode} setIsClassicMode={setIsClassicMode}/>
    </div>
  );
}
