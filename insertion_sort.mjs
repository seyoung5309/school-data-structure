function InsertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    let insertData = arr[i];
    let j;
    for (j = i - 1; j >= 0; j--) {
      if (arr[j] > insertData) {
        arr[j + 1] = arr[j];
      } else {
        break;
      }
    }
    arr[j + 1] = insertData;
  }
}

let arr = [1, 4, 5, 3, 6, 2];
console.log("===== 정렬 전 =====");
console.log(arr);

console.log("===== 정렬 후 =====");
InsertionSort(arr);
console.log(arr);
