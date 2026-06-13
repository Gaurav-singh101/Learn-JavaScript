//////// For Each loop /////////// 
// -> When you need to perform some operation on each number in array 
// -> ForEach by default does not change in array , it make changes in temparary copy that's why array dost not change 


// var a = [2 , 3 , 4 , 5 , 53 , 6 , 55 , 45 , 55 , 43 , 66 , 5 , 4];

// a.forEach(function(val){
//     console.log(val + 10);
// })

// // Same - 
// for(let i = 0 ; i < a.length ; i++){
//     console.log(a[i] + 5);
// }




///////// forin loop  //////////
// -> It is used to loop in the object . 

// var obj = {
//     name : "Gaurav Singh" , 
//     age : 22 , 
//     city : "Prayagraj"
// }

// for(var key in obj){
//     console.log(key , obj[key]);
// }





///////  Do while loop  //////////

// var a = 12 ;

// do{
//     console.log("hey")
//     a++ ;
// }while(a < 15)





///////////////   Callback Function   //////////
// jab bhi koi aisa code jo baad me chlta hai aap likhoge , kyuki wo code baad mein chlta hai
// js ko ye pta nhi hota ke wo complete hua ya nhi , aisa code ke completion per js ko btaya 
// jata hai ki wo complete ho gya h aur aap use chala skte ho , ye btane ka kaam call back ka hai .


// Definition - A callback function is a function that is passed as an argument to another function and executed later.
                // A function can accept another function as a parameter.
                // Callbacks allow one function to call another at a later time.
                // A callback function can execute after another function has finished.


// function greet(name, callback) {
//     console.log("Hello, " + name);
//     callback();
// }

// function sayBye() {
//     console.log("Goodbye!");
// }

// greet("Ajay", sayBye);


// Working of Callbacks in JavaScript - 
// JavaScript executes code line by line (synchronously), but sometimes we need to delay execution or wait for a task to complete 
// before running the next function. Callbacks help achieve this by passing a function that is executed later.


// Callbacks for Asynchronous Execution - 

// setTimeout(function(){
//     console.log("2 second baad chala");

// } , 2000);  // 2 sec , ye milisecond me value h 

// setTimeout() is an asynchronous function that takes a callback to execute after 2 seconds.








///////////  First class Functions  ///////////
// Js mein ek concept hai jiska mtlab hota hai ki aap function ko use kar skte h ho as a value .

// var a = function(){} ;  // function ko variable ki trh value ki trh treet kr skte ho

// function abcd(a){
//     a();
// }

// abcd(function(){console.log("hey")})





////////////  How arrays are made behind the scenes  //////////

// var arr = [2 ,3 ,4 ,5 ,6] // this is object not array 

// console.log(typeof(arr));

// This arr converted into object 

// arr = {
//     0 : 2,
//     1 : 3,
//     2 : 4,
//     3 : 5,
//     4 : 6
// }

// arr[-1] = 9 ;
// console.log(arr);





///////////////  How to delete object prop  ////////////


var a = {
    name : "Gaurav",
    age : 24 
}

delete a.age ;




