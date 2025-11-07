"use strict";
let b = true;
let s = "Yes";
let n = 10;
let t = { name: "Hans" };
let u = { name: "The User" };
t.name = "Anderer Name";
// t.age=20 // Compilerfehler
let p = { name: "Max", age: 30 };
u = p;
// p=u; // Compilerfehler
let p2;
p2 = { name: "a", age: undefined };
p2 = u;
u.name = "Michelle";
console.log(b, s, n, typeof (n), t, typeof (t), u, typeof (u));
let dog = {
    name: "Fido",
    eat: function () {
        console.log("Eating");
    }
};
let cat = {
    name: "Miez",
    age: undefined
};
//# sourceMappingURL=demo.js.map