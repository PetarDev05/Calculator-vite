import { useEffect, useReducer, useState } from "react";
import { Context } from "./Context.jsx";
import { simpleEvaluation } from "../utils/simpleEvaluation.js";
import { complexEvaluation } from "../utils/complexEvaluation.js";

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

  const reducer = (state, { type, payload }) => {
    switch (type) {
      case "NUMBER":
        if ((state.accumulator || state.accumulator === 0) && !state.operator) {
          return { ...state, accumulator: null, input: payload };
        }
        return { ...state, input: state.input + payload };

      case "SIMPLE":
        if (!state.accumulator) {
          return {
            ...state,
            accumulator: Number(state.input ? state.input : "0"),
            operator: payload,
            input: "",
          };
        } else {
          if (state.operator) {
            if (!state.input) {
              return {
                ...state,
                operator: payload,
              };
            } else {
              const result = simpleEvaluation(
                state.accumulator,
                state.operator,
                state.input
              );

              return {
                ...state,
                accumulator: result,
                operator: payload,
                input: "",
              };
            }
          }

          return { ...state, operator: payload };
        }

      case "COMPLEX":
        if (state.operator) {
          return state;
        }

        if (!state.accumulator && !state.input) {
          return state;
        }

        if (!state.accumulator && state.accumulator !== 0) {
          const result = complexEvaluation(payload, Number(state.input));
          return { ...state, accumulator: Number(result), input: "" };
        } else {
          const result = complexEvaluation(payload, state.accumulator);
          return { ...state, accumulator: Number(result), input: "" };
        }

      case "POINT":
        if (!state.accumulator && state.accumulator !== 0) {
          if (state.input) {
            return { ...state, input: state.input + payload };
          } else {
            return { ...state, input: "0" + payload };
          }
        } else {
          if (!state.operator) {
            return { ...state, accumulator: null, input: "0" + payload };
          } else {
            if (state.input) {
              return { ...state, input: state.input + payload };
            } else {
              return { ...state, input: "0" + payload };
            }
          }
        }

      case "EVALUATE":
        if (
          (!state.accumulator && state.accumulator !== 0) ||
          !state.operator ||
          !state.input
        ) {
          return state;
        } else {
          const result = simpleEvaluation(
            state.accumulator,
            state.operator,
            state.input
          );

          return {
            ...state,
            accumulator: result,
            operator: null,
            input: "",
          };
        }

      case "REMOVE":
        if (payload === "clear") {
          return { ...state, accumulator: null, operator: null, input: "" };
        } else {
          const newInput = state.input.slice(0, -1);
          return { ...state, input: newInput };
        }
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

  const value = {
    theme,
    toggleTheme,
    accumulator,
    operator,
    input,
    dispatch,
  };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

export default ContextProvider;
