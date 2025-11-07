let b = true;
let s: string="Yes";
let n = 10;
let t = { name: "Hans"};
type User = { name: string};
type Person = { name: string, age: number};
type PersonAnyAge = { name: string, age: number | undefined};
let u: User = { name: "The User"};
t.name = "Anderer Name";
// t.age=20 // Compilerfehler

let p: Person = { name: "Max", age: 30};
u=p;
console.log(u);
// p=u; // Compilerfehler
let p2: PersonAnyAge;
p2 = { name: "a", age: undefined};
// p2=u; // Fehler, weil age nicht als age? definiert ist
u.name  ="Michelle";


console.log(b, s, n, typeof(n), t, typeof(t), u, typeof(u));

console.log("//////////////////////////////");

let someAny: any = 1;
someAny="string";

function getData(): any {
    const result : any = 1;
    return result;
}

let data = getData();
console.log(data, typeof(data));

function getOtherData(): unknown {
    const result : any = 1;
    return result;
}

let data2 = getOtherData();
if(typeof data2 === "number") {
    console.log(data2 + 10);
}
else if(typeof data2 === "string") {
    console.log(data2.toUpperCase());
}

// let gehtNicht: never = 1;

function throwError(message: string): never {
    throw new Error(message);
}

function infiniteLoop(): never {
    while(true) {   }
}

type Id = string | number; // | boolean;

function doSomething(value: Id) {
    if (typeof value === "string") {
        console.log("String: " + value.toUpperCase());
    } else if (typeof value === "number") {
        console.log("Number: " + (value + 10));
    } else {
        const _exhaustiveCheck: never = value;
    } 
}

// Union types und Intersect Types
// Input value

type Identified = Id | User;

const firstUser: Identified = 1;
const admin: Identified = "Admin";

type Role = { role: string}
type DbUser = Role & User;
const powerUser: DbUser = { name: "hans", role: "Admin"};

type UserWithId = {id: Id} & User;
const anotherUser : UserWithId = { name: "max", id: 1};


// Discriminated unions

interface Circle {
  kind: "circle";
  radius: number;
}

interface Square {
  kind: "square";
  sideLength: number;
}

type Shape = Circle | Square;

function getArea(shape: Shape) {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.sideLength ** 2;
  }
}

type UserAges= Record<string,number>;

const currentAges: UserAges = {
    "Adam": 30,
    "Berta": 45
};

console.log(currentAges["adam"]);

enum Colors {
    Red = "R",
    Green = "G",
    Blue="B"
}

const OtherColors = {
    Red: "red",
    Blue: "blue"
}


// let aColor = Colors.Blue;
let otherColor = OtherColors.Red;

// console.log(aColor);
console.log(otherColor);
