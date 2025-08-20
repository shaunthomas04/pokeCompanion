import React, { useState, useEffect } from "react";
import { queryLlm, queryPokemon } from "../functions/ai_mode";

const selectScreenClick = (index, setScreenType, isClassic) => {
  switch (index) {
    case 0:
      isClassic && setScreenType("generalInfo");
      break;
    case 1:
      isClassic && setScreenType("stats");
      break;
    case 2:
      isClassic && setScreenType("effectiveness");
      break;
    case 3:
      isClassic && setScreenType("evolution");
      break;
    case 4:
      isClassic && setScreenType("moves");
      break;
    case 5:
      isClassic && setScreenType("locations");
      break;
    case 6:
      isClassic && setScreenType("training");
      break;
    case 7:
      isClassic && setScreenType("entries");
      break;
    case 8:
      isClassic && setScreenType("sprites");
      break;
    case 9:
      isClassic && setScreenType("cards");
      break;
    default:
      console.log("Clicked a non-existent button");
  }
};

export default function RightPanel({
  setScreenType,
  setLlmResponse,
  currentPokemonJsonState,
  pokemonJson,
  LlmResponse,
  isClassicMode,
  setIsClassicMode,
}) {
  const apiColor = isClassicMode ? "green" : "black";
  const llmColor = isClassicMode ? "black" : "green";

  const [buttonLabels, setButtonLabels] = useState([]);
  const [responseDictionary, setResponseDictionary] = useState({
    response: null,
    1: null,
    2: null,
    3: null,
    4: null,
    5: null,
    6: null,
    7: null,
    8: null,
    9: null,
    10: null,
  });
  const [userText, setUserText] = useState("");
  const [isLoading, setIsLoading] = useState(false); // NEW
  const [isInvalid, setIsInvalid] = useState(false); // NEW

  // Update button labels based on mode
  useEffect(() => {
    if (isClassicMode) {
      setButtonLabels([
        "General",
        "Stats",
        "Defense",
        "Evolution",
        "Moves",
        "Locations",
        "Training",
        "Entries",
        "Sprites",
        "Cards",
      ]);
    } else {
      setButtonLabels(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]);
    }
  }, [isClassicMode]);

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submitText();
    }
  }

  function handleYellowButtonClick() {
    submitText();
  }

  // Submit text for both modes
  async function submitText() {
    if (userText.trim() === "") return;
    const queryText = userText;
    setUserText("");
    setIsLoading(true); // show loading

    if (isClassicMode) {
      const responseData = await queryPokemon(queryText);
      setIsLoading(false);

      if (responseData.detail !== "Pokemon not found") {
        setIsInvalid(false);
        currentPokemonJsonState(responseData);
      } else {
        setIsInvalid(true);
        setScreenType("invalid");
      }
    } else {
      const responseData = await queryLlm(queryText);
      setIsLoading(false);

      if (responseData != null) {
        setResponseDictionary({
          response: responseData.response,
          1: responseData.follow_up_1,
          2: responseData.follow_up_2,
          3: responseData.follow_up_3,
          4: responseData.follow_up_4,
          5: responseData.follow_up_5,
          6: responseData.follow_up_6,
          7: responseData.follow_up_7,
          8: responseData.follow_up_8,
          9: responseData.follow_up_9,
          10: responseData.follow_up_10,
        });
      }
    }
  }

  // Submit a follow-up question in AI mode
  async function submitFollowUpQuestion(followUpIndex) {
    const followUpKey = followUpIndex.toString();
    const queryText = responseDictionary[followUpKey];

    if (queryText != null && queryText.trim() !== "") {
      setIsLoading(true);
      const responseData = await queryLlm(queryText);
      setIsLoading(false);

      setResponseDictionary({
        response: responseData.response,
        1: responseData.follow_up_1,
        2: responseData.follow_up_2,
        3: responseData.follow_up_3,
        4: responseData.follow_up_4,
        5: responseData.follow_up_5,
        6: responseData.follow_up_6,
        7: responseData.follow_up_7,
        8: responseData.follow_up_8,
        9: responseData.follow_up_9,
        10: responseData.follow_up_10,
      });
    }
  }

  // Push AI responses up
  useEffect(() => {
    setLlmResponse(responseDictionary);
  }, [responseDictionary]);

  // Decide screen based on state
  useEffect(() => {
    if (isLoading) {
      setScreenType("loading");
      return;
    }

    if (isInvalid) {
      return;
    }

    if (!isClassicMode) {
      if (LlmResponse == null || LlmResponse.response == null) {
        setScreenType("aiHome");
      } else {
        setScreenType("ai");
      }
    } else {
      if (!pokemonJson) {
        setScreenType("classicHome");
      } else {
        setScreenType("generalInfo");
      }
    }
  }, [isClassicMode, LlmResponse, pokemonJson, isLoading]);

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
            placeholder={
              isClassicMode
                ? "Enter in a Pokemon..."
                : "Got a Pokémon question?..."
            }
            id="text-area"
            value={userText}
            onChange={(e) => setUserText(e.target.value)}
            onKeyDown={handleKeyDown}
          ></textarea>

          <div className="blue-button-container">
            {buttonLabels.map((label, i) => (
              <div
                className="blue-button"
                id={`blue-button-${i + 1}`}
                key={i}
                onClick={() =>
                  isClassicMode
                    ? selectScreenClick(i, setScreenType, isClassicMode)
                    : submitFollowUpQuestion(i + 1)
                }
              >
                <span>{label}</span>
              </div>
            ))}
          </div>

          <div className="misc-container">
            <div className="gray-button-container">
              <div
                className="gray-button"
                id="api-toggle-button"
                onClick={() => setIsClassicMode(true)}
              >
                <span>Classic</span>
              </div>
              <div
                className="gray-button"
                id="llm-toggle-button"
                onClick={() => setIsClassicMode(false)}
              >
                <span>AI</span>
              </div>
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
              <div
                className="yellow-button"
                id="yellow-enter-button"
                onClick={handleYellowButtonClick}
              ></div>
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
