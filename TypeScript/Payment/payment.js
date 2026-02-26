function processPayment(payment) {
    switch (payment.method) {
        case "creditCard":
            console.log("Processing card payment of \u20B9".concat(payment.amount));
            console.log("Card Number: ".concat(payment.cardNumber));
            break;
        case "upi":
            console.log("Processing UPI payment of \u20B9".concat(payment.amount));
            console.log("UPI ID: ".concat(payment.upiId));
            break;
        case "paypal":
            console.log("Processing PayPal payment of \u20B9".concat(payment.amount));
            console.log("Email: ".concat(payment.email));
            break;
    }
}
var payment1 = {
    amount: 5000,
    method: "creditCard",
    cardNumber: "1234-5678-9012-3456",
    cvv: "123"
};
var payment2 = {
    amount: 1500,
    method: "upi",
    upiId: "akanksha@upi"
};
processPayment(payment1);
processPayment(payment2);
