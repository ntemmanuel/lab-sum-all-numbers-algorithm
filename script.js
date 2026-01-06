function sumAll(arr) {
  // 1. Find the smallest and largest numbers regardless of their order in the array
  const min = Math.min(arr[0], arr[1]);
  const max = Math.max(arr[0], arr[1]);

  let totalValue = 0;

  // 2. Loop from the minimum number to the maximum number (inclusive)
  for (let i = min; i <= max; i++) {
    totalValue += i; // Add each number in the range to the total
  }

  return totalValue;
}

const result = sumAll([4, 1]);
console.log(result); // Output: 10 (1 + 2 + 3 + 4)
