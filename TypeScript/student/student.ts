class Student {
  name: string;
  age: number;
  grade: string;

  constructor(name: string, age: number, grade: string) {
    this.name = name;
    this.age = age;
    this.grade = grade;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }

  study(): void {
    console.log(`${this.name} is studying...`);
  }
}
const student1 = new Student("Akanksha", 20, "A");
console.log(student1.name);   
console.log(student1.age);    
console.log(student1.grade); 
console.log(student1.study());
console.log(student1.getDetails());


