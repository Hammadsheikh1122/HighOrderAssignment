// ==========================================
// Assignment: High-Order Function or First-Class Function
// ==========================================

// MCQ 1
// Correct Answer: Hello

let greet = function() {
    console.log("Hello");
};

greet();


// MCQ 2
// Correct Answer: Functions can be treated like values


// MCQ 3
// Correct Answer: 9

function add(a, b) {
    return a + b;
}

function run(fn) {
    return fn(4, 5);
}

console.log(run(add));


// MCQ 4
// Correct Answer: function run(fn) { fn(); }

function runFunction(fn) {
    fn();
}


// MCQ 5
// Correct Answer: Function reference

function greetAgain() {
    console.log("Hi!");
}

runFunction(greetAgain);


// MCQ 6
// Correct Answer: Receive or return a function, or both


// ==========================================
// Practical Task: Smart Shopping Discount System
// ==========================================

// 10% Discount Function
function tenPercentDiscount(price) {
    return price - (price * 10 / 100);
}

// 20% Discount Function
function twentyPercentDiscount(price) {
    return price - (price * 20 / 100);
}

// Higher-Order Function
function calculateFinalPrice(price, discountFunction) {
    return discountFunction(price);
}

// Original Product Price
let originalPrice = 10000;

// Apply 10% Discount
let finalPrice10 = calculateFinalPrice(
    originalPrice,
    tenPercentDiscount
);

// Apply 20% Discount
let finalPrice20 = calculateFinalPrice(
    originalPrice,
    twentyPercentDiscount
);

// Display Results
console.log("Original Price: " + originalPrice);
console.log("Price after 10% Discount: " + finalPrice10);
console.log("Price after 20% Discount: " + finalPrice20);