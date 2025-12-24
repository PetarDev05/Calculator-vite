import { trimResult } from "./trimResult.js";

export const addition = (a, b) => {
  let result = a + b;
  return trimResult(String(result));
};

export const subtraction = (a, b) => {
  let result = a - b;
  return trimResult(String(result));
};

export const multiplication = (a, b) => {
  let result = a * b;
  return trimResult(String(result));
};

export const division = (a, b) => {
  if (b === 0) {
    return -1;
  }
  let result = a / b;
  return trimResult(String(result));
};
