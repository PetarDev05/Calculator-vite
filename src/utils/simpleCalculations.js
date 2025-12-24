export const addition = (a, b) => {
  return a + b;
}

export const subtraction = (a, b) => {
  return a - b;
}

export const multiplication = (a, b) => {
  return a * b;
}

export const division = (a, b) => {
  if (b === 0) {
    return -1;
  }
  return a / b;
}