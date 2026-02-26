abstract class Vehicle {
  public brand: string;
  protected speed: number;

  constructor(
    brand: string,
    speed: number
  ) {
    this.brand= brand;
    this.speed= speed;
  }

  // Abstract method 
  abstract start(): void;

  // Normal method
  stop(): void {
    console.log(`${this.brand} vehicle stopped.`);
  }

  getSpeed(): number {
    return this.speed;
  }
}
class Car extends Vehicle {
  constructor(brand: string, speed: number, public fuelType: string) {
    super(brand, speed);
  }

  start(): void {
    console.log(`${this.brand} car started with ${this.fuelType}.`);
  }
}
class Bike extends Vehicle {
  constructor(brand: string, speed: number) {
    super(brand, speed);
  }

  start(): void {
    console.log(`${this.brand} bike started.`);
  }
}
const car1 = new Car("Hyundai", 180, "Petrol");
const bike1 = new Bike("Yamaha", 120);

car1.start();
car1.stop();
console.log(car1.getSpeed());

bike1.start();
bike1.stop();