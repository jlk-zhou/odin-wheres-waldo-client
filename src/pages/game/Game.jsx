import React, { useState } from "react";

import { useLoaderData, useOutletContext, useParams } from "react-router";
import PreGame from "./game-stages/PreGame";
import DuringGame from "./game-stages/DuringGame";
import PostGame from "./game-stages/PostGame";

function Game() {
  const [gameState, setGameState] = useState("post");
  const handleClosePreGame = () => {
    setGameState("during");
  };

  const params = useParams();
  const illustration = useOutletContext().find(
    (illustration) => (illustration.id = params.illustrationId),
  );

  const result = useLoaderData();
  const characters = result.characters; 
  const artist = result.artist; 

  console.log(gameState); 

  return (
    <div className={`relative h-screen`}>
      {gameState === "pre" && (
        <PreGame
          characters={characters}
          onClick={handleClosePreGame}
        />
      )}
      {gameState === "during" && (
        <DuringGame characters={characters} artist={artist} illustration={illustration} />
      )}
      {gameState === "post" && <PostGame />}
    </div>
  );
}

export default Game;
