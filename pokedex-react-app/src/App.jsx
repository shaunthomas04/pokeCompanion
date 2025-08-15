import React, { useState, useEffect } from "react";
import "./App.css";
import PokedexShell from "./components/PokedexShell";
import UserHelp from "./components/UserHelp";
import ScreenSmall from "./components/ScreenSmall";
import mascotImage from "/logo.png"; // Adjust the path as necessary

function App() {
  const [showHelp, setShowHelp] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  // Set your min width/height thresholds here
  const MIN_WIDTH = 800;
  const MIN_HEIGHT = 600;

  useEffect(() => {
    const checkScreenSize = () => {
      setIsSmallScreen(
        window.innerWidth < MIN_WIDTH || window.innerHeight < MIN_HEIGHT
      );
    };

    checkScreenSize(); // Run once on mount
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const handleOverlayClick = (e) => {
    if (e.target.dataset.overlay) {
      setShowHelp(false);
    }
  };

  // If screen is too small, only show ScreenSmall component
  if (isSmallScreen) {
    return <ScreenSmall mascotImage={mascotImage} />;
  }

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
          borderRadius: "50%",
          fontSize: "18px",
          fontWeight: "600",
          cursor: "pointer",
          zIndex: 1000,
          boxShadow: "0 4px 12px rgba(255, 47, 47, 0.3)",
          height: "48px",
          width: "48px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all 0.2s ease-in-out",
          transform: "scale(1)",
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = "scale(1.1)";
          e.target.style.boxShadow = "0 6px 20px rgba(255, 47, 47, 0.4)";
          e.target.style.backgroundColor = "rgb(220, 38, 38)"; // Darker red on hover
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = "scale(1)";
          e.target.style.boxShadow = "0 4px 12px rgba(255, 47, 47, 0.3)";
          e.target.style.backgroundColor = "rgb(255, 47, 47)"; // Back to original red
        }}
        onMouseDown={(e) => {
          e.target.style.transform = "scale(0.95)";
        }}
        onMouseUp={(e) => {
          e.target.style.transform = "scale(1.1)";
        }}
      >
        ?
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
