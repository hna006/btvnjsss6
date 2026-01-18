let n = 6;
let arr = [2, 4, 6, 1, 8, 9];

if (n < 0) {
  console.log("Số lượng phần tử không được nhỏ hơn 0");
} else if (n === 0) {
  console.log("Mảng không có phần tử nào");
} else {
  let max = -Infinity;
  let secondMax = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    let num = arr[i];
    if (num > max) {
      secondMax = max;
      max = num;
    } else if (num > secondMax && num < max) {
      secondMax = num;
    }
  }

  if (secondMax === -Infinity) {
    console.log("Không có số lớn thứ hai");
  } else {
    console.log(secondMax);
  }
}