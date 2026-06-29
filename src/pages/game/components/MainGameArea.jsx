import PropTypes from "prop-types";
import React from "react";
import { Link } from "react-router";
import useToggleVisibility from "../hooks/useToggleVisibility";

function ChooseCharacterButton({ name, icon }) {
  return (
    <button
      className={`relative flex h-full w-full cursor-pointer items-center border-2`}
    >
      <div
        className={`absolute inset-0 -z-1 size-full backdrop-brightness-50`}
      ></div>
      <img className={`m-2 size-15`} src={icon} alt={`choose-${name}`} />
    </button>
  );
}

function ChooseCharacterMenu({ characters, coordinates, onClick }) {
  return (
    <div
      className={`absolute z-2 text-white`}
      style={{
        left: `${coordinates.x}px`,
        top: `${coordinates.y}px`,
      }}
    >
      <ul
        className={`flex h-fit w-fit flex-col items-stretch justify-stretch`}
        style={{
          height: "250px",
        }}
      >
        {characters.map((character) => {
          return (
            <li className={`grow`} key={character.id} onClick={onClick}>
              <ChooseCharacterButton
                name={character.name}
                icon={character.imageUrl}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Stopwatch() {
  return (
    <div className={`absolute bottom-4 left-4 border-2 p-2 text-white`}>
      <div className={`absolute inset-0 -z-1 backdrop-brightness-50`}></div>
      <p className={`text-xl`}>00:00:00</p>
    </div>
  );
}

function CharacterFoundStatus({ character }) {
  return (
    <div>
      <img
        className={`size-15`}
        src={character.imageUrl}
        alt={`is-${character.name}-found`}
      />
    </div>
  );
}

function CharactersFoundStatus({ characters }) {
  return (
    <div className={`sticky top-4`}>
      <div
        className={`absolute inset-0 top-0 z-1 mx-auto h-fit w-fit border-2 border-white p-3`}
      >
        <div className={`absolute inset-0 -z-1 backdrop-brightness-50`}></div>
        <ul className={`z-1 flex justify-between gap-3 text-white`}>
          {characters.map((character) => {
            return (
              <li key={character.id}>
                <CharacterFoundStatus character={character} />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function MainGameArea({ characters, illustration }) {
  const dimension = {
    x: illustration.widthPx,
    y: illustration.heightPx,
  };

  const { coordinates, isVisible, handleClick } =
    useToggleVisibility(dimension);

  return (
    <div className={`relative`} onClick={handleClick}>
      <CharactersFoundStatus characters={characters} />
      <img
        className={`inset-0 top-0 w-screen`}
        src={illustration.resourceUrl}
        alt={illustration.name}
      />
      {isVisible && (
        <ChooseCharacterMenu
          characters={characters}
          coordinates={coordinates}
          onClick={handleClick}
        />
      )}
      <div className={`sticky bottom-0`}>
        <Stopwatch />
        <Link
          className={`absolute right-4 bottom-4 flex h-10 w-25 items-center justify-center border-2 text-white`}
          to={"/"}
        >
          <div className={`absolute inset-0 backdrop-brightness-50`}></div>
          <p className={`z-1`}>Main Menu</p>
        </Link>
      </div>
    </div>
  );
}

CharacterFoundStatus.propTypes = {
  character: PropTypes.object,
};

CharactersFoundStatus.propTypes = {
  characters: PropTypes.array,
};

ChooseCharacterMenu.propTypes = {
  characters: PropTypes.array,
  coordinates: PropTypes.object,
  onClick: PropTypes.func.isRequired,
};

ChooseCharacterButton.propTypes = {
  name: PropTypes.string,
  icon: PropTypes.string,
};

MainGameArea.propTypes = {
  characters: PropTypes.array,
  illustration: PropTypes.object,
};

export default MainGameArea;
