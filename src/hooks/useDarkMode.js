import { useState } from "react";

export default function useDarkMode(initial = true) {
  const [darkMode, setDarkMode] = useState(initial);
  const toggleDarkMode = () => setDarkMode(!darkMode);
  return { darkMode, toggleDarkMode };
}
