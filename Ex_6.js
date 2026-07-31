let	count = 0; //Global Variable containing value 0
function bump(n){ //function named bump created with n as a parameter
    n++;	      //increases the value of n by 1  
    return n;     //It returns the increased value of n  
}
console.log(bump(count)); // returns 1
console.log(count);       // returns 0

let	nextCount = [0];
function bump(n){ 
    n[0]++;	      
    return n[0];    
}

console.log(bump(nextCount)); //1
console.log(nextCount); //[1] Array is pass by referrence and result in 1
