// Async - Kai bar aapka code depended hota hai kisi aur ke server 
// par , is case main humein nhi pta hota hai ki answer uske server se
// kab vaps laut kar aaye , to hum kya nhi kr skte is writing 
// sync code , isse niptne ke liye hum log async code likh dete 
// hai taaki blocking naa ho and jab bhi answer aaye humare answer ke 
// respect main chalne waala code chal jaye .

// setTimeout(function(){
//     console.log("Good Night");
// } , 2000)

// console.log("Hello word !");







//////  Main stack and side stack logic /////////

// console.log("Hay 1!");
// console.log("Hay 2!");
// setTimeout(function(){
//     console.log("Hay 3!");  // set time out is set to 0 , even it will print in the last , because phle main stack ka sb kuch run ho jata h then side stack me dekhte h .
// } , 0);
// console.log("Hay 4!"); 


/////  asyne code likhne ke liye - 
// fetch
// XMLHttpRequest  
// axios
// setTimeout
// setInterval
///// Enka answer chlane ke liye - 
// callbacks
// then catch
// async await





///////////////////////////////////////////////////////


//////// Promisses ////////
// Two state of promisses 
// 1. Resolve - Then
// 2. Reject - Catch
// Pending 

// Example 1 - 

// var ans = new Promise((res , rej)=>{  // Promise constructor cannot be invoked without "new" . 
//     if(true){
//         return res();
//     }else{
//         return rej();
//     }
// })

// ans.then(function(){
//     console.log("Resolve ho gya tha");
// })
// ans.catch(function(){
//     console.log("reject hua tha !");
// })


// Example 2 - 

// var x = new Promise((res , rej) => {
//     var n = Math.floor(Math.random() * 10);

//     if(n < 5){
//         return res();
//     }else{
//         return rej();
//     }
// })

// x.then(function(){
//     console.log("below");
// })

// x.catch(function(){
//     console.log("Above");
// })


// Example 3 - 
// Sabse phle ghr per aoo
// Gate kholo aur gate lgao
// khana pkao khana khao
// Incoginoto mode chalao
// Sojao kyuki tum thak gye ho

var p1 = new Promise(function(res , rej){
    return res("Sabse phle ghr per aao")
})
// ans ka then part tb chlega jb promise function resolve hoga 

var p2 = p1.then(function(data){
    console.log(data);
    return new Promise(function(res , rej){
        return res("Gate kholo aur gate lgao")
    })
})

var p3 = p2.then(function(data){
    console.log(data);
    return new Promise(function(res , rej){
        return res("khana pkao khana khao")
    })
})

var p4 = p3.then(function(data){
    console.log(data);
    return new Promise(function(res , rej){
        return res("Incoginoto mode chalao")
    })
})

var p5 = p4.then(function(data){
    console.log(data);
    return new Promise(function(res , rej){
        return res("Sojao kyuki tum thak gye ho")
    })
})

p5.then(function(data){
    console.log(data);
})
