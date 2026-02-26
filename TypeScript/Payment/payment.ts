type PaymentMethod = "creditCard" | "upi" | "paypal";
interface Payment {
  amount: number;
  method: PaymentMethod;
}
interface CreditCardPayment extends Payment {
  method: "creditCard";
  cardNumber: string;
  cvv: string;
}
interface UpiPayment extends Payment {
  method: "upi";
  upiId: string;
}

interface PaypalPayment extends Payment {
  method: "paypal";
  email: string;
}
type AllPayments = CreditCardPayment | UpiPayment | PaypalPayment;
function processPayment(payment: AllPayments) {
  switch (payment.method) {
    case "creditCard":
      console.log(`Processing card payment of ₹${payment.amount}`);
      console.log(`Card Number: ${payment.cardNumber}`);
      break;

    case "upi":
      console.log(`Processing UPI payment of ₹${payment.amount}`);
      console.log(`UPI ID: ${payment.upiId}`);
      break;

    case "paypal":
      console.log(`Processing PayPal payment of ₹${payment.amount}`);
      console.log(`Email: ${payment.email}`);
      break;
  }
}
const payment1: CreditCardPayment = {
  amount: 5000,
  method: "creditCard",
  cardNumber: "1234-5678-9012-3456",
  cvv: "123"
};

const payment2: UpiPayment = {
  amount: 1500,
  method: "upi",
  upiId: "akanksha@upi"
};

processPayment(payment1);
processPayment(payment2);