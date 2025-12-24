import { trimResult } from "./trimResult.js";

export const addition = (a, b) => {
  const result = a + b;
  return trimResult(String(result));
};

export const subtraction = (a, b) => {
  const result = a - b;
  return trimResult(String(result));
};

export const multiplication = (a, b) => {
  const result = a * b;
  return trimResult(String(result));
};

export const division = (a, b) => {
  if (b === 0) {
    return -1;
  }
  const result = a / b;
  return trimResult(String(result));
};
