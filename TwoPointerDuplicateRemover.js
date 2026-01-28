// let arr = [4, 5, 5, 8, 8, 9];
// let arr = [-1, 0,1, 2, 3, 4, 4,5,5,6,6,6,7];

// import { createInterface } from "readline";

// const rl = createInterface({
//   input: process.stdin,
//   output: process.stdout,
// });

let arr = [];

let left = 0,
  right = arr.length - 1,
  maxArea = 0,
  width = 0,
  height = 0,
  currentArea = 0,
  indexLeft = 0,
  indexRight = 0;

while (left != right) {
  width = right - left;
  height = Math.min(arr[left], arr[right]);
  currentArea = width * height;

  if (currentArea > maxArea) {
    indexLeft = left;
    indexRight = right;
  }
  maxArea = Math.max(maxArea, currentArea);

  if (arr[right] <= arr[left]) right--;
  else left++;
}

console.log(maxArea);
console.log(indexLeft, indexRight);
//console.log(sum);
// rl.question("Enter a number: ", function (input) {
//   console.log("You entered:", input);
//   rl.close();
// });
