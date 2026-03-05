export function analyzeArray(array) {
  return {
    average: array.reduce((prev, cur) => (prev += cur), 0) / array.length,
    min: array.reduce((prev, cur) => (prev < cur ? prev : cur)),
    max: array.reduce((prev, cur) => (prev > cur ? prev : cur)),
    length: array.length,
  };
}
