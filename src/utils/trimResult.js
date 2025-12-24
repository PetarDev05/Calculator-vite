export const trimResult = (string) => {
  const decimal = string.split(".")[1];

  if (!decimal) {
    return Number(string);
  }

  if (decimal.length > 5) {
    return Number(Number(string).toFixed(5));
  }
};
