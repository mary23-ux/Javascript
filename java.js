// String Manipulation Functions

// 1. Reverse a String
function reverseString(str) {
  return str.split('').reverse().join('');
}

// 2. Count Characters
function countCharacters(str) {
  return str.length;
}

// 3. Capitalize Words
function capitalizeWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// Array Functions

// 4. Find Maximum
function findMax(arr) {
  return Math.max(...arr);
}

// 5. Find Minimum
function findMin(arr) {
  return Math.min(...arr);
}

// 6. Sum of Array
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

// 7. Filter Array (example: filter odd numbers)
function filterArray(arr, condition) {
  return arr.filter(condition);
}

// Mathematical Functions

// 8. Factorial
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

// 9. Prime Number Check
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

// 10. Fibonacci Sequence (first n terms)
function fibonacci(n) {
  let seq = [];
  for (let i = 0; i < n; i++) {
    if (i === 0) seq.push(0);
    else if (i === 1) seq.push(1);
    else seq.push(seq[i - 1] + seq[i - 2]);
  }
  return seq;
}

// Example calls to test

console.log(reverseString("hello"));           // olleh
console.log(countCharacters("hello"));         // 5
console.log(capitalizeWords("hello world"));   // Hello World

console.log(findMax([3, 7, 2, 9, 4]));         // 9
console.log(findMin([3, 7, 2, 9, 4]));         // 2
console.log(sumArray([3, 7, 2, 9, 4]));        // 25
console.log(filterArray([1,2,3,4,5,6], n => n % 2 !== 0)); // [1,3,5]

console.log(factorial(5));                      // 120
console.log(isPrime(11));                       // true
console.log(fibonacci(7));                      // [0,1,1,2,3,5,8]
