"use strict";
let dog = {
    name: "Fido",
    age: undefined,
    eat: function () {
        console.log("Eating");
    },
    color: "red"
};
let cat = {
    name: "Miez",
    age: undefined
};
let age = 0;
class Tier {
    constructor(theName, color, age = 0) {
        this._name = "No name";
        this.name = theName;
        this.age = age;
        this.color = color;
    }
    init() {
        age = 1;
    }
    umbenennen(newName) {
        this.name = newName;
    }
    get name() {
        return this._name;
    }
    set name(value) {
        this._name = value.toUpperCase();
    }
}
class Hamster extends Tier {
    constructor(name, color, speed) {
        super(name, color);
        this.wheelSpeed = speed;
    }
}
let fliege = new Tier("sumsum", "black");
fliege.age = -1;
fliege.name = "buzz";
fliege["_name"] = "hoppla";
console.log("Die Fliege heisst ", fliege["_name"]);
fliege.init();
console.log("Age innen ", fliege.age, ", Age aussen ", age);
let hamster = new Hamster("Pogacar", "orange", 50);
hamster.name = "Tadej";
console.log(hamster);
//# sourceMappingURL=animals.js.map