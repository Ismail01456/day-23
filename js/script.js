// Create a greeting function
function greet(name){
    console.log(`Hello ${name}, welcomes!`);
}

// Call the function with different names
greet("Isamil");
greet("Ahmed");

// Caii greet without argument
greet();

//create an additional function
function addNumbers(a,b){
    return a + b; 
}
let sum = addNumbers(10, 20);
console.log("Sum:", sum);

//Create a discount calculator
function calculateDiscount(price, percent){
    let discount = (price * percent)/100;

    let finalPrice = price - discount;
    return finalPrice;
}

//Calculate discounted price
let discountedPrice = calculateDiscount(5000, 10);
console.log("Discounted price: $"+discountedPrice)

// create an adulthood checker
function isAdult(age){
    return age >=18;
}

// check the return value
if (isAdult(17)){
    console.log("The person is an adult.");
}else{
    console.log("The person is not an adult.");
}

//Create an arrow function
const add = (a,b)=> a + b;

//Call the arrow function
let answer = add(15,25);  

console.log("Arrow function result:", answer);

// Demonstrate local scope
function myFunction(){
    let message = "Hello JavaScript!";
    console.log(message);
}

myFunction(); // Call the function