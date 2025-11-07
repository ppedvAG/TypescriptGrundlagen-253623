var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Car = /** @class */ (function () {
    function Car(brand) {
        this.brand = brand;
    }
    Car.prototype.changeWheels = function () {
        console.log("Reifenwechsel");
    };
    return Car;
}());
var Vw = /** @class */ (function (_super) {
    __extends(Vw, _super);
    function Vw(color) {
        var _this = _super.call(this, "Volkswagen") || this;
        _this.color = "matt";
        _this.color = color;
        if (_this.color == "metallic") {
            _this.accelerate = function (speed) {
                console.log("New speed");
            };
        }
        return _this;
    }
    Vw.prototype.accelerate = function (endSpeed) {
        throw new Error("Method not implemented.");
    };
    return Vw;
}(Car));
Object.defineProperty(Vw.prototype, "accelerate", {
    writable: false,
    configurable: false
});
var golf = new Vw("metallic");
var polo = new Vw("white");
polo.accelerate = function (speed) {
    console.log("New polo speed");
};
golf.changeWheels();
// let trabbi = new Car("Trabant"); // Compiler-Fehler
golf.accelerate(100);
// polo.accelerate(50);
