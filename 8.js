const book = {
  title: "JS Basics",
  author: "John Doe",
  year: 2021,
  displayInfo() { return `${this.title} by ${this.author} (${this.year})`; }
};
console.log(book.displayInfo());

function swap(obj, k1, k2) { [obj[k1], obj[k2]] = [obj[k2], obj[k1]]; return obj; }
console.log(swap({ a: 10, b: 20 }, "a", "b"));