abstract class Shape {
  constructor(public name: string) {}

  // Abstract method 
  abstract calculateArea(): number;

  // Normal method
  display(): void {
    console.log(`Shape: ${this.name}`);
  }
}
class Circle extends Shape {
  constructor(public radius: number) {
    super("Circle");
  }

  calculateArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}
class Rectangle extends Shape {
  constructor(public width: number, public height: number) {
    super("Rectangle");
  }

  calculateArea(): number {
    return this.width * this.height;
  }
}
class Triangle extends Shape {
  constructor(public base: number, public height: number) {
    super("Triangle");
  }

  calculateArea(): number {
    return 0.5 * this.base * this.height;
  }
}

const shap: Shape=  new Circle(5);
console.log(shap);

// const shapes: Shape[] = [
//   new Circle(5),
//   new Rectangle(10, 4),
//   new Triangle(6, 8)
// ];
// for (const shape of shapes) {
//   shape.display();
//   console.log("Area:", shape.calculateArea());
// }
