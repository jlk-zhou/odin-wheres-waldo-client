import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import useToggleCharacterSelector from "../hooks/useToggleCharacterSelector";
import Stopwatch from "../components/Stopwatch";
import CharactersStatusBar from "../components/CharactersStatusBar";
import ArtistCredit from "../components/ArtistCredit";
import { CharacterSelectionButtons } from "../components/CharacterSelectionButtons";
import useCharacterFoundStatus from "../hooks/useCharacterFoundStatus";
import TargetCursor from "../components/TargetCursor";

function DuringGame({
  resource,
  illustration,
  characters,
  artist,
  totalSeconds,
  goToNextState,
}) {
  // States and hooks
  const [foundDisplay, setFoundDisplay] = useState(null);
  // Remove target, tick and cross completely instead of merely invisible
  useEffect(() => {
    if (foundDisplay === true || foundDisplay === false) {
      const timer = setTimeout(() => {
        setFoundDisplay(null);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [foundDisplay]);

  const mapDimension = {
    width: illustration.widthPx,
    height: illustration.heightPx,
  };
  const {
    ref,
    target,
    position,
    selectorsOn,
    selectorsVisible,
    setSelectorsOn,
    handleToggle,
  } = useToggleCharacterSelector(mapDimension, foundDisplay, setFoundDisplay);
  const { charactersFoundStatus, handleSelection } = useCharacterFoundStatus(
    characters,
    target,
    setSelectorsOn,
    setFoundDisplay,
  );

  // Props and data
  const foundCharacters = characters.filter((currentCharacter) => {
    const currentCharacterStatus = charactersFoundStatus.find(
      (character) => character.id === currentCharacter.id,
    );
    const found = currentCharacterStatus.found;
    return !found;
  });

  const allCharactersFound = charactersFoundStatus.every(
    (character) => character.found === true,
  );
  if (allCharactersFound) {
    goToNextState();
  }

  return (
    <div className={`relative`}>
      <CharactersStatusBar
        characters={characters}
        charactersFoundStatus={charactersFoundStatus}
      />
      <img
        className={`top-0 w-screen cursor-pointer`}
        id="game-map"
        src={resource}
        alt={illustration.name}
        onClick={handleToggle}
      />
      <TargetCursor
        target={target}
        illustration={illustration}
        foundDisplay={foundDisplay}
      />
      {selectorsOn && (
        <CharacterSelectionButtons
          ref={ref}
          illustration={illustration}
          characters={foundCharacters}
          selectorsVisible={selectorsVisible}
          position={position}
          handleSelection={handleSelection}
        />
      )}
      <div className={`sticky bottom-0`}>
        <Stopwatch totalSeconds={totalSeconds} />
        <Link
          className={`font-orbit absolute right-4 bottom-5 flex h-12 w-25 items-center justify-center border-2 text-gray-400 transition hover:text-white`}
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
  illustration: PropTypes.object,
  resource: PropTypes.string,
  characters: PropTypes.array,
  artist: PropTypes.object,
  totalSeconds: PropTypes.number,
  goToNextState: PropTypes.func,
};

export default DuringGame;
