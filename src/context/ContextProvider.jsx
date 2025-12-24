import { useEffect, useReducer, useState } from "react";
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

  const reducer = (state, { type, payload }) => {
    switch (type) {
      case "NUMBER":
        return { ...state, input: state.input + payload };
      case "SIMPLE":
        break;
      case "POINT":
        break;
      case "EVALUATE":
        break;
      case "REMOVE":
        break;

      default:
        return state;
    }
  };

  const [{ accumulator, operator, input }, dispatch] = useReducer(reducer, {
    accumulator: null,
    operator: null,
    input: "",
  });

  useEffect(() => {
    console.log("===================");
    console.log("ACCUMULATOR: ", accumulator);
    console.log("OPERATOR: ", operator);
    console.log("INPUT: ", input);
    console.log("===================");
  }, [accumulator, operator, input]);

  const display = (accumulator, operator, input) => {
    if (input !== "") {
      return `${accumulator ?? ""}${operator ?? ""}${input}`;
    }

    if (operator !== null) {
      return `${accumulator ?? ""}${operator}`;
    }

    if (accumulator !== null) {
      return String(accumulator);
    }

    return "0";
  };

  const value = {
    theme,
    operate,
    toggleTheme,
    accumulator,
    operator,
    input,
    dispatch,
    display,
  };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

export default ContextProvider;
