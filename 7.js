class Shape { calculateArea() { return 0; } }
class Circle extends Shape {
  constructor(r) { super(); this.r = r; }
  calculateArea() { return Math.PI * this.r * this.r; }
}
class Square extends Shape {
  constructor(s) { super(); this.s = s; }
  calculateArea() { return this.s * this.s; }
}
class Triangle extends Shape {
  constructor(b, h) { super(); this.b = b; this.h = h; }
  calculateArea() { return 0.5 * this.b * this.h; }
}
console.log(new Circle(5).calculateArea());