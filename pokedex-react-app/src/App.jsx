import React, { useState } from "react";
import "./App.css";
import PokedexShell from "./components/PokedexShell";
import UserHelp from "./components/UserHelp";

function App() {
  const [showHelp, setShowHelp] = useState(false);

  const handleOverlayClick = (e) => {
    // Close only if user clicked directly on the overlay, not inside UserHelp
    if (e.target.dataset.overlay) {
      setShowHelp(false);
    }
  };

  return (
    <div className="App">
      <PokedexShell />

      {/* Floating Help Button */}
      <button
        onClick={() => setShowHelp(true)}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          backgroundColor: "rgb(255, 47, 47)",
          color: "white",
          border: "none",
          borderRadius: "50px",
          padding: "10px 16px",
          fontSize: "16px",
          cursor: "pointer",
          zIndex: 1000,
          boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
        }}
      >
        Help
      </button>

      {/* Modal Overlay */}
      {showHelp && (
        <div
          data-overlay
          onClick={handleOverlayClick}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 999,
          }}
        >
          <UserHelp />
        </div>
      )}
    </div>
  );
}

export default App;
