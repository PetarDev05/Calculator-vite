export const trimResult = (string) => {
  const decimal = string.split(".")[1];
  if (!decimal) {
    return Number(string);
  }
  if (decimal.length > 5) {
    let result = Number(string).toFixed(5);
    return Number(result);
  }
  return Number(string);
};
