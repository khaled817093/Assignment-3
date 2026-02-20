/*function signature/sample */
function newPrice(currentPrice , discount ) {
     // You have to write your code here
    if (typeof currentPrice !== "number" || typeof discount !== "number" || discount < 0 || discount > 100) {
        return "Invalid"
    }
    const discountAmount= (currentPrice * discount) / 100;
    const lestprice = currentPrice - discountAmount;
    return lestprice.toFixed(3);
}
// const currentPrice = '1000';
// const discount = 10;
// const finalPrice = newPrice(currentPrice, discount);
// console.log(finalPrice);
// console.log(newPrice('1000', 10));