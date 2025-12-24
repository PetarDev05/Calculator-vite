import { useState } from "react";
import { Context } from "./Context.jsx";

const ContextProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  const html = document.documentElement;

  const toggleTheme = () => {
    if (theme === "light") {
      html.classList.add("dark");
      setTheme("dark");
    } else {
      html.classList.remove("dark");
      setTheme("light");
    }
  };

  const operate = () => {};

  const value = {
    theme,
    operate,
    toggleTheme,
  };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

export default ContextProvider;
