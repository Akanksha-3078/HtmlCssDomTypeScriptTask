class Employee {
  public name: string;
  public salary: number;

  constructor(name: string, salary: number) {
    this.name = name;
    this.salary = salary;
  }

  getDetails(): string {
    return `Employee Name: ${this.name}, Salary: ₹${this.salary}`;
  }

  work(): void {
    console.log(`${this.name} is working...`);
  }
}
class Manager extends Employee {
  public teamSize: number;

  constructor(name: string, salary: number, teamSize: number) {
    super(name, salary); 
    this.teamSize = teamSize;
  }

  manageTeam(): void {
    console.log(`${this.name} is managing a team of ${this.teamSize} members.`);
  }
}
class Developer extends Employee {
  public programmingLanguage: string;

  constructor(name: string, salary: number, programmingLanguage: string) {
    super(name, salary);
    this.programmingLanguage = programmingLanguage;
  }

  code(): void {
    console.log(`${this.name} is coding in ${this.programmingLanguage}.`);
  }
}
const emp1 = new Employee("Rahul", 40000);
const manager1 = new Manager("Akanksha", 80000, 5);
const dev1 = new Developer("Priya", 60000, "TypeScript");
emp1.work();
console.log(emp1.getDetails());

manager1.work();        
manager1.manageTeam();  

dev1.work();            
dev1.code();           