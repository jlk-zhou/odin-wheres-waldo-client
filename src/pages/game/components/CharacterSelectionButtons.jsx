import React, { forwardRef } from "react";
import PropTypes from "prop-types";

function SelectionButton({ character, illustrationId, handleSelection }) {
  return (
    <button
      onClick={handleSelection}
      className={`relative flex size-full cursor-pointer items-center border-2 font-orbit`}
      data-character-id={character.id}
      data-illustration-id={illustrationId}
    >
      <div
        className={`absolute inset-0 -z-1 size-full backdrop-brightness-50`}
      ></div>
      <img
        className={`m-2 size-15`}
        src={character.imageUrl}
        alt={`choose-${character.name}`}
      />
      <p className={`hidden sm:block text-lg px-3 text-center w-full`} >{character.name}</p>
    </button>
  );
}

export const CharacterSelectionButtons = forwardRef(
  function CharacterSelectionButtons(
    { illustration, characters, selectorsVisible, position, handleSelection },
    ref,
  ) {
    return (
      <>
        <div
          className={`absolute z-2 text-white`}
          style={{
            left: `${position.x}px`,
            top: `${position.y}px`,
            visibility: selectorsVisible ? "visible": "hidden"
          }}
        >
          <ul ref={ref} className={`flex size-fit flex-col`}>
            {characters.map((character) => {
              return (
                <li className={`grow`} key={character.id}>
                  <SelectionButton
                    character={character}
                    illustrationId={illustration.id}
                    handleSelection={handleSelection}
                  />
                </li>
              );
            })}
          </ul>
        </div>
      </>
    );
  },
);

SelectionButton.propTypes = {
  character: PropTypes.object,
  illustrationId: PropTypes.string,
  handleSelection: PropTypes.func,
};

CharacterSelectionButtons.propTypes = {
  illustration: PropTypes.object,
  characters: PropTypes.array,
  selectorsVisible: PropTypes.bool, 
  position: PropTypes.object,
  handleSelection: PropTypes.func,
};
