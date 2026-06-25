import React from "react";
import PropTypes from "prop-types";

function Character({ name, icon }) {
  return (
    <div
      className={`
          flex
          items-center
          gap-5 
        `}
    >
      <img
        className={`
          size-15
        `}
        src={icon}
        alt={name}
      />
      <p
        className={`
            text-xl
          `}
      >
        {name}
      </p>
    </div>
  );
}

function FindTheseCharacters({ characters, onClick }) {
  return (
    <div
      className={`
      absolute
      inset-0
      flex
      flex-col
      justify-evenly
      items-center
      w-screen
      h-screen
      bg-black
      text-white
    `}
    >
      <h1
        className={`
          text-2xl
        `}
      >
        Find These Characters:
      </h1>
      <ul
        className={`
          flex
          flex-col
          justify-center
          items-start
          gap-5
        `}
      >
        {characters.map((character) => {
          return (
            <li key={character.id}>
              <Character name={character.name} icon={character.imageUrl} />
            </li>
          );
        })}
      </ul>
      <button
        className={`
          border-2
          w-20
          h-10
          text-xl
          cursor-pointer
        `}
        onClick={onClick}
      >
        Go!
      </button>
    </div>
  );
}

Character.propTypes = {
  name: PropTypes.string,
  icon: PropTypes.string,
};

FindTheseCharacters.propTypes = {
  characters: PropTypes.array,
  onClick: PropTypes.func,
};

export default FindTheseCharacters;
