import PropTypes from "prop-types";
import React from "react";
import { Link } from "react-router";
import useToggleCharacterSelector from "../hooks/useToggleCharacterSelector";
import Stopwatch from "../components/Stopwatch";
import CharactersStatusBar from "../components/CharactersStatusBar";
import ArtistCredit from "../components/ArtistCredit";
import CharacterSelectionButton from "../components/CharacterSelectionButtons";

function DuringGame({
  illustration,
  characters,
  artist,
  totalSeconds,
  milliseconds,
  startStopwatch,
  goToNextState,
}) {
  // States and hooks
  const mapDimension = {
    width: illustration.widthPx,
    height: illustration.heightPx,
  };
  const { target, position, selectorsOn, handleToggle, handleSelection } =
    useToggleCharacterSelector(mapDimension);

  return (
    <div className={`relative`}>
      <CharactersStatusBar
        characters={characters}
        goToNextState={goToNextState}
      />
      <img
        className={`top-0 w-screen`}
        id="game-map"
        src={illustration.resourceUrl}
        alt={illustration.name}
        onClick={handleToggle}
      />
      {selectorsOn && (
        <CharacterSelectionButton
          illustration={illustration}
          characters={characters}
          target={target}
          position={position}
          handleSelection={handleSelection}
        />
      )}
      <div className={`sticky bottom-0`}>
        <Stopwatch
          totalSeconds={totalSeconds}
          milliseconds={milliseconds}
          startStopwatch={startStopwatch}
        />
        <Link
          className={`absolute right-4 bottom-5 flex h-12 w-25 items-center justify-center border-2 text-white`}
          to={"/"}
        >
          <div className={`absolute inset-0 backdrop-brightness-50`}></div>
          <p className={`z-1`}>Main Menu</p>
        </Link>
        <ArtistCredit artist={artist} />
      </div>
    </div>
  );
}

DuringGame.propTypes = {
  characters: PropTypes.array,
  artist: PropTypes.object,
  illustration: PropTypes.object,
  totalSeconds: PropTypes.number,
  milliseconds: PropTypes.number,
  startStopwatch: PropTypes.func,
  goToNextState: PropTypes.func,
};

export default DuringGame;
