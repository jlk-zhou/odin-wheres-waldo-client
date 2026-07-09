import React from "react";

import { useLoaderData, useOutletContext, useParams } from "react-router";
import PreGame from "./game-stages/PreGame";
import DuringGame from "./game-stages/DuringGame";
import PostGame from "./game-stages/PostGame";
import useGameState from "./hooks/useGameState";
import { useStopwatch } from "react-timer-hook";

function Game() {
  // States and hooks
  const { totalSeconds, milliseconds, start, pause } = useStopwatch({
    autoStart: false,
    interval: 20,
  });
  const { gameState, goToNextState } = useGameState(start, pause);

  // Data and props
  const result = useLoaderData();
  const characters = result.characters;
  const artist = result.artist;
  const params = useParams();
  const illustration = useOutletContext().find(
    (illustration) => (illustration.id = params.illustrationId),
  );

  // Component Composition
  return (
    <div className={`relative h-screen`}>
      {gameState === "pre" && (
        <PreGame characters={characters} onClick={goToNextState} />
      )}
      {gameState === "during" && (
        <DuringGame
          illustration={illustration}
          characters={characters}
          artist={artist}
          totalSeconds={totalSeconds}
          goToNextState={goToNextState}
        />
      )}
      {gameState === "post" && (
        <PostGame
          totalSeconds={totalSeconds}
          milliseconds={milliseconds}
        />
      )}
    </div>
  );
}

export default Game;
