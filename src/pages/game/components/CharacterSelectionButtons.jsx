import PropTypes from "prop-types";
import getFoundCharacter from "../../../api/getFoundCharacter";

function SelectionButton({ icon, name, id, illustration, target }) {
  const handleClick = async () => {
    const found = await getFoundCharacter(illustration.id, id, target);
    console.log(found);
  };
  return (
    <button
      onClick={handleClick}
      className={`relative flex h-full w-full cursor-pointer items-center border-2`}
    >
      <div
        className={`absolute inset-0 -z-1 size-full backdrop-brightness-50`}
      ></div>
      <img className={`m-2 size-15`} src={icon} alt={`choose-${name}`} />
    </button>
  );
}

export default function CharacterSelectionButtons({
  illustration,
  characters,
  position,
  onClick,
  target,
}) {
  return (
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
            <li className={`grow`} key={character.id} onClick={onClick}>
              <SelectionButton
                icon={character.imageUrl}
                illustration={illustration}
                name={character.name}
                id={character.id}
                target={target}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

SelectionButton.propTypes = {
  icon: PropTypes.string,
  name: PropTypes.string,
  id: PropTypes.string,
  illustration: PropTypes.object, 
  target: PropTypes.object,
};

CharacterSelectionButtons.propTypes = {
  characters: PropTypes.array,
  position: PropTypes.object,
  illustration: PropTypes.object,
  onClick: PropTypes.func,
  target: PropTypes.object,
};
