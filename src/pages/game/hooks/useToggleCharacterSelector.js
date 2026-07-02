import { useState } from "react";
import getFoundCharacter from "../../../api/getFoundCharacter";

export default function useToggleCharacterSelector(mapDimension, initialVisibility = false) {
  // Target is the pixel coordinate used to find the character
  const [target, setTarget] = useState({ x: 0, y: 0 });
  // Position is the raw coordinate for placing the element
  // Position might or might not equal to target
  const [position, setPosition] = useState({ x: 0, y: 0 });
  // Controls visibility of element
  const [selectorsOn, setSelectorsOn] = useState(initialVisibility);

  // Threashold dimensions of element over which it gets repositioned
  // This is so that element doesn't go over viewport
  const widthPx = 100;
  const heightPx = 270;

  // Controls what happens when the map/canvas/illustration itself is clicked
  const handleToggle = (event) => {
    // Reset target and position only if turning selector from off to on
    if (!selectorsOn) {
      // Scale target coordinate according to map actual pixel size
      setTarget({
        x:
          (event.nativeEvent.pageX / event.target.offsetWidth) *
          mapDimension.width,
        y:
          (event.nativeEvent.pageY / event.target.offsetHeight) *
          mapDimension.height,
      });

      // Position coordinates don't need to be scaled in contrast
      let positionX;
      if (window.innerWidth - event.clientX < widthPx) {
        positionX = event.nativeEvent.pageX - widthPx;
      } else {
        positionX = event.nativeEvent.pageX;
      }

      let positionY;
      if (window.innerHeight - event.clientY < heightPx) {
        positionY = event.nativeEvent.pageY - heightPx;
      } else {
        positionY = event.nativeEvent.pageY;
      }

      setPosition({ x: positionX, y: positionY });
    }
    // Toggles the element's visibility
    setSelectorsOn(selectorsOn ? false : true);
  };

  const handleSelection = async (event) => {
    event.stopPropagation(); 
    const illustrationId = event.currentTarget.dataset.illustrationId; 
    const characterId = event.currentTarget.dataset.characterId; 
    const found = await getFoundCharacter(illustrationId, characterId, target);
    console.log(found); 
    setSelectorsOn(false); 
  }

  return { target, position, selectorsOn, handleToggle, handleSelection };
}
