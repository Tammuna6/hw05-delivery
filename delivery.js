// This program calculates delivery fees
// Rules: Delivery is free for members and orders of 50 GEL or more
// Otherwise, delivery costs 3 GEL + 0.5 GEL per kilometer

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
let deliveryFee = 3 + distanceKm * 0.5;

// decision
if (isMember || orderTotal >= 50) {
    deliveryFee = 0;
} else {
    deliveryFee = 3 + distanceKm * 0.5;
}

// result
if (deliveryFee === 0) {
    console.log(`Your delivery is free!`);
} else {
    console.log(`Your delivery fee is ${deliveryFee} GEL.`);
}
