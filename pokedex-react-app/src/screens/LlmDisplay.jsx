import React, { useEffect, useRef } from "react";

export default function LlmDisplay({ AiResponseObject }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo(0, 0);
    }
  }, [AiResponseObject]);

  if (!AiResponseObject || !AiResponseObject.response) {
    return (
      <div
        style={{
          backgroundColor: "#91eafe",
          height: "17rem",
          width: "18rem",
          padding: "10px",
          fontFamily: "'Fredoka One', cursive",
          fontSize: "16px",
          color: "#212121",
          borderRadius: "10px",
          border: "none",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          overflowY: "scroll",
          scrollbarWidth: "none", // Firefox
        }}
        ref={containerRef}
      >
        <p>Enter a question about Pokémon!</p>
      </div>
    );
  }

  const followUps = Array.from({ length: 10 }, (_, i) => AiResponseObject[(i + 1).toString()]);

  return (
    <div
      ref={containerRef}
      style={{
        backgroundColor: "#91eafe",
        height: "17rem",
        width: "18rem",
        padding: "10px",
        fontFamily: "'Fredoka One', cursive",
        fontSize: "16px",
        color: "#212121",
        borderRadius: "10px",
        border: "none",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        overflowY: "scroll",
        scrollbarWidth: "none", // Firefox
        msOverflowStyle: "none", // IE/Edge
      }}
    >
      {/* Chrome / Edge / Safari */}
      <style>
        {`
          div::-webkit-scrollbar {
            display: none;
          }
        `}
      </style>

      <p
        style={{
          fontSize: "18px",
          fontWeight: "bold",
          marginBottom: "12px",
          textAlign: "center",
          width: "100%",
        }}
      >
        {AiResponseObject.response}
      </p>

      {followUps.some(Boolean) && (
        <>
          <h3
            style={{
              fontSize: "14px",
              color: "#555",
              marginBottom: "6px",
              alignSelf: "flex-start",
            }}
          >
            Follow-up Suggestions:
          </h3>

          <ol
            style={{
              paddingLeft: "20px",
              fontSize: "14px",
              margin: 0,
              alignSelf: "flex-start",
            }}
          >
            {followUps.map(
              (question, index) =>
                question && (
                  <li key={index} style={{ marginBottom: "6px" }}>
                    {question}
                  </li>
                )
            )}
          </ol>
        </>
      )}
    </div>
  );
}
