function cartTotal(...prices) {
  return prices.reduce((sum, p) => sum + p, 0);
}

function highest(...numbers) {
  if(numbers.length === 0) return null;
  return Math.max(...numbers);
}

function lowest(...numbers){
    if(numbers.length === 0) return null;
    return Math.min(...numbers);
}

console.log(cartTotal(100, 200, 300));              
console.log(highest(10, 50, 30));                  
console.log(lowest(19,23,4));
