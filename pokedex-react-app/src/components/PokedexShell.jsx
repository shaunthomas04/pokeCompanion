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
  const [AiPayload, setAiPayload] = useState(null);

  //allow for pokemonJson to change
  const [currentPokemonJson, setCurrentPokemonJson] = useState(null)

  return (
    <div className="outer-shell">
      <LeftPanel pokemonJson={currentPokemonJson} currentScreen={screenType} LlmResponse={AiPayload}/>
      <MiddlePanel />
      <RightPanel setScreenType={setScreenType} setLlmResponse={setAiPayload} currentPokemonJsonState={setCurrentPokemonJson} pokemonJson={currentPokemonJson} LlmResponse={AiPayload}/>
    </div>
  );
}
