var b = true;
var s = "Yes";
var n = 10;
var t = { name: "Hans" };
var u = { name: "The User" };
t.name = "Anderer Name";
// t.age=20 // Compilerfehler
var p = { name: "Max", age: 30 };
u = p;
console.log(u);
// p=u; // Compilerfehler
var p2;
p2 = { name: "a", age: undefined };
// p2=u; // Fehler, weil age nicht als age? definiert ist
u.name = "Michelle";
console.log(b, s, n, typeof (n), t, typeof (t), u, typeof (u));
console.log("//////////////////////////////");
var someAny = 1;
someAny = "string";
function getData() {
    var result = 1;
    return result;
}
var data = getData();
console.log(data, typeof (data));
function getOtherData() {
    var result = 1;
    return result;
}
var data2 = getOtherData();
if (typeof data2 === "number") {
    console.log(data2 + 10);
}
else if (typeof data2 === "string") {
    console.log(data2.toUpperCase());
}
// let gehtNicht: never = 1;
function throwError(message) {
    throw new Error(message);
}
function infiniteLoop() {
    while (true) { }
}
function doSomething(value) {
    if (typeof value === "string") {
        console.log("String: " + value.toUpperCase());
    }
    else if (typeof value === "number") {
        console.log("Number: " + (value + 10));
    }
    else {
        var _exhaustiveCheck = value;
    }
}
var firstUser = 1;
var admin = "Admin";
var powerUser = { name: "hans", role: "Admin" };
var anotherUser = { name: "max", id: 1 };
function getArea(shape) {
    switch (shape.kind) {
        case "circle":
            return Math.PI * Math.pow(shape.radius, 2);
        case "square":
            return Math.pow(shape.sideLength, 2);
    }
}
var currentAges = {
    "Adam": 30,
    "Berta": 45
};
console.log(currentAges["adam"]);
var Colors;
(function (Colors) {
    Colors["Red"] = "R";
    Colors["Green"] = "G";
    Colors["Blue"] = "B";
})(Colors || (Colors = {}));
var OtherColors = {
    Red: "red",
    Blue: "blue"
};
// let aColor = Colors.Blue;
var otherColor = OtherColors.Red;
// console.log(aColor);
console.log(otherColor);
