import { createContext, useContext, useEffect } from "react";
import { useState } from "react";

export const ThemeContext = createContext();
export const UpdateThemeContext = createContext();

export const ThemeUpdater = () => useContext(UpdateThemeContext);

export const ThemeProvider = ({ children }) => {
  const [darkTheme, setDarkTheme] = useState(
    localStorage.getItem("theme")
      ? JSON.parse(localStorage.getItem("theme"))
      : false
  );

 useEffect(() => {
    localStorage.setItem('theme' , JSON.stringify(darkTheme));
 } , [darkTheme]);

  const toggleTheme = () => {
    setDarkTheme((prev) => !prev);
  };

  return (
    <ThemeContext.Provider value={darkTheme}>
      <UpdateThemeContext.Provider value={toggleTheme}>
        {children}
      </UpdateThemeContext.Provider>
    </ThemeContext.Provider>
  );
};
