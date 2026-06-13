/////////////////  VAR /////////////////////
    //// 1. Function Scoped ///////////

    // Ex 1 - 

    // var x = 10 ;
    // function test() {
    //   var x = 10;
    //   console.log(x);
    //   if (true) {
    //     var y = 20;  // y is deleared in side if but can be access in function anywhere 
    //     x = 40;
    //   }

    //   console.log(x); // 40
    //   console.log(y); // 20
    // }
    // test();

    // console.log(x);

    ////// 2. Globle Scoped ///////

    // var name = "Gaurav Singh";   // Globally declared 

    // function test(){
    //     name = "Anshika Singh"  // Can change with in function 
    //     console.log(name);
    // }

    // function test2(){
    //     console.log(name);
    //     name = "Shreya Singh";
    // }
    // name = "Abhijeet Singh";
    // console.log(name);

    // test();
    // test2();

    // console.log(name);


    /////// 3. Re - Declartion  of variables  /////////  

    // var a = 5 ; 

    // function test(){
    //     // var a = 10;  // It shows behaviour of function scoped .
    //     console.log(a);
    // }

    // var a = 20 ;  // The second declaration var a = 20; overwrites the previous value (5), so console.log(a); outputs 20.

    // test();
    // console.log(a);











/////////////  Let   ////////////
    //// 1. Block scoped ////

    // function test(){
    //     if(true){
    //         let x = 10 ; 
    //         console.log(x);
    //     }
    //     console.log(x);  // Can not be access beyond box 
    // }

    // test();

    //// 2. No Hoisting Issue ////

    // -> In case of let 
    // console.log(x);  // -> It show can not access x before initialization , Error in code 
    // let x = 20 ;  

    // -> In case of var 

    // console.log(y);  // -> Code will run without error 
    // var y = 30 ;

    //// 3. No Redeclartion 

    // let x = 10 ;
    // let x = 20  ;  // Can not redeclare in case of let 



    ////4. Obj  

    // let obj = {
    //     name: "Gaurav Singh",
    //     age: 25
    // }

    // console.log(obj.name);

    // obj.name = "Anshika";

    // console.log(obj.name);

    //// 5. Re assignment support

    // let x = 10 ; 
    // x = 20 ; 
    // console.log(x);











//////////////// Const  /////////////

    //// 1.  Block Scoped ////

    // function test(){
    //     if(true){
    //         let x = 10;
    //     }
    //     console.log(x);     // Can not access x , outside of if 
    // }

    // test();


    //// 2. No Re-Assignment 

    // const x = 10 ; 
    // x = 20 ;             // Can not re-assign value 
    // console.log(x);


    //// 3. Must be Initialization 

    // const z ;  //  Missing initializer in const declaration


    //// 4. mmutable Binding, Not Value 

    // const object = {
    //     name: "Gaurav Singh",
    //     modile_No : "9555795101"
    // }

    // console.log(object.name);
    // console.log(object.modile_No);

    // object.name = "Anshika"

    // console.log(object.name);




// let a = 10 ; 
// var b = 10 ;  // Add itself to window 
