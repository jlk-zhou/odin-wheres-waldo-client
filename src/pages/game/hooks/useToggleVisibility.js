import { useState } from "react";

function useToggleVisibility(dimension, initialVisibility = false) {
  const [coordinates, setCoordinates] = useState({x: 0, y: 0});
  const [isVisible, setIsVisible] = useState(initialVisibility);

  const widthPx = 100;
  const heightPx = 270;

  const handleClick = (event) => {
    console.log(event.nativeEvent.target); 
    let x;
    if (window.innerWidth - event.clientX < widthPx) {
      x = event.nativeEvent.pageX - widthPx;
    } else {
      x = event.nativeEvent.pageX;
    }

    let y;
    if (window.innerHeight - event.clientY < heightPx) {
      y = event.nativeEvent.pageY - heightPx;
    } else {
      y = event.nativeEvent.pageY;
    }

    setCoordinates({
      x: x,
      y: y,
    });
    setIsVisible(isVisible ? false : true);
  }; 

  return { coordinates, isVisible, handleClick };
}

export default useToggleVisibility;
