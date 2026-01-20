//  Var Let Const (Difference):

// Var Old Javascript / Let and Const new Javascript
// Var Function scoped : It can be used anywhere in parent function

function abcd() {
  for (var i = 0; i < 12; i++) {
    console.log(i);
  }
  console.log(i);
}

abcd();

// Let Const braces scoped

function abcd() {
  for (let i = 0; i < 12; i++) {
    console.log(i);
  }
  console.log(i);
}

abcd();

// Var adds itself to the window object and Let Const Does not

// ----------------------------------------------------------------------------------------------------

// Execution Context : Is a container where function code is executed and it is always created whenever
// a function is called. It contains three things :
// 1) Variables
// 2) Built in fucntion inside
// 3) Lexical environment of that function // Lexical Environment : chart in which it is written particular function can access which things and which
// things not (scope)

function abcd() {
  var a = 12;
  function def() {
    var b = 22;
  }
}

// ------------------------------------------------------------------------------------------------

// How to copy reference values : (spread operator ...)

var a = [1, 2, 3, 4, 5];
var b = [...a];

var obj = { name: "Rehman" };
var copy = { ...obj };

// ------------------------------------------------------------------------------------------------

// Truthy and falsy
// Falsy Values -> o , false , undefined , null , NaN , document.all

if (0) {
  console.log("Hey");
} else {
  console.log("Hello");
}

if ("Rehman") {
  console.log("Hey");
} else {
  console.log("Hello");
}

// --------------------------------------------------------------------------------------------------

// ForEach Loop : Only works in array . By Default does not make changes in array

var a = [1, 2, 3, 4, 5];

a.forEach(function (val) {
  console.log(val + 2);
});

// ForIn : To make loop for objects

var me = {
  name: "Rehman",
  age: 20,
  city: "RWP",
};

for (var key in me) {
  console.log(key, me[key]);
}

// --------------------------------------------------------------------------------------------------

// CallBack Funtions : normal function that runs later 

setTimeout(function () {
  console.log(" After 5 seconds");
}, 5000);


// FirstClass Functions : use function as a value 

// function abcd(a){
//   a();
// }
// abcd (function(){console.log("hey");})

// -------------------------------------------------------------------------------------------------

// how to delete object 

var obj = {
  name: "Rehman",
  age: 20
}

delete obj.age;


