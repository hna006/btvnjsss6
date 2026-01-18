let numbers = [5, 12, 8, 20, 3, 15, 7, 9, 18, 2];
let max = numbers[0];
let index = 0;

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > max) {
    max = numbers[i];
    index = i;
  }
}

console.log("Số lớn nhất là: " + max);
console.log("Vị trí trong mảng là: " + index);