import { useRef, useState, useLayoutEffect } from "react";

export default function useToggleCharacterSelector(
  mapDimension,
  foundDisplay,
  setFoundDisplay,
  initialVisibility = false,
) {
  // Target is the pixel coordinate used to find the character
  const [target, setTarget] = useState({ x: 0, y: 0 });
  // Position is the raw coordinate for placing the element
  // Position might or might not equal to target
  const [position, setPosition] = useState({ x: 0, y: 0 });
  // Controls visibility of element
  const [selectorsOn, setSelectorsOn] = useState(initialVisibility);

  // Threashold dimensions of element over which it gets repositioned
  // This is so that element doesn't go over viewport
  const ref = useRef(null);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    if (!selectorsOn || !ref.current) return;
    const { width, height } = ref.current.getBoundingClientRect();
    setWidth(width);
    setHeight(height);
  }, [selectorsOn, ref]);

  // Controls what happens when the map/canvas/illustration itself is clicked
  const handleToggle = (event) => {
    setSelectorsOn(selectorsOn ? false : true);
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
    if (window.innerWidth - event.clientX < width) {
      positionX = event.nativeEvent.pageX - width;
    } else {
      positionX = event.nativeEvent.pageX;
    }

    let positionY;
    if (window.innerHeight - event.clientY < height) {
      positionY = event.nativeEvent.pageY - height;
    } else {
      positionY = event.nativeEvent.pageY;
    }

    setPosition({ x: positionX, y: positionY });
    // Toggles the element's visibility
    setFoundDisplay(foundDisplay === "focused" ? null : "focused");
  };

  return { ref, target, position, selectorsOn, setSelectorsOn, handleToggle };
}
