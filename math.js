function calculateTotal(price, quantity) {
    if (quantity <= 0) throw new Error("Invalid quantity");
    const total = price * quantity;
    return quantity >= 5 ? total * 0.9 : total; // ទិញ 5+ បញ្ចុះតម្លៃ 10%
}

module.exports = { calculateTotal };