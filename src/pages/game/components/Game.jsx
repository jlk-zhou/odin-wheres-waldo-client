import React, { useState } from "react";

import { useLoaderData, useOutletContext, useParams } from "react-router";
import MainGameArea from "./MainGameArea";
import Result from "./Result";
import FindTheseCharacters from "./PreGame";

function Game() {
  const [gameState, setGameState] = useState("pre");
  const handleClosePreGame = () => {
    setGameState("during");
  };

  const params = useParams();
  const illustration = useOutletContext().find(
    (illustration) => (illustration.id = params.illustrationId),
  );

  const characters = useLoaderData();

  return (
    <div
      className={`
      relative
      h-screen
    `}
    >
      {gameState === "pre" && (
        <FindTheseCharacters
          characters={characters}
          onClick={handleClosePreGame}
        />
      )}
      {gameState === "during" && <MainGameArea characters={characters} illustration={illustration} />} 
      {gameState === "result" && <Result />}
    </div>
  );
}

export default Game;
