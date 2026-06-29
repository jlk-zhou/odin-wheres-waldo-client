import PropTypes from "prop-types";
import React from "react";
import { Link } from "react-router";
import useToggleVisibility from "../hooks/useToggleVisibility";

function ChooseCharacterButton({ name, icon }) {
  return (
    <button
      className={`
      relative
      border-2
      w-full
      h-full
      flex
      items-center
      cursor-pointer
    `}
    >
      <div
        className={`
          absolute
          inset-0
          size-full
          backdrop-brightness-50
          -z-1
        `}
      ></div>
      <img
        className={`
          m-2
          size-15
        `}
        src={icon}
        alt={`choose-${name}`}
      />
    </button>
  );
}

function ChooseCharacterMenu({ characters, coordinates, onClick }) {
  return (
    <div
      className={`
      absolute
      text-white
      z-2
    `}
      style={{
        left: `${coordinates.x}px`,
        top: `${coordinates.y}px`,
      }}
    >
      <ul
        className={`
          flex
          flex-col
          justify-stretch
          items-stretch
          w-fit
          h-fit
        `}
        style={{
          height: "250px",
        }}
      >
        {characters.map((character) => {
          return (
            <li
              className={`
              grow
            `}
              key={character.id}
              onClick={onClick}
            >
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
    <div className={`
      absolute
      bottom-4
      left-4
      border-2
      text-white
      p-2
    `}>
      <div className={`
          absolute
          inset-0
          backdrop-brightness-50
          -z-1
        `}></div>
      <p className={`
          text-xl
        `}>00:00:00</p>
    </div>
  )
}

function CharacterFoundStatus({ character }) {
  return (
    <div>
      <img
        className={`
        size-15
        `}
        src={character.imageUrl}
        alt={character.name}
      />
    </div>
  );
}

function CharactersFoundStatus({ characters }) {
  return (
    <div className={`
      sticky
      top-4
    `}>
      <div
        className={`
        absolute
        inset-0
        z-1
        top-0
        border-2
        border-white
        w-fit
        h-fit
        mx-auto
        p-3
    `}
      >
        <div
          className={`
          absolute
          inset-0
          backdrop-brightness-50
          -z-1
        `}
        ></div>
        <ul
          className={`
          flex
          justify-between
          gap-3
          text-white
          z-1
        `}
        >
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
    <div
      className={`
      relative
    `}
      onClick={handleClick}
    >
      <CharactersFoundStatus characters={characters} />
      <img
        className={`
          w-screen
          inset-0
          top-0
          
        `}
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
      <div
        className={`
          sticky
          bottom-0
        `}
      >
        <Stopwatch />
        <Link
          className={`
          absolute
          bottom-4
          right-4
          flex
          justify-center
          items-center
          w-25
          h-10
          text-white
          border-2
        `}
          to={"/"}
        >
          <div
            className={`
              absolute
              inset-0
              backdrop-brightness-50
            `}
          ></div>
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
