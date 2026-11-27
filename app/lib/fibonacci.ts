// Returns the nth Fibonacci number (fibonacci(0) = 0, fibonacci(1) = 1).
// Iterative to avoid the exponential cost of naive recursion.
export function fibonacci(n: number): number {
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError(`fibonacci expects a non-negative integer, got ${n}`);
  }

  let prev = 0;
  let curr = 1;
  for (let i = 0; i < n; i++) {
    [prev, curr] = [curr, prev + curr];
  }
  return prev;
}
