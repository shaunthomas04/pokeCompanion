import React from "react";
import LeftPanel from "./LeftPanel";
import MiddlePanel from "./MiddlePanel";
import RightPanel from "./RightPanel";
import{ pikachuJson }  from "../functions/classic_mode"
import { useState } from "react"; 

export default function PokedexShell() {
  // allow changing the screen of the pokedex
  const [screenType, setScreenType] = useState("generalInfo");
  return (
    <div className="outer-shell">
      <LeftPanel pokemonJson={pikachuJson} currentScreen={screenType}/>
      <MiddlePanel />
      <RightPanel setScreenType={setScreenType}/>
    </div>
  );
}
