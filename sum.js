function sum(a, b) {
  if (typeof a !== "number" || typeof b !== "number" || Number.isNaN(a) || Number.isNaN(b)) {
    return NaN;
  }
  return a + b;
}

module.exports = sum;