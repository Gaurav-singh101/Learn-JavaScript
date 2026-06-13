/////   4  pillers of javascript  /////

// 1. Selection of an element 

var a = document.querySelector("h1");  // For ID Selection - '#' , For ID Selection - '.' 
console.log(a);

// document.getElementsByClassName()
// document.getElementById()

// 2. Changing html 

a.innerHTML = "Changed HTML!"

// 3. changing css

a.style.color = "blue" 
a.style.backgroundColor = "black"

// 4. Event Listner

// Syntax - a.addEventListener("Event name" , function(){})

a.addEventListener("click" , function(){
    console.log("hey")
    a.innerHTML = "Badal gya hu mai"
    a.style.color = "pink"
})