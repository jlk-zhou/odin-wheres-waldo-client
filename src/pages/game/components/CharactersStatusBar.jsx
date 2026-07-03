import React from "react"; 
import PropTypes from "prop-types";

function StatusBarItem ({ character }) {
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

export default function CharactersStatusBar ({ characters }) {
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
                <StatusBarItem character={character} />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

StatusBarItem.propTypes = {
  character: PropTypes.object,
};

CharactersStatusBar.propTypes = {
  characters: PropTypes.array,
};