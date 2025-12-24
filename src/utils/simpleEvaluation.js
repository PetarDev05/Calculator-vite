import {
  addition,
  subtraction,
  multiplication,
  division,
} from "./simpleCalculations.js";

export const simpleEvaluation = (accumulator, operator, input) => {
  let result;
  const numericInput = Number(input);
  switch (operator) {
    case "÷":
      result = division(accumulator, numericInput);
      break;
    case "×":
      result = multiplication(accumulator, numericInput);
      break;
    case "-":
      result = subtraction(accumulator, numericInput);
      break;
    case "+":
      result = addition(accumulator, numericInput);
      break;
    default:
      break;
  }

  return result;
};
