var Student = /** @class */ (function () {
    function Student(name, age, grade) {
        this.name = name;
        this.age = age;
        this.grade = grade;
    }
    Student.prototype.getDetails = function () {
        return "Name: ".concat(this.name, ", Age: ").concat(this.age, ", Grade: ").concat(this.grade);
    };
    Student.prototype.study = function () {
        console.log("".concat(this.name, " is studying..."));
    };
    return Student;
}());
var student1 = new Student("Akanksha", 20, "A");
console.log(student1.name);
console.log(student1.age);
console.log(student1.grade);
console.log(student1.study());
console.log(student1.getDetails());
