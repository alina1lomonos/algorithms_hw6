function partition(array, low, high) {
  let pivot = array[high];
  let i = low - 1;

  for (let j = low; j < high; j++) {
    if (array[j] <= pivot) {
      i++;
      [array[i], array[j]] = [array[j], array[i]];
    }
  }

  [array[i + 1], array[high]] = [array[high], array[i + 1]];
  return i + 1;
}

function quickSortIterative(array) {
  let stack = [];

  stack.push(0);
  stack.push(array.length - 1);

  while (stack.length > 0) {
    let high = stack.pop();
    let low = stack.pop();

    if (low < high) {
      let pi = partition(array, low, high);

      stack.push(pi + 1);
      stack.push(high);

      stack.push(low);
      stack.push(pi - 1);
    }
  }

  return array;
}

let arr = [10, 4, 7, 8, 22, 9, 1, 12, 5, 38];
console.log(quickSortIterative(arr));
