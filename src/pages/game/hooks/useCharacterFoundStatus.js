import { useState } from "react";
import getFoundCharacter from "../../../api/getFoundCharacter";

export default function useCharacterFoundStatus(
  characters,
  target,
  setSelectorsOn,
) {
  const initialFoundStatus = characters.map((character) => ({
    id: character.id,
    found: false,
  }));
  const [charactersFoundStatus, setCharactersFoundStatus] = useState([
    ...initialFoundStatus,
  ]);
  const [foundDisplay, setFoundDisplay] = useState(null);

  const handleSelection = async (event) => {
    event.stopPropagation();

    // This is the character being selected
    const characterId = event.currentTarget.dataset.characterId;
    const character = charactersFoundStatus.find(
      (character) => character.id === characterId,
    );

    // Toggle off character selector if character already found
    if (character.found === true) {
      setFoundDisplay("already");
      setSelectorsOn(false);
      return;
    }

    // If reached here, the character has yet to be found
    const illustrationId = event.currentTarget.dataset.illustrationId;

    // Query the backend through api
    const found = await getFoundCharacter(illustrationId, characterId, target);
    if (found.found === true) {
      const newFoundStatus = [...charactersFoundStatus].map((character) => {
        return character.id === characterId
          ? { id: characterId, found: true }
          : { ...character };
      });
      setCharactersFoundStatus(newFoundStatus);
      setFoundDisplay(true);
    } else {
      setFoundDisplay(false);
    }

    // Turn off any found display used by notifications and selector itself
    setSelectorsOn(false);
  };

  return { charactersFoundStatus, foundDisplay, handleSelection };
}
