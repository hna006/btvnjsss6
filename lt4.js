let n = 4;
let arr = ['c', '2', 'd', '3'];

if (n <= 0) {
  console.log("Không có ký tự số");
} else {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] >= '0' && arr[i] <= '9') {
      result.push(arr[i]);
    }
  }

  if (result.length > 0) {
    console.log(result.join(" "));
  } else {
    console.log("Không có ký tự số");
  }
}