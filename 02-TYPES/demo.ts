let b: boolean = true;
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
// p=u; // Compilerfehler
let p2: PersonAnyAge;
p2 = { name: "a", age: undefined};
p2=u;
u.name  ="Michelle";


console.log(b, s, n, typeof(n), t, typeof(t), u, typeof(u));

interface Animal {
    name: string;
    age: number | undefined;
    eat?(): void;
}

let dog: Animal = {
    name: "Fido",
    eat: function() {
        console.log("Eating");
    }
};

let cat: Animal = {
    name: "Miez",
    age: undefined
}