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
var Vehicle = /** @class */ (function () {
    function Vehicle(brand, speed) {
        this.brand = brand;
        this.speed = speed;
    }
    // Normal method
    Vehicle.prototype.stop = function () {
        console.log("".concat(this.brand, " vehicle stopped."));
    };
    Vehicle.prototype.getSpeed = function () {
        return this.speed;
    };
    return Vehicle;
}());
var Car = /** @class */ (function (_super) {
    __extends(Car, _super);
    function Car(brand, speed, fuelType) {
        var _this = _super.call(this, brand, speed) || this;
        _this.fuelType = fuelType;
        return _this;
    }
    Car.prototype.start = function () {
        console.log("".concat(this.brand, " car started with ").concat(this.fuelType, "."));
    };
    return Car;
}(Vehicle));
var Bike = /** @class */ (function (_super) {
    __extends(Bike, _super);
    function Bike(brand, speed) {
        return _super.call(this, brand, speed) || this;
    }
    Bike.prototype.start = function () {
        console.log("".concat(this.brand, " bike started."));
    };
    return Bike;
}(Vehicle));
var car1 = new Car("Hyundai", 180, "Petrol");
var bike1 = new Bike("Yamaha", 120);
car1.start();
car1.stop();
console.log(car1.getSpeed());
bike1.start();
bike1.stop();
