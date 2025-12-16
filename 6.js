class Rectangle {
  constructor(width, height) { this.width = width; this.height = height; }
  set width(val) { if (val > 0) this._width = val; }
  set height(val) { if (val > 0) this._height = val; }
  get area() { return this._width * this._height; }
  get perimeter() { return 2 * (this._width + this._height); }
}
const rect = new Rectangle(10, 5);
console.log(rect.area, rect.perimeter);
