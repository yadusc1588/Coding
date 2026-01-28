function BestTimeToBuyShares(price: number[]): number {
  // Optimal Approach //

  let i = 0,
    j = 0;
  let currentProfit = 0,
    maxprofit = 0,
    minPrice = price[0];
  for (i = 1; i < price.length; i++) {
    if (price[i] > minPrice) currentProfit = price[i] - minPrice;
    maxprofit = Math.max(maxprofit, currentProfit);
    minPrice = Math.min(minPrice, price[i]);
  }
  return maxprofit;
}

let arr2 = [4, 2, 1, 7, 1, 9];
console.log(BestTimeToBuyShares(arr2));
