import React, { useState } from "react";
import { Search, MessageCircle, Code } from "lucide-react";

const PokedexInfo = () => {
  const [activeMode, setActiveMode] = useState("classic");

  const classicFeatures = [
    {
      icon: (
        <Search style={{ width: "18px", height: "18px", color: "white" }} />
      ),
      title: "Pokémon Search",
      description:
        "Search for any Pokémon by name or ID number to access their complete information database.",
    },
    {
      icon: (
        <div
          style={{
            width: "16px",
            height: "16px",
            backgroundColor: "#4FC3F7",
            border: "1px solid #333",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "8px",
            fontWeight: "bold",
          }}
        >
          B
        </div>
      ),
      title: "Blue Action Buttons",
      description:
        "Click the blue buttons in the grid to reveal detailed Pokémon information including stats and abilities.",
    },
    {
      icon: (
        <div style={{ display: "flex", gap: "1px", alignItems: "center" }}>
          <div
            style={{
              width: "0",
              height: "0",
              borderTop: "6px solid transparent",
              borderBottom: "6px solid transparent",
              borderRight: "8px solid rgba(255, 255, 255, 0.8)",
            }}
          ></div>
          <div
            style={{
              width: "0",
              height: "0",
              borderTop: "6px solid transparent",
              borderBottom: "6px solid transparent",
              borderLeft: "8px solid rgba(255, 255, 255, 0.8)",
            }}
          ></div>
        </div>
      ),
      title: "D-Pad Navigation",
      description:
        "Use left and right arrows to scroll through images, evolutions, and trading cards.",
    },
    {
      icon: (
        <div
          style={{
            width: "16px",
            height: "16px",
            backgroundColor: "#E53E3E",
            borderRadius: "50%",
            border: "1px solid #333",
          }}
        ></div>
      ),
      title: "Red Exit Button",
      description:
        "Press the red button below the screen to exit selections in locations, entries, and moves",
    },
  ];

  const aiFeatures = [
    {
      icon: (
        <MessageCircle
          style={{ width: "18px", height: "18px", color: "white" }}
        />
      ),
      title: "AI Chat Assistant",
      description:
        "Ask any Pokémon-related question in the chat area and get intelligent responses.",
    },
    {
      icon: (
        <div
          style={{
            width: "16px",
            height: "16px",
            backgroundColor: "#7eb2e9ff",
            border: "1px solid #333",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "8px",
            fontWeight: "bold",
            borderRadius: "50%",
          }}
        >
          1
        </div>
      ),
      title: "Suggested Questions",
      description:
        "Receive contextual follow-up questions to help you explore topics deeper.",
    },
    {
      icon: (
        <div
          style={{
            width: "16px",
            height: "16px",
            backgroundColor: "#4FC3F7",
            border: "1px solid #333",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "8px",
            fontWeight: "bold",
          }}
        >
          1
        </div>
      ),
      title: "Blue Question Buttons",
      description:
        "Click corresponding blue buttons to ask suggested questions and get instant answers.",
    },
    {
      icon: (
        <div
          style={{
            width: "16px",
            height: "16px",
            backgroundColor: "#333",
            border: "1px solid #333",
            borderRadius: "20px",
          }}
        ></div>
      ),
      title: "Clear Button",
      description:
        "Use the clear button to reset your chat history and start a fresh conversation.",
    },
  ];

  const techFeatures = [
    {
      icon: (
        <div
          style={{
            width: "16px",
            height: "16px",
            backgroundColor: "#61DAFB",
            border: "1px solid #333",
            borderRadius: "2px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "8px",
            fontWeight: "bold",
            color: "#1A202C",
          }}
        >
          R
        </div>
      ),
      title: "React Frontend",
      description:
        "Built with React for interactive UI components and seamless user experience.",
    },
    {
      icon: (
        <div
          style={{
            width: "16px",
            height: "16px",
            backgroundColor: "#f5f118ff",
            border: "1px solid #333",
            borderRadius: "2px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "8px",
            fontWeight: "bold",
            color: "black",
          }}
        >
          J
        </div>
      ),
      title: "Javascript Backend",
      description:
        "Javascript backend server handling data processing and API endpoints efficiently.",
    },
    {
      icon: (
        <div
          style={{
            width: "16px",
            height: "16px",
            backgroundColor: "#FF9500",
            border: "1px solid #333",
            borderRadius: "2px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "8px",
            fontWeight: "bold",
            color: "white",
          }}
        >
          ☁
        </div>
      ),
      title: "Frontend Hosting",
      description:
        "Netlify hosting for reliable frontend deployment and global accessibility.",
    },
    {
      icon: (
        <div
          style={{
            width: "16px",
            height: "16px",
            backgroundColor: "#48BB78",
            border: "1px solid #333",
            borderRadius: "2px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "8px",
            fontWeight: "bold",
            color: "white",
          }}
        >
          M
        </div>
      ),
      title: "MongoDB Database",
      description:
        "MongoDB for flexible Pokémon data storage and efficient query performance.",
    },
    {
      icon: (
        <div
          style={{
            width: "16px",
            height: "16px",
            backgroundColor: "#4299E1",
            border: "1px solid #333",
            borderRadius: "2px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "8px",
            fontWeight: "bold",
            color: "white",
          }}
        >
          🔍
        </div>
      ),
      title: "Web Scraping",
      description:
        "BeautifulSoup and Selenium for automated Pokémon data collection and updates.",
    },
    {
      icon: (
        <div
          style={{
            width: "16px",
            height: "16px",
            backgroundColor: "#ffffffff",
            border: "1px solid #333",
            borderRadius: "2px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "8px",
            fontWeight: "bold",
            color: "black",
          }}
        >
          AI
        </div>
      ),
      title: "OpenAI Integration",
      description:
        "OpenAI API powers the intelligent chat assistant for natural language interactions.",
    },
    {
      icon: (
        <div
          style={{
            width: "16px",
            height: "16px",
            backgroundColor: "#9F7AEA",
            border: "1px solid #333",
            borderRadius: "2px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "8px",
            fontWeight: "bold",
            color: "white",
          }}
        >
          📊
        </div>
      ),
      title: "Data Sources",
      description:
        "Pokémon Database, Bulbapedia, and Pokémon TCG API for comprehensive data.",
    },
    {
      icon: (
        <div
          style={{
            width: "16px",
            height: "16px",
            backgroundColor: "#ED8936",
            border: "1px solid #333",
            borderRadius: "2px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "8px",
            fontWeight: "bold",
            color: "white",
          }}
        >
          ⚡
        </div>
      ),
      title: "Backend Hosting",
      description:
        "Firebase Functions for scalable backend infrastructure and reliable API endpoints.",
    },
  ];

  const containerStyle = {
    backgroundColor: "#E53E3E",
    padding: "20px",
    borderRadius: "12px",
    maxWidth: "700px",
    margin: "20px auto",
    fontFamily: "'Fredoka One', cursive",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
  };

  const headerStyle = {
    backgroundColor: "#FC8181",
    padding: "15px",
    marginBottom: "15px",
    borderRadius: "8px",
    textAlign: "center",
  };

  const iconStyle = {
    width: "50px",
    height: "50px",
    backgroundColor: "#4299E1",
    border: "3px solid white",
    borderRadius: "50%",
    margin: "0 auto 10px auto",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.2)",
    background: "linear-gradient(135deg, #4299E1 0%, #3182CE 100%)",
  };

  const titleStyle = {
    fontSize: "22px",
    fontWeight: "bold",
    color: "white",
    margin: "8px 0 4px 0",
    textShadow: "1px 1px 3px rgba(0, 0, 0, 0.5)",
  };

  const subtitleStyle = {
    color: "white",
    fontSize: "14px",
    textShadow: "1px 1px 2px rgba(0, 0, 0, 0.4)",
    margin: "0",
  };

  const modeSwitcherStyle = {
    display: "flex",
    justifyContent: "center",
    marginBottom: "15px",
    gap: "8px",
  };

  const modeButtonStyle = {
    padding: "8px 16px",
    borderRadius: "8px",
    fontWeight: "bold",
    border: "2px solid #2D3748",
    cursor: "pointer",
    transition: "all 0.2s ease",
    fontSize: "13px",
  };

  const screenContainerStyle = {
    backgroundColor: "#E2E8F0",
    borderRadius: "8px",
    padding: "15px",
    marginBottom: "20px",
  };

  const mainScreenStyle = {
    backgroundColor: "#EDF2F7",
    borderRadius: "8px",
    border: "2px solid #2D3748",
    padding: "15px",
    minHeight: "280px",
    display: "flex",
    flexDirection: "column",
  };

  const modeHeaderStyle = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "12px",
    backgroundColor: "#4A5568",
    padding: "12px",
    borderRadius: "6px",
  };

  const modeIconStyle = {
    width: "32px",
    height: "32px",
    padding: "6px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "2px solid #2D3748",
  };

  const modeTitleStyle = {
    fontSize: "18px",
    fontWeight: "bold",
    color: "white",
    textShadow: "1px 1px 2px rgba(0, 0, 0, 0.4)",
    margin: "0",
  };

  const featuresGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: activeMode === "tech" ? "4px" : "10px",
    alignContent: "start",
  };

  const featureCardStyle = {
    backgroundColor: "white",
    borderRadius: "4px",
    padding: activeMode === "tech" ? "6px" : "12px",
    border: "2px solid #2D3748",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
  };

  const featureHeaderStyle = {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    marginBottom: activeMode === "tech" ? "3px" : "6px",
  };

  const featureIconContainerStyle = {
    width: "28px",
    height: "28px",
    backgroundColor: "#4A5568",
    borderRadius: "4px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "1px solid #2D3748",
  };

  const featureTitleStyle = {
    fontSize: activeMode === "tech" ? "11px" : "14px",
    fontWeight: "bold",
    color: "#2D3748",
    margin: "0",
  };

  const featureDescriptionStyle = {
    color: "#4A5568",
    lineHeight: activeMode === "tech" ? "1.2" : "1.4",
    fontSize: activeMode === "tech" ? "9px" : "12px",
    margin: "0",
  };

  const getCurrentFeatures = () => {
    switch (activeMode) {
      case "classic":
        return classicFeatures;
      case "ai":
        return aiFeatures;
      case "tech":
        return techFeatures;
      default:
        return classicFeatures;
    }
  };

  const getCurrentModeColor = () => {
    switch (activeMode) {
      case "classic":
        return "#4299E1";
      case "ai":
        return "#4FC3F7";
      case "tech":
        return "#38A169";
      default:
        return "#4299E1";
    }
  };

  const getCurrentModeIcon = () => {
    switch (activeMode) {
      case "classic":
        return (
          <Search style={{ width: "20px", height: "20px", color: "white" }} />
        );
      case "ai":
        return (
          <MessageCircle
            style={{ width: "20px", height: "20px", color: "white" }}
          />
        );
      case "tech":
        return (
          <Code style={{ width: "20px", height: "20px", color: "white" }} />
        );
      default:
        return (
          <Search style={{ width: "20px", height: "20px", color: "white" }} />
        );
    }
  };

  const getCurrentModeTitle = () => {
    switch (activeMode) {
      case "classic":
        return "Classic Mode";
      case "ai":
        return "AI Assistant";
      case "tech":
        return "Tech Stack";
      default:
        return "Classic Mode";
    }
  };

  return (
    <div style={containerStyle}>
      {/* Mode Switcher */}
      <div style={modeSwitcherStyle}>
        <button
          onClick={() => setActiveMode("classic")}
          style={{
            ...modeButtonStyle,
            backgroundColor: activeMode === "classic" ? "#4299E1" : "#CBD5E0",
            color: activeMode === "classic" ? "white" : "#2D3748",
            transform: activeMode === "classic" ? "translateY(1px)" : "none",
          }}
        >
          Classic
        </button>
        <button
          onClick={() => setActiveMode("ai")}
          style={{
            ...modeButtonStyle,
            backgroundColor: activeMode === "ai" ? "#4FC3F7" : "#CBD5E0",
            color: activeMode === "ai" ? "white" : "#2D3748",
            transform: activeMode === "ai" ? "translateY(1px)" : "none",
          }}
        >
          AI Mode
        </button>
        <button
          onClick={() => setActiveMode("tech")}
          style={{
            ...modeButtonStyle,
            backgroundColor: activeMode === "tech" ? "#38A169" : "#CBD5E0",
            color: activeMode === "tech" ? "white" : "#2D3748",
            transform: activeMode === "tech" ? "translateY(1px)" : "none",
          }}
        >
          Tech Stack
        </button>
      </div>

      {/* Screen Container */}
      <div style={screenContainerStyle}>
        {/* Main Screen */}
        <div style={mainScreenStyle}>
          {/* Mode Header */}
          <div style={modeHeaderStyle}>
            <div
              style={{
                ...modeIconStyle,
                backgroundColor: getCurrentModeColor(),
              }}
            >
              {getCurrentModeIcon()}
            </div>
            <h2 style={modeTitleStyle}>{getCurrentModeTitle()}</h2>
          </div>

          {/* Features Grid */}
          <div style={featuresGridStyle}>
            {getCurrentFeatures().map((feature, index) => (
              <div key={index} style={featureCardStyle}>
                <div style={featureHeaderStyle}>
                  <div style={featureIconContainerStyle}>{feature.icon}</div>
                  <h3 style={featureTitleStyle}>{feature.title}</h3>
                </div>
                <p style={featureDescriptionStyle}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokedexInfo;
