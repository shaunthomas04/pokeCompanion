import React from "react";
import { useState } from "react";

export default function RightPanel() {
  // State to toggle between classic and ai mode when mode is changed
  const [isClassicMode, setIsClassicMode] = useState(true);
  const apiColor = isClassicMode ? "green" : "black";
  const llmColor = isClassicMode ? "black" : "green";
  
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
            {[...Array(10)].map((_, i) => (
              <div className="blue-button" id={`blue-button-${i + 1}`} key={i}></div>
            ))}
          </div>

          <div className="misc-container">
            <div className="gray-button-container">
              {/* allow the user to toggle the mode the pokedex is in */}
              <div className="gray-button" id="api-toggle-button" onClick={()=> setIsClassicMode(true)}></div>
              <div className="gray-button" id="llm-toggle-button" onClick={()=> setIsClassicMode(false)}></div>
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
