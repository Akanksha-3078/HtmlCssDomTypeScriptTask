class BankAccount {
  public accountHolder: string;      
  private balance: number;          
  protected accountType: string;    

  constructor(accountHolder: string, balance: number, accountType: string) {
    this.accountHolder = accountHolder;
    this.balance = balance;
    this.accountType = accountType;
  }
  public deposit(amount: number): void {
    this.balance += amount;
    console.log(`Deposited ₹${amount}. New Balance: ₹${this.balance}`);
  }

  public withdraw(amount: number): void {
    if (amount > this.balance) {
      console.log("Insufficient balance!");
    } else {
      this.balance -= amount;
      console.log(`Withdrawn ₹${amount}. Remaining Balance: ₹${this.balance}`);
    }
  }

  public getBalance(): number {
    return this.balance; 
  }
}
const account1 = new BankAccount("Akanksha", 10000, "Savings");
console.log(account1.accountHolder); 
account1.deposit(2000);
account1.withdraw(3000);
console.log(account1.getBalance());