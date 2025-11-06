var b = true;
var s = "Yes";
var n = 10;
var t = { name: "Hans" };
var u = { name: "The User" };
t.name = "Anderer Name";
// t.age=20 // Compilerfehler
var p = { name: "Max", age: 30 };
u = p;
console.log(b, s, n, typeof (n), t, typeof (t), u, typeof (u));
