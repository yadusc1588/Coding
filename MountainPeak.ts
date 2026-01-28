function MountainPeak(array: number[]): number {
  let low = 0,
    high = array.length - 1;
    console.log("High = ",high);

   let mid = Math.trunc((high + low) / 2);
    console.log("Mid = ", mid);
  let maxitem = 0;
  
  while (mid >= 1) {
    if (array[mid] <= array[mid + 1] && array[mid] >= array[mid - 1]) {
      maxitem = Math.max(maxitem, array[mid + 1]);
      low = mid + 1;


    } else if (array[mid] >= array[mid + 1] && array[mid] <= array[mid - 1]) {
      maxitem = Math.max(maxitem, array[mid - 1]);
      high = mid - 1;
    }
    else return array[mid];

    mid = Math.trunc((high + low) / 2);
     console.log(mid);
  }

  return maxitem;
}

let arr: number[] = [1,5,8,12,8,6,5,2];

console.log(MountainPeak(arr));
