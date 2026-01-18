let n = 7;
let arr = [0, 1, 1, 2, 3, 5, 8];

if (n < 0) {
  console.log("Số lượng phần tử không được nhỏ hơn 0");
} else if (n === 0) {
  console.log("Mảng không có phần tử nào");
} else if (n < 3) {
  console.log("Không đủ phần tử để kiểm tra dãy Fibonacci");
} else {
  let isFibo = true;
  for (let i = 2; i < arr.length; i++) {
    if (arr[i] !== arr[i - 1] + arr[i - 2]) {
      isFibo = false;
      break;
    }
  }

  if (isFibo) {
    console.log("Là dãy số fibonacci");
  } else {
    console.log("Không phải dãy số fibonacci");
  }
}