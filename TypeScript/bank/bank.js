var BankAccount = /** @class */ (function () {
    function BankAccount(accountHolder, balance, accountType) {
        this.accountHolder = accountHolder;
        this.balance = balance;
        this.accountType = accountType;
    }
    BankAccount.prototype.deposit = function (amount) {
        this.balance += amount;
        console.log("Deposited \u20B9".concat(amount, ". New Balance: \u20B9").concat(this.balance));
    };
    BankAccount.prototype.withdraw = function (amount) {
        if (amount > this.balance) {
            console.log("Insufficient balance!");
        }
        else {
            this.balance -= amount;
            console.log("Withdrawn \u20B9".concat(amount, ". Remaining Balance: \u20B9").concat(this.balance));
        }
    };
    BankAccount.prototype.getBalance = function () {
        return this.balance;
    };
    return BankAccount;
}());
var account1 = new BankAccount("Akanksha", 10000, "Savings");
console.log(account1.accountHolder);
account1.deposit(2000);
account1.withdraw(3000);
console.log(account1.getBalance());
