let numbers = [1, 22, 12, 8, 7, 9, 10, 15, 3, 5];
let count = 0;

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] >= 10) {
    count++;
  }
}

console.log("Có " + count + " số lớn hơn hoặc bằng 10");