import React, { useState, useEffect } from "react";
import { Monitor, Smartphone } from "lucide-react";
import mascotImage from "/error-logo.jpg";

const ScreenTooSmallWarning = () => {
  const [screenSize, setScreenSize] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 0,
    height: typeof window !== "undefined" ? window.innerHeight : 0,
  });

  useEffect(() => {
    const handleResize = () => {
      setScreenSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);

    // Set initial size
    handleResize();

    // Cleanup
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "rgba(220, 38, 38, 0.95)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        zIndex: 9999,
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "16px",
          padding: "32px 24px",
          textAlign: "center",
          maxWidth: "380px",
          width: "100%",
          maxHeight: "90vh",
          overflowY: "auto",
          boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)",
          position: "relative",

          /* Hide scrollbar for Firefox */
          scrollbarWidth: "thin",
        }}
      >
        {/* Mascot Image Container - Similar to your Pokemon sprite display */}
        <div
          style={{
            marginBottom: "20px",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100px",
              height: "100px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              border: "3px solid #999",
              borderRadius: "12px",
              backgroundColor: "#f3f3f3ff",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
            }}
          >
            <img
              src={mascotImage}
              alt="App Mascot"
              style={{
                width: "95%",
                height: "95%",
                objectFit: "contain",
                display: "block",
              }}
            />
          </div>
        </div>

        {/* Title */}
        <h2
          style={{
            fontSize: "20px",
            fontWeight: "bold",
            color: "#1f2937",
            margin: "0 0 8px 0",
            letterSpacing: "-0.01em",
          }}
        >
          Screen Too Small
        </h2>

        {/* Subtitle */}
        <p
          style={{
            fontSize: "14px",
            color: "#6b7280",
            margin: "0 0 24px 0",
            lineHeight: "1.5",
          }}
        >
          This app needs more screen space to work properly
        </p>

        {/* Device suggestions with icons */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            marginBottom: "24px",
            gap: "16px",
          }}
        >
          <div
            style={{
              flex: 1,
              backgroundColor: "#f8fafc",
              borderRadius: "8px",
              padding: "16px 12px",
              border: "1px solid #e2e8f0",
            }}
          >
            <Monitor
              size={20}
              color="#059669"
              style={{ marginBottom: "8px" }}
            />
            <p
              style={{
                fontSize: "12px",
                fontWeight: "600",
                color: "#374151",
                margin: "0 0 4px 0",
              }}
            >
              Desktop
            </p>
            <p
              style={{
                fontSize: "10px",
                color: "#6b7280",
                margin: "0",
              }}
            >
              Best experience
            </p>
          </div>

          <div
            style={{
              flex: 1,
              backgroundColor: "#f8fafc",
              borderRadius: "8px",
              padding: "16px 12px",
              border: "1px solid #e2e8f0",
            }}
          >
            <div
              style={{
                width: "20px",
                height: "20px",
                backgroundColor: "#3b82f6",
                borderRadius: "3px",
                margin: "0 auto 8px auto",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "2px",
                  left: "2px",
                  right: "2px",
                  bottom: "4px",
                  backgroundColor: "white",
                  borderRadius: "1px",
                }}
              ></div>
            </div>
            <p
              style={{
                fontSize: "12px",
                fontWeight: "600",
                color: "#374151",
                margin: "0 0 4px 0",
              }}
            >
              Tablet
            </p>
            <p
              style={{
                fontSize: "10px",
                color: "#6b7280",
                margin: "0",
              }}
            >
              768px+ wide
            </p>
          </div>
        </div>

        {/* Current screen info */}
        <div
          style={{
            backgroundColor: "rgba(239, 68, 68, 0.08)",
            borderRadius: "8px",
            padding: "12px",
            border: "1px solid rgba(239, 68, 68, 0.2)",
            marginBottom: "16px",
          }}
        >
          <p
            style={{
              fontSize: "13px",
              color: "#374151",
              margin: "0",
              lineHeight: "1.4",
            }}
          >
            <strong>Current size:</strong>{" "}
            {typeof window !== "undefined"
              ? `${window.innerWidth} × ${window.innerHeight}px`
              : "--- × ---px"}
            <br />
            <strong>Required:</strong> 768px+ width
          </p>
        </div>

        {/* Bottom message */}
        <p
          style={{
            fontSize: "12px",
            color: "#9ca3af",
            margin: "0",
            fontStyle: "italic",
          }}
        >
          Rotate your device or switch to a larger screen
        </p>
      </div>
    </div>
  );
};

export default ScreenTooSmallWarning;
