import { square, sqrt, by100, change } from "./complexCalculations.js";

export const complexEvaluation = (operator, numericValue) => {
  let result;
  switch (operator) {
    case "square":
      result = square(numericValue);
      break;
    case "sqrt":
      result = sqrt(numericValue);
      break;
    case "by100":
      result = by100(numericValue);
      break;
    case "change":
      result = change(numericValue);
      break;
    default:
      break;
  }

  return result;
};
