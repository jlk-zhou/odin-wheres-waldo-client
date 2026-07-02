import PropTypes from "prop-types";
import React from "react";
import { Link } from "react-router";
import useToggleVisibility from "../hooks/useToggleVisibility";
import Stopwatch from "../components/Stopwatch";
import CharactersStatusBar from "../components/CharactersStatusBar";
import ArtistCredit from "../components/ArtistCredit";
import CharacterSelectionButton from "../components/CharacterSelectionButtons"

function DuringGame({ characters, artist, illustration }) {
  const dimension = {
    x: illustration.widthPx,
    y: illustration.heightPx,
  };

  const { coordinates, isVisible, handleClick } =
    useToggleVisibility(dimension);

  return (
    <div className={`relative`}>
      <CharactersStatusBar characters={characters} />
      <img
        className={`top-0 w-screen`}
        id="game-map"
        src={illustration.resourceUrl}
        alt={illustration.name}
        onClick={handleClick}
      />
      {isVisible && (
        <CharacterSelectionButton
          characters={characters}
          coordinates={coordinates}
          illustration={illustration}
          onClick={handleClick}
        />
      )}
      <div className={`sticky bottom-0`}>
        <Stopwatch />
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
};

export default DuringGame;
