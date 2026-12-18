function SelectionSort(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    let minValueIndex = i;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[minValueIndex]) {
        minValueIndex = j;
      }
    }
    let tmp = arr[i];
    arr[i] = arr[minValueIndex];
    arr[minValueIndex] = tmp;
  }
}

let arr = [13, 5, 11, 7, 23, 15];
console.log("===== 정렬 전 =====");
console.log(arr);

console.log("===== 정렬 후 =====");
SelectionSort(arr);
console.log(arr);
