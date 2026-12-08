const { calculateTotal } = require("./math");

test("ទិញ 2 មុខ តម្លៃ 100 ត្រូវចេញ 200 (អត់ Discount)", () => {
    expect(calculateTotal(100, 2)).toBe(200);
});

test("ទិញ 5 មុខ តម្លៃ 100 ត្រូវចេញ 450 (Discount 10%)", () => {
    expect(calculateTotal(100, 5)).toBe(450);
});

test("បញ្ចូលចំនួន 0 ត្រូវបោះ Error", () => {
    expect(() => calculateTotal(100, 0)).toThrow("Invalid quantity");
});