import { trimResult } from "./trimResult.js";

export const square = (num) => {
  let result = num * num;
  return trimResult(String(result));
};

export const sqrt = (num) => {
  let result = Math.sqrt(num);
  return trimResult(String(result));
};

export const by100 = (num) => {
  let result = num / 100;
  return trimResult(String(result));
};

export const change = (num) => {
  let result = -1 * num;
  return trimResult(String(result));
};
