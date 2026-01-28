function rainTrapping(ht: number[]): number {
  let n = ht.length;

  let l = 0,
    r = n - 1;
  let lmax = 0,
    rmax = 0,
    ans = 0;
  while (l < r) {
    lmax = Math.max(lmax, ht[l]);
    rmax = Math.max(rmax, ht[r]);

    if (lmax < rmax) {
      ans += lmax - ht[l];
      l++;
    } else {
      ans += rmax - ht[r];
      r--;
    }
  }

  return ans;
}
let arr1: number[] = [5, 3, 0, 2, 9, 1];
console.log(rainTrapping(arr1));
