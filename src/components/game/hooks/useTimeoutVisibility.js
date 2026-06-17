import { useEffect, useState } from "react";

export default function useTimeoutVisibility(ms) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, ms);
    return () => clearTimeout(timer); 
  }, [ms]);

  return isVisible;
}
