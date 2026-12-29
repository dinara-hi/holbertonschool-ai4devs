function calculateTotal(prices) { let total = 0;

for (let i = 0; i < prices.length; i++) {
    total += prices[i];
}

return total;


}

function applyDiscount(price, discount) { return price - (price * discount / 100); }

const prices = [10, 20, 30, 40];

const total = calculateTotal(prices); const finalPrice = applyDiscount(total, 10);

console.log("Total:", total); console.log("Final price:", finalPrice);

console.assert(total === 100, "Total calculation failed"); console.assert(finalPrice === 90, "Discount calculation failed");