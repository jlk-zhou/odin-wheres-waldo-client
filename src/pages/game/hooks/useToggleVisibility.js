import { useState } from "react";

function useToggleVisibility(initialVisibility = false) {
  const [isVisible, setIsVisible] = useState(initialVisibility);
  const toggle = () => {
    setIsVisible(isVisible ? false : true);
  }
  return [isVisible, toggle];
}

export default useToggleVisibility;
