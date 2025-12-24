import { trimResult } from "./trimResult.js";

export const square = (num) => {
  const result = num * num;
  return trimResult(String(result));
};

export const sqrt = (num) => {
  const result = Math.sqrt(num);
  return trimResult(String(result));
};

export const by100 = (num) => {
  const result = num / 100;
  return trimResult(String(result));
};

export const change = (num) => {
  const result = num * -1;
  return trimResult(String(result));
};
