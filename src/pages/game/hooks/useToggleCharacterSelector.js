import { useRef, useState, useLayoutEffect } from "react";

export default function useToggleCharacterSelector(
  mapDimension,
  foundDisplay,
  setFoundDisplay,
) {
  // Target is the pixel coordinate used to find the character
  const [target, setTarget] = useState({ x: 0, y: 0 });
  // Position is the raw coordinate for placing the element
  // Position might or might not equal to target
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [clientPosition, setClientPosition] = useState({ x: 0, y: 0 });
  const [pagePosition, setPagePosition] = useState({ x: 0, y: 0 });

  // Controls visibility of element
  const [selectorsOn, setSelectorsOn] = useState(false);
  const [selectorsVisible, setSelectorsVisible] = useState(false);

  // Threashold dimensions of element over which it gets repositioned
  // This is so that element doesn't go over viewport
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (!selectorsOn || !ref.current) {
      setSelectorsVisible(false);
      return;
    }

    const { width: selectorWidth, height: selectorHeight } =
      ref.current.getBoundingClientRect();

    // Position coordinates don't need to be scaled in contrast
    let positionX;
    if (window.innerWidth - clientPosition.x < selectorWidth) {
      positionX = pagePosition.x - selectorWidth;
    } else {
      positionX = pagePosition.x;
    }

    let positionY;
    if (window.innerHeight - clientPosition.y < selectorHeight) {
      positionY = pagePosition.y - selectorHeight;
    } else {
      positionY = pagePosition.y;
    }

    setPosition({ x: positionX, y: positionY });
    setSelectorsVisible(true);
  }, [clientPosition, pagePosition, selectorsOn]);

  // Controls what happens when the map/canvas/illustration itself is clicked
  const handleToggle = (event) => {
    const nextSelectorsOn = !selectorsOn;
    setSelectorsOn(nextSelectorsOn);

    if (!nextSelectorsOn) {
      setSelectorsVisible(false);
    }

    // Scale target coordinate according to map actual pixel size
    setTarget({
      x:
        (event.nativeEvent.pageX / event.target.offsetWidth) *
        mapDimension.width,
      y:
        (event.nativeEvent.pageY / event.target.offsetHeight) *
        mapDimension.height,
    });
    setClientPosition({
      x: event.clientX,
      y: event.clientY,
    });
    setPagePosition({
      x: event.nativeEvent.pageX,
      y: event.nativeEvent.pageY,
    });

    // Toggles the element's visibility
    setFoundDisplay(foundDisplay === "focused" ? null : "focused");
  };

  return {
    ref,
    target,
    position,
    selectorsOn,
    selectorsVisible,
    setSelectorsOn,
    handleToggle,
  };
}
