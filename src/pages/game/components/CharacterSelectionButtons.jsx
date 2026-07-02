import PropTypes from "prop-types";

function SelectionButton({ name, id, icon, coordinates, illustration }) {
  const handleClick = async (event) => {
    const mapElement = event.currentTarget.previousElementSibling; 
    const clickedCoordinates = {
      x:
        event.pageX, 
      y:
        event.pageY
    };
    // const found = await getFoundCharacter(
    //   illustration.id,
    //   id,
    //   clickedCoordinates,
    // );
    console.log(mapElement); 
    console.log(clickedCoordinates);
    // console.log(found);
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
  characters,
  coordinates,
  illustration,
  onClick,
}) {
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
              <SelectionButton
                name={character.name}
                id={character.id}
                icon={character.imageUrl}
                illustration={illustration}
                coordinates={coordinates}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

SelectionButton.propTypes = {
  name: PropTypes.string,
  id: PropTypes.string, 
  icon: PropTypes.string,
  coordinates: PropTypes.object,
};

CharacterSelectionButtons.propTypes = {
  characters: PropTypes.array,
  coordinates: PropTypes.object,
  illustration: PropTypes.object, 
  onClick: PropTypes.func.isRequired,
};
