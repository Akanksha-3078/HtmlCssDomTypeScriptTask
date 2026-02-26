var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Employee = /** @class */ (function () {
    function Employee(name, salary) {
        this.name = name;
        this.salary = salary;
    }
    Employee.prototype.getDetails = function () {
        return "Employee Name: ".concat(this.name, ", Salary: \u20B9").concat(this.salary);
    };
    Employee.prototype.work = function () {
        console.log("".concat(this.name, " is working..."));
    };
    return Employee;
}());
var Manager = /** @class */ (function (_super) {
    __extends(Manager, _super);
    function Manager(name, salary, teamSize) {
        var _this = _super.call(this, name, salary) || this;
        _this.teamSize = teamSize;
        return _this;
    }
    Manager.prototype.manageTeam = function () {
        console.log("".concat(this.name, " is managing a team of ").concat(this.teamSize, " members."));
    };
    return Manager;
}(Employee));
var Developer = /** @class */ (function (_super) {
    __extends(Developer, _super);
    function Developer(name, salary, programmingLanguage) {
        var _this = _super.call(this, name, salary) || this;
        _this.programmingLanguage = programmingLanguage;
        return _this;
    }
    Developer.prototype.code = function () {
        console.log("".concat(this.name, " is coding in ").concat(this.programmingLanguage, "."));
    };
    return Developer;
}(Employee));
var emp1 = new Employee("Rahul", 40000);
var manager1 = new Manager("Akanksha", 80000, 5);
var dev1 = new Developer("Priya", 60000, "TypeScript");
emp1.work();
console.log(emp1.getDetails());
manager1.work();
manager1.manageTeam();
dev1.work();
dev1.code();
