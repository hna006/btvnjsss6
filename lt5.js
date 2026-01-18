let n = 5;
let arr = ['a', '-2', 'd', '5', 'e'];

if (n < 0) {
  console.log("Số lượng phần tử không được âm");
} else if (n === 0) {
  console.log("Mảng không có phần tử");
} else {
  let sum = 0;
  let found = false;

  for (let i = 0; i < arr.length; i++) {
    let num = Number(arr[i]);
    if (!isNaN(num)) {
      sum += num;
      found = true;
    }
  }

  if (found) {
    console.log(sum);
  } else {
    console.log("Không có phần tử nào là số");
  }
}