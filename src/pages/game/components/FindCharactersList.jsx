import React from "react";
import PropTypes from "prop-types";

function FindCharactersListItem({ name, icon }) {
  return (
    <div className={`flex items-center gap-5`}>
      <img className={`size-15`} src={icon} alt={name} />
      <p className={`font-orbit text-xl`}>{name}</p>
    </div>
  );
}

export default function FindCharactersList({ characters }) {
  return (
    <ul className={`flex flex-col items-start justify-center gap-5`}>
      {characters.map((character) => {
        return (
          <li key={character.id}>
            <FindCharactersListItem
              name={character.name}
              icon={character.imageUrl}
            />
          </li>
        );
      })}
    </ul>
  );
}

FindCharactersListItem.propTypes = {
  name: PropTypes.string,
  icon: PropTypes.string,
};

FindCharactersList.propTypes = {
  characters: PropTypes.array,
};
