//Exercize 4
function applyTwice(value, fn) {
  return fn(fn(value));
}
function double(n) {
  return n * 2;
}

console.log(applyTwice(3, double)); 

function transformAll(numbers, fn) {
  const result = [];
  for(let i = 0; i < numbers.length; i++) {
    result.push(fn(numbers[i]));
  }
  return result;
}

console.log(transformAll([1, 2, 3], double)); 