## Q6 (c) Local vs Global Variables

|Feature    | Local Variable  |Global Variable |
|-----------|---------------------------|----------------------|
|Declared   | inside	A function        |	Outside all functions|
|Accessible |  Only within that function|Anywhere in the script|
|Lifetime   | Created & destroyed with function|  Exists throughout the program|

### Example:
```js
let globalVar = "I am global"; // Global

function myFunction() {
  let localVar = "I am local"; // Local
  console.log(globalVar);  // ✅ Accessible
  console.log(localVar);   // ✅ Accessible
}

myFunction();
console.log(globalVar);  // ✅ Accessible
console.log(localVar);   // ❌ Error: not defined
```