//Example 2
function getDiscount(price,percentage){
  return price - (price*percentage)/100;
}

const getDiscountExp = function(price,percentage){
  return price-(price*percentage)/100;
}

const getDiscountArrow = (price,percentage)=> price - (price*percentage)/100;

console.log(getDiscount(1000,20));     
console.log(getDiscountExp(1000,20));   
console.log(getDiscountArrow(1000,20));

