function largestHistogramArea(arr: number[]): number {
  let left = 0,
    right = 0,
    height = 0;
    let area = 0; maxArea =0;
 
  for (let i = 0; i < arr.length; i++) {
    left = i; right = i; height = arr[i];
    while(left>0 && arr[left-1]>=height)
          left--;
    while(right<arr.length-1 && arr[right+1]>=height)
         right++;
area = height * (right-left+1);
maxArea = Math.max(maxArea,area)
  }
return maxArea;
 
}
let ar: number[] = [3, 4, 5, 8, 1, 6, 7];
console.log(largestHistogramArea(ar));
