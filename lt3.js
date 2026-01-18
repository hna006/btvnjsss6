let n = 5;
let numbers = [1, -2, 5, -1, -9];

if (n <= 0) {
  if (n === 0) {
    console.log("Mảng không có phần tử");
  } else {
    console.log("Số lượng phần tử không hợp lệ");
  }
} else {
  let count = 0;
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] < 0) {
      count++;
    }
  }
  console.log(count);
}