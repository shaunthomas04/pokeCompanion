import React, { useEffect, useState } from "react";

const PokemonLoading = () => {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    // Smooth continuous rotation animation
    const rotationInterval = setInterval(() => {
      setRotation((prev) => prev + 2);
    }, 16);

    return () => {
      clearInterval(rotationInterval);
    };
  }, []);

  const containerStyle = {
    position: "relative",
    height: "100%",
    width: "100%",
    borderRadius: "10px",
    overflow: "hidden",
  };

  const contentStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  };

  const pokeballContainerStyle = {
    position: "relative",
  };

  const pokeballStyle = {
    position: "relative",
    width: "90px",
    height: "90px",
    borderRadius: "50%",
    border: "2px solid #1f2937",
    background:
      "linear-gradient(to bottom, #ef4444 0%, #ef4444 50%, #ffffff 50%, #f3f4f6 100%)",
    boxShadow: "0 10px 20px -5px rgba(0, 0, 0, 0.25)",
    transform: `rotate(${rotation}deg)`,
    transition: "transform 0.016s linear",
  };

  const centerLineStyle = {
    position: "absolute",
    top: "50%",
    left: "0",
    width: "100%",
    height: "4px",
    backgroundColor: "#1f2937",
    transform: "translateY(-50%)",
    zIndex: 10,
  };

  const centerButtonStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: "20px",
    height: "20px",
    backgroundColor: "#ffffff",
    borderRadius: "50%",
    border: "1px solid #1f2937",
    transform: "translate(-50%, -50%)",
    zIndex: 20,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #e5e7eb 0%, #d1d5db 100%)",
  };

  const centerDotStyle = {
    width: "8px",
    height: "8px",
    backgroundColor: "#9ca3af",
    borderRadius: "50%",
  };

  const loadingTextStyle = {
    fontSize: "20px",
    fontWeight: "bold",
    marginTop: "16px",
    fontFamily: "'Fredoka One', cursive",
    color: "#212121",
  };

  return (
    <div style={containerStyle}>
      <div style={contentStyle}>
        <div style={pokeballContainerStyle}>
          <div style={pokeballStyle}>
            <div style={centerLineStyle}></div>
            <div style={centerButtonStyle}>
              <div style={centerDotStyle}></div>
            </div>
          </div>
        </div>

        <div style={loadingTextStyle}>Loading...</div>
      </div>
    </div>
  );
};

export default PokemonLoading;
