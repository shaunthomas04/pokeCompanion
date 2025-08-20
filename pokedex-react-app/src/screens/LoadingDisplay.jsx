import React, { useEffect, useState } from "react";
import GroupDacning from "/group.gif";
import Running from "/running.gif";
import Snorlax from "/snorlax.gif";
import Gengar from "/gengar.gif";
import Charizard from "/charizard.gif";
import Mewtwo from "/mewtwo.gif";
import Evee from "/evee.gif";
import Greninja from "/greninja.gif";

const PokemonLoading = () => {
  const [selectedImage, setSelectedImage] = useState(GroupDacning);
  const [dotCount, setDotCount] = useState(0);

  // Select a random image once
  useEffect(() => {
    // const images = [
    //   GroupDacning,
    //   Running,
    //   Snorlax,
    //   Gengar,
    //   Charizard,
    //   Mewtwo,
    //   Evee,
    //   Greninja,
    // ];
    const images = [GroupDacning];
    setSelectedImage(images[Math.floor(Math.random() * images.length)]);
  }, []);

  // Animate dots
  useEffect(() => {
    const interval = setInterval(() => {
      setDotCount((prev) => (prev + 1) % 4);
    }, 300);
    return () => clearInterval(interval);
  }, []);

  const containerStyle1 = {
    position: "relative",
    height: "100%",
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "column",
    overflow: "hidden",
  };
  const imageStyle = {
    height: "190px",
    width: "190px",
    userSelect: "none",
    pointerEvents: "none",
  };
  const textStyle = {
    fontSize: "35px",
    fontWeight: "bold",
    marginTop: "10px",
    fontFamily: "'Fredoka One', cursive",
    color: "#212121",
    whiteSpace: "pre", // preserve spaces
  };

  // Create dots string with fixed width
  const dots = ".".repeat(dotCount).padEnd(3, " ");

  return (
    <div style={containerStyle1}>
      <img
        src={selectedImage}
        style={imageStyle}
        draggable="false"
        onDragStart={(e) => e.preventDefault()}
      />
      <h1 style={textStyle}>Loading{dots}</h1>
    </div>
  );
};

export default PokemonLoading;
