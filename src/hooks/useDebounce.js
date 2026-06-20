import { useState, useEffect } from "react";

// --- Custom hook — debounces a value by `delay` ms ---
export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    // --- Cleanup cancels the pending timer when value changes (lifecycle: unmount / re-run) --- //
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
