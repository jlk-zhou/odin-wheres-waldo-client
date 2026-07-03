import React from "react";
import PropTypes from "prop-types";
import { RiFocus3Line } from "react-icons/ri";

function SelectionButton({ character, illustrationId, handleSelection }) {
  return (
    <button
      onClick={handleSelection}
      className={`relative flex h-full w-full cursor-pointer items-center border-2`}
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
    </button>
  );
}

function TargetCursor({ target, illustration }) {
  return (
    <>
      <RiFocus3Line
        title="focused target"
        className={`absolute fill-white -translate-x-1/2 -translate-y-1/2 scale-200`}
        style={{
          left: `${target.x / illustration.widthPx * 100}%`,
          top: `${target.y / illustration.heightPx * 100}%`,
        }}
      />
    </>
  );
}

export default function CharacterSelectionButtons({
  illustration,
  characters,
  target,
  position,
  handleSelection,
}) {
  return (
    <>
      <TargetCursor target={target} illustration={illustration} />
      <div
        className={`absolute z-2 text-white`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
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
}

SelectionButton.propTypes = {
  character: PropTypes.object,
  illustrationId: PropTypes.string,
  handleSelection: PropTypes.func,
};

TargetCursor.propTypes = {
  target: PropTypes.object,
  illustration: PropTypes.object 
}

CharacterSelectionButtons.propTypes = {
  illustration: PropTypes.object,
  characters: PropTypes.array,
  target: PropTypes.object,
  position: PropTypes.object,
  handleSelection: PropTypes.func,
};
