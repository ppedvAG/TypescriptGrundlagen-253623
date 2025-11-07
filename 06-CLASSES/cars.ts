abstract class Car {
    constructor(brand: string) {
        this.brand=brand;
    }
    
    brand: string;
    abstract color: string

    changeWheels() {
        console.log("Reifenwechsel");
    }

    abstract accelerate(endSpeed: number): void; 
}

class Vw extends Car {
    constructor(color: string) {
        super("Volkswagen");
        this.color = color;
        if(this.color == "metallic") {
            this.accelerate = function(speed: number) {
                console.log("New speed");
            };
        }
    }
    
    color: string = "matt";
 
    accelerate(endSpeed: number): void {
        throw new Error("Method not implemented.");
    }
}
Object.defineProperty(Vw.prototype, "accelerate", {
    writable: false,
    configurable: false
});
let golf = new Vw("metallic");
let polo = new Vw("white");

polo.accelerate = function(speed: number) {
                console.log("New polo speed");
            };
golf.changeWheels();
// let trabbi = new Car("Trabant"); // Compiler-Fehler

golf.accelerate(100);
// polo.accelerate(50);
