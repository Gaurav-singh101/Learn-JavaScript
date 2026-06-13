# Variables - 
    @ Var - The var keyword is used to declare variables in JavaScript. It has been part of the language since its 
        inception. When a variable is declared using var, it is function-scoped or globally-scoped, depending on
        where it is declared.
        1. Function Scope - Variables declared using var are function-scoped. This means they are 
            accessible anywhere within the function they are declared, even before their declaration due 
            to hoisting.

        2.Global Scope - If var is used outside of any function, it creates a global variable, 
            accessible anywhere in the script.

        3. Re-declaration of Variables - var allows you to re-declare variables within the same scope without
            throwing any errors, which can lead to unintended behavior.

    @ Let - The let keyword allows you to declare a variable, assign a value to it, and later modify its value 

        within the defined scope.

        1. Block Scope - Variables declared with let are block-scoped, meaning they are only accessible within the block,
             statement, or expression where they are defined.

        2. No hoisting Issue - variable can not be access before it is declaration.

        3. No Redeclaration - A major benefit of let is that it does not allow redeclaration of the same variable in the same scope.
             This prevents accidental overwrites of variables, reducing bugs and improving code readability.

        4. Temporal Dead Zone (TDZ) - When using let, accessing a variable before its declaration results in a Temporal Dead Zone (TDZ),
             which prevents accidental access to uninitialized variables.
             This TDZ behavior ensures that variables are not accessed before they are properly initialized, promoting safer coding practices.


    @ Const - const is block-scoped, similar to let, and is useful for ensuring immutability in your code. Unlike let, 
        the primary feature of const is that it cannot be reassigned once it has been initialized.

        1. Block Scope
        2. No Reassignment 
        3. Must Be Initialized - Unlike let, a const variable must be initialized at the time of declaration. 
           Declaring a const variable without assigning a value will throw a SyntaxError.
                -> The variable z is declared with const, but it is missing an initial value.
                -> This causes a SyntaxError because const requires an initializer (a value) at the time of declaration.

        4. Immutable Binding, Not Value - const makes the variable binding immutable, but if the value is an object or array, you can still modify its properties or contents.

        5. No Redeclartion 






////////////////////////////  Practice Session  //////////////////////////



📝 Practice: Predict the Output (with Explanation)
1️⃣ Console.log(typeof typeof 100);
✅ Output - "string"
🧠 Explanation
typeof 100 → "number"
typeof "number" → "string"

👉 typeof always returns a string

🎯 Rule
typeof result is always a string, even when checking numbers or booleans.

2️⃣ console.log(null == undefined);
    console.log(null === undefined);
✅ Output
true
false
🧠 Explanation

== allows special rule

null == undefined → true

=== checks type + value

null ≠ undefined

🎯 Rule

null and undefined are only equal using ==, never using ===.

3️⃣
console.log([] + []);
console.log([] + {});
✅ Output
""
"[object Object]"
🧠 Explanation
[] + []

Both arrays → converted to strings

"" + "" → ""

[] + {}

[] → ""

{} → "[object Object]"

Result → "" + "[object Object]"

🎯 Rule

When using +, JavaScript prefers string concatenation.

4️⃣
let a = 10;
const b = a++;
console.log(a, b);
✅ Output
11 10
🧠 Explanation

a++ = post-increment

First assigns value → then increments

Step-by-step:

b = 10;
a = 11;
🎯 Rule

a++ → use first, then increase
++a → increase first, then use

5️⃣
console.log(1 + "2" + 3);
console.log(1 - "2" + 3);
✅ Output
"123"
2
🧠 Explanation
1 + "2" + 3

1 + "2" → "12"

"12" + 3 → "123"

1 - "2" + 3

1 - "2" → -1 (string → number)

-1 + 3 → 2

🎯 Rule

+ prefers string
- * / prefer number

🔥 10 Mini Snippets (HOMEWORK with Explanation)
6️⃣
typeof NaN
✅ Output
"number"
🧠 Explanation

NaN = Not a Number

But its type is number (JS legacy behavior)

🎯 Rule:

NaN is still of type "number"

7️⃣
true + false
✅ Output
1
🧠 Explanation

true → 1

false → 0

1 + 0 = 1

🎯 Rule:

Booleans become numbers in arithmetic operations.

8️⃣
"5" * "2"
✅ Output
10
🧠 Explanation

* forces numeric conversion

"5" → 5

"2" → 2

🎯 Rule:

Arithmetic operators (except +) convert strings to numbers.

9️⃣
[] == false
✅ Output
true
🧠 Explanation

Steps:

[] → ""

"" → 0

false → 0

0 == 0 → true

🎯 Rule:

== performs multiple coercions, making it dangerous.

🔟
0 == false
✅ Output
true
🧠 Explanation

false → 0

0 == 0 → true

🎯 Rule:

Boolean false becomes 0 in loose comparison.

1️⃣1️⃣
"" == false
✅ Output
true
🧠 Explanation

"" → 0

false → 0

🎯 Rule:

Empty string is falsy and equals false using ==.

1️⃣2️⃣
Boolean([])
✅ Output
true
🧠 Explanation

Empty array is an object

All objects are truthy

🎯 Rule:

Objects (even empty) are always truthy.

1️⃣3️⃣
Boolean({})
✅ Output
true
🧠 Explanation

Same rule as arrays.

🎯 Rule:

{} is truthy, not false.

1️⃣4️⃣
null + 0
✅ Output
0
🧠 Explanation

null → 0

0 + 0 = 0

🎯 Rule:

null becomes 0 in numeric operations.

1️⃣5️⃣
undefined == 0
✅ Output
false
🧠 Explanation

undefined only equals null

No numeric conversion here

🎯 Rule:

undefined is only loosely equal to null.

