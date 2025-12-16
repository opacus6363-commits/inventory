let num = prompt("Enter the number"), sum = 0;
while (num > 0) {
  sum += num % 10;
  num = Math.floor(num / 10);
}
console.log("Sum of digits:", sum);