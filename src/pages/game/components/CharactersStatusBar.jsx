import React from "react";
import PropTypes from "prop-types";
import { TiTick } from "react-icons/ti";

function StatusBarItem({ character, found }) {
  return (
    <div className={`relative`}>
      {found && (
        <div className={`absolute inset-0 backdrop-brightness-50`}>
          <TiTick className={`size-full fill-green-700`} />
        </div>
      )}
      <img
        className={`size-15`}
        src={character.imageUrl}
        alt={`is-${character.name}-found`}
      />
    </div>
  );
}

export default function CharactersStatusBar({
  characters,
  charactersFoundStatus,
}) {
  return (
    <div className={`sticky top-4`}>
      <div
        className={`absolute inset-0 top-0 z-1 mx-auto h-fit w-fit border-2 border-white p-3`}
      >
        <div className={`absolute inset-0 -z-1 backdrop-brightness-50`}></div>
        <ul className={`z-1 flex justify-between gap-3 text-white`}>
          {characters.map((character) => {
            const found = charactersFoundStatus.find(
              (target) => target.id === character.id,
            ).found;
            return (
              <li key={character.id}>
                <StatusBarItem character={character} found={found} />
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
  found: PropTypes.bool,
};

CharactersStatusBar.propTypes = {
  characters: PropTypes.array,
  charactersFoundStatus: PropTypes.array,
};
