import React from "react";
import LeftPanel from "./LeftPanel";
import MiddlePanel from "./MiddlePanel";
import RightPanel from "./RightPanel";

export default function PokedexShell() {
  return (
    <div className="outer-shell">
      <LeftPanel />
      <MiddlePanel />
      <RightPanel />
    </div>
  );
}
