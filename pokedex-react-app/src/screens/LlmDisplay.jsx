import React, { useEffect, useState, useRef } from "react";

export default function LlmDisplay({ AiResponseObject }) {
  const [displayedText, setDisplayedText] = useState("");
  const [showFollowUps, setShowFollowUps] = useState(false);
  const containerRef = useRef(null);
  const followUpRef = useRef(null);
  const userScrolledUp = useRef(false);

  const typingSpeed = 15; // ms per character

  // Detect if user scrolls up
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const onScroll = () => {
      const scrollBottom =
        container.scrollHeight - container.scrollTop - container.clientHeight;
      userScrolledUp.current = scrollBottom > 20;
    };

    container.addEventListener("scroll", onScroll);
    return () => container.removeEventListener("scroll", onScroll);
  }, []);

  // Typing effect + control follow-ups
  useEffect(() => {
    if (!AiResponseObject || !AiResponseObject.response) {
      setDisplayedText("");
      setShowFollowUps(false);
      return;
    }

    let currentIndex = 0;
    setDisplayedText("");
    setShowFollowUps(false);

    const fullText = AiResponseObject.response;

    const timer = setInterval(() => {
      currentIndex++;
      setDisplayedText(fullText.slice(0, currentIndex));
      if (currentIndex === fullText.length) {
        clearInterval(timer);
        setTimeout(() => setShowFollowUps(true), 500);
      }
    }, typingSpeed);

    return () => clearInterval(timer);
  }, [AiResponseObject]);

  // Auto-scroll while typing unless user scrolled up
  useEffect(() => {
    if (!containerRef.current) return;
    if (userScrolledUp.current) return;

    if (displayedText.length < (AiResponseObject?.response?.length || 0)) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [displayedText, AiResponseObject]);

  // Scroll just above follow-ups when they appear
  useEffect(() => {
    if (showFollowUps && !userScrolledUp.current) {
      const container = containerRef.current;
      const followUpElement = followUpRef.current;

      if (container && followUpElement) {
        // Get followUpElement's position relative to container
        const containerRect = container.getBoundingClientRect();
        const followUpRect = followUpElement.getBoundingClientRect();

        const offset = 20; // Adjust this number to control how far above to stop scrolling

        // Calculate desired scrollTop
        const targetScrollTop =
          container.scrollTop + (followUpRect.top - containerRect.top) - offset;

        container.scrollTo({
          top: targetScrollTop,
          behavior: "smooth",
        });
      }
    }
  }, [showFollowUps]);

  const followUps = Array.from(
    { length: 10 },
    (_, i) => AiResponseObject?.[(i + 1).toString()]
  ).filter(Boolean);

  if (!AiResponseObject || !AiResponseObject.response) {
    return (
      <div
        style={{
          height: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          color: "#212121",
          opacity: 0.6,
          userSelect: "none",
          padding: "10px",
        }}
      >
        <p>Enter a question about Pokémon!</p>
      </div>
    );
  }

  return (
    <>
      <style>{`
        /* Minimalistic scrollbar */
        .screen::-webkit-scrollbar {
          width: 8px;
        }
        .screen::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.04);
          border-radius: 4px;
        }
        .screen::-webkit-scrollbar-thumb {
          background-color: rgba(33, 33, 33, 0.2);
          border-radius: 4px;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        .screen::-webkit-scrollbar-thumb:hover {
          background-color: rgba(33, 33, 33, 0.35);
        }
        .screen {
          scrollbar-width: thin;
          scrollbar-color: rgba(33, 33, 33, 0.2) rgba(0, 0, 0, 0.04);
        }

        @keyframes fadeInUp {
          0% {opacity: 0; transform: translateY(15px);}
          100% {opacity: 1; transform: translateY(0);}
        }

        @keyframes slideInLeft {
          0% {opacity: 0; transform: translateX(-20px);}
          100% {opacity: 1; transform: translateX(0);}
        }

        .response-bubble {
          animation: slideInLeft 0.6s ease forwards;
        }

        .followup-bubble {
          animation: fadeInUp 0.8s ease forwards;
          opacity: 0;
        }

        .followup-item {
          opacity: 0;
          animation: fadeInUp 0.5s ease forwards;
        }

        .typing-cursor::after {
          content: '|';
          animation: blink 1s infinite;
          color: #666;
        }

        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
      `}</style>

      <div
        ref={containerRef}
        style={{
          padding: "0 10px",
          height: "100%",
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          boxSizing: "border-box",
        }}
      >
        {/* Header */}
        <h1
          style={{
            textAlign: "center",
            fontSize: "40px",
            fontWeight: "900",
            marginTop: 0,
            marginBottom: "15px",
            color: "#212121",
            fontFamily: "'Fredoka One', cursive",
            cursor: "default",
            flexShrink: 0,
          }}
        >
          Chatbot
        </h1>

        {/* Main response bubble */}
        <div
          className="response-bubble"
          style={{
            backgroundColor: "#fafafa",
            borderRadius: "18px",
            padding: "16px 20px",
            marginBottom: "16px",
            boxShadow: "0 2px 10px rgba(0, 0, 0, 0.08)",
            border: "1px solid rgba(0, 0, 0, 0.06)",
            position: "relative",
            maxWidth: "85%",
            cursor: "default",
            flexShrink: 0,
            alignSelf: "center",
          }}
        >
          <p
            style={{
              fontSize: "18px",
              fontWeight: "400",
              margin: 0,
              lineHeight: "1.3",
              color: "#000000ff",
              userSelect: "text",
              whiteSpace: "pre-wrap",
            }}
            className={
              displayedText.length < (AiResponseObject?.response?.length || 0)
                ? "typing-cursor"
                : ""
            }
          >
            {displayedText}
          </p>
        </div>

        {/* Follow-up suggestions bubble */}
        {showFollowUps && followUps.length > 0 && (
          <div
            ref={followUpRef}
            className="followup-bubble"
            style={{
              backgroundColor: "#f5f5f7",
              borderRadius: "18px",
              padding: "16px 20px",
              boxShadow: "0 2px 8px rgba(0, 0, 0, 0.06)",
              border: "1px solid rgba(0, 0, 0, 0.05)",
              maxWidth: "90%",
              marginLeft: "auto",
              flexShrink: 0,
              alignSelf: "center",
            }}
          >
            <h3
              style={{
                fontSize: "14px",
                color: "#666",
                margin: "0 0 12px 0",
                fontWeight: "600",
                letterSpacing: "0.02em",
                userSelect: "none",
              }}
            >
              💭 Follow-up Questions:
            </h3>

            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              {followUps.map((question, index) => (
                <div
                  key={index}
                  className="followup-item"
                  style={{
                    fontSize: "14px",
                    lineHeight: "1.4",
                    color: "#444",
                    padding: "8px 12px",
                    backgroundColor: "rgba(255, 255, 255, 0.6)",
                    borderRadius: "12px",
                    border: "1px solid rgba(0, 0, 0, 0.08)",
                    userSelect: "text",
                    animationDelay: `${index * 0.1 + 0.3}s`,
                    cursor: "default",
                    transition: "all 0.2s ease",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "8px",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor =
                      "rgba(255, 255, 255, 0.9)";
                    e.currentTarget.style.transform = "translateY(-1px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor =
                      "rgba(255, 255, 255, 0.6)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <span
                    style={{
                      backgroundColor: "#7db2ebff",
                      color: "white",
                      fontSize: "12px",
                      fontWeight: "600",
                      borderRadius: "50%",
                      width: "20px",
                      height: "20px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      marginTop: "1px",
                    }}
                  >
                    {index + 1}
                  </span>
                  <span style={{ flex: 1 }}>{question}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
