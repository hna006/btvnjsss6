 let arr = [];
  function isPrime(n) {
    if (n < 2 || !Number.isInteger(n)) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) return false;
    }
    return true;
  }
  function showMenu() {
    console.log("================== MENU ==================");
    console.log("1. Nhập số phần tử và giá trị các phần tử");
    console.log("2. In ra giá trị các phần tử");
    console.log("3. In ra phần tử chẵn và tính tổng");
    console.log("4. In ra giá trị lớn nhất và nhỏ nhất");
    console.log("5. In ra số nguyên tố và tính tổng");
    console.log("6. Thống kê số xuất hiện");
    console.log("7. Thêm phần tử vào vị trí chỉ định");
    console.log("8. Thoát");
    console.log("=========================================");
  }
  function runMenu(choice) {
    switch (choice) {
      case 1:
        let n = parseInt(prompt("Nhập số phần tử:"));
        arr = [];
        for (let i = 0; i < n; i++) {
          let value = parseInt(prompt("Nhập phần tử thứ " + (i + 1) + ":"));
          arr.push(value);
        }
        console.log("Mảng đã nhập:", arr);
        break;
      case 2:
        console.log("Các phần tử:", arr.join(" "));
        break;
      case 3:
        let even = arr.filter(x => x % 2 === 0);
        let sumEven = even.reduce((a, b) => a + b, 0);
        console.log("Phần tử chẵn:", even.join(" "));
        console.log("Tổng:", sumEven);
        break;
      case 4:
        let max = Math.max(...arr);
        let min = Math.min(...arr);
        console.log("Lớn nhất:", max);
        console.log("Nhỏ nhất:", min);
        break;
      case 5:
        let primes = arr.filter(isPrime);
        let sumPrimes = primes.reduce((a, b) => a + b, 0);
        console.log("Số nguyên tố:", primes.join(" "));
        console.log("Tổng:", sumPrimes);
        break;
      case 6:
        let target = parseInt(prompt("Nhập số cần thống kê:"));
        let count = arr.filter(x => x === target).length;
        console.log(`Số ${target} xuất hiện ${count} lần`);
        break;
      case 7:
        let value = parseInt(prompt("Nhập giá trị cần thêm:"));
        let position = parseInt(prompt("Nhập vị trí cần thêm (0-based):"));
        arr.splice(position, 0, value);
        console.log("Mảng sau khi thêm:", arr.join(" "));
        break;
      case 8:
        console.log("Thoát chương trình");
        break;
      default:
        console.log("Lựa chọn không hợp lệ");
    }
  }

  