function BubbleSort(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        let tmp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = tmp;
      }
    }
  }
}

// let arr = [4, 2, 3, 1];
let arr = [13, 5, 11, 7, 23, 15];
console.log("===== 정렬 전 =====");
console.log(arr);

console.log("===== 정렬 후 =====");
BubbleSort(arr);
console.log(arr);
