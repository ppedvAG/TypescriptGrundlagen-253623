
interface Animal {
    name: string;
    age: number | undefined;
    eat?(): void;
}

interface IHaveColor {
    color: string;
}

let dog: Animal | IHaveColor = {
    name: "Fido",
    age: undefined,
    eat: function() {
        console.log("Eating");
    },
    color: "red"
};

let cat: Animal = {
    name: "Miez",
    age: undefined
}

let age: number=0;

class Tier implements Animal, IHaveColor {
    private _name: string = "No name";
    protected previousAge: number =0;
    private static _instanceCount: number=0;
    /* readonly */ age: number | undefined

    constructor(theName: string, color: string, age: number=0) {
        this.name = theName;
        this.age=age;
        this.color = color;
        Tier._instanceCount++;
    }
    // init(): void {
    //     age=1;
    // }
    // umbenennen(newName: string) {
    //     this.name = newName;
    // }

    color: string;

    public static instanceCount() { 
        return Tier._instanceCount;
    }

    get name() {
        return this._name;
    }

    set name(value) {
        if(value === null || value.length<3) {
            throw new Error("Name must be at least 3 Characters");
        }
        this._name=value.toUpperCase();
    }
}

class Hamster extends Tier {
    constructor(name: string, color: string, speed: number) {
        super(name, color);
        this.wheelSpeed = speed;
        this.previousAge = <number>this.age;
    }
    wheelSpeed: number;
}

let fliege = new Tier("sumsum", "black");
fliege.age = -1;
fliege.name = "buzz";
fliege["_name"] = "hoppla";
console.log("Die Fliege heisst ", fliege["_name"]);

//fliege.init();
console.log("Age innen ", fliege.age, ", Age aussen ", age);
let hamster = new Hamster("Pogacar", "orange", 50);

try {
    hamster.name = "x";
} catch (error) {
    console.log(error);
    //throw error;
}

console.log(hamster);//, hamster.previousAge);
console.log(`Es wurden insgesamt ${Tier.instanceCount()} Tier(e) instanziert`);