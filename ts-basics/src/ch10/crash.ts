function totalOf(prices: number[]): number {
  return prices.reduce((sum, p) => sum + p, 0);
}
function printReport(data: { prices: number[] } | undefined) {
  console.log('Total:', totalOf(data!.prices));   // the ! says "trust me, it's there"
}
printReport({ prices: [10, 20] });
printReport(undefined);                            // it wasn't there
