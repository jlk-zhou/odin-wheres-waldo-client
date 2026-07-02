import { useState } from "react";

export default function useGameState() {
  const [gameState, setGameState] = useState("pre");

  const goToNextState = () => {
    switch (gameState) {
      case "pre":
        setGameState("during");
        break;
      case "during":
        setGameState("post");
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
