import { useState } from "react";

export default function useGameState(start, pause) {
  const [gameState, setGameState] = useState("post");

  const goToNextState = () => {
    switch (gameState) {
      case "pre":
        setGameState("during");
        start(); 
        break;
      case "during":
        setGameState("post");
        pause(); 
        break;
      case "post":
        setGameState("pre");
        break;
      default:
        break;
    }
  };

  return { gameState, goToNextState };
}
