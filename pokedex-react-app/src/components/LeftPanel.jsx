import React from "react";

export default function LeftPanel() {
  return (
    <div className="outer-left-red-shell">
      <div className="top-section">
        <div className="camera"></div>
        <div className="light-container">
          <div className="circle-light" style={{ backgroundColor: "red" }}></div>
          <div className="circle-light" style={{ backgroundColor: "yellow" }}></div>
          <div className="circle-light" style={{ backgroundColor: "green" }}></div>
        </div>
        <div className="right-indentation"></div>
      </div>

      <div className="middle-section">
        <div className="screen-container">
          <div className="red-lights-container">
            <div className="red-light"></div>
            <div className="red-light"></div>
          </div>
          <div className="screen" id="screen"></div>
          <div className="bottom-screen-container">
            <div className="bottom-screen-button" id="bottom-screen-button"></div>
            <div className="pattern-lines"></div>
          </div>
        </div>
      </div>

      <div className="bottom-section">
        <div className="bottom-section-left">
          <div className="button-container">
            <div className="circle-button"></div>
            <div className="oval-button" style={{ backgroundColor: "red" }}></div>
            <div className="oval-button" style={{ backgroundColor: "green" }}></div>
          </div>
          <div className="green-screen"></div>
        </div>

        <div className="bottom-section-right">
          <div className="dpad">
            <div className="top-dpad">
              <div className="dpad-arrow"></div>
            </div>
            <div className="middle-dpad">

              <div style={{backgroundColor:"#1f1e1e", height:"2rem", width:"2rem"}}></div>
              <div
                style={{
                  backgroundColor: "#1f1e1e", // dark gunmetal black
                  height: "2rem",
                  width: "2rem",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: "4px",           // subtle rounding on the square container
                  boxShadow: "0 0 5px rgba(0,0,0,0.5)",  // slight shadow for depth
                }}
              >
                <div
                  style={{
                    backgroundColor: "rgba(0,0,0,0.5)",
                    width: "1.3rem",
                    height: "1.3rem",
                    borderRadius: "50%",        // perfect circle
                    boxShadow: "0 0 4px rgba(255, 255, 255, 0.39)",  // soft glow for the circle
                  }}
                />
              </div>
              <div style={{backgroundColor:"#1f1e1e", height:"2rem", width:"2rem"}}></div>
            </div>
            <div className="bottom-dpad">
              <div className="dpad-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
