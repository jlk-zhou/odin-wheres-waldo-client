import { useState } from "react";

export default function useClickCoordinates(dimension) {
  const [coordinates, setCoordinates] = useState(null);

  const handleClick = () => {
    setCoordinates({
      x: (event.clientX / dimension.width) * 100,
      y: (event.clientY / dimension.height) * 100,
    });
  };

  return [coordinates, handleClick]; 
}
