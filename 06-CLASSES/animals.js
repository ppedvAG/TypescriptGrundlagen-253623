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
var dog = {
    name: "Fido",
    age: undefined,
    eat: function () {
        console.log("Eating");
    },
    color: "red"
};
var cat = {
    name: "Miez",
    age: undefined
};
var age = 0;
var Tier = /** @class */ (function () {
    function Tier(theName, color, age) {
        if (age === void 0) { age = 0; }
        this._name = "No name";
        this.name = theName;
        this.age = age;
        this.color = color;
        Tier._instanceCount++;
    }
    Tier.prototype.init = function () {
        age = 1;
    };
    Tier.prototype.umbenennen = function (newName) {
        this.name = newName;
    };
    Tier.instanceCount = function () {
        return Tier._instanceCount;
    };
    Object.defineProperty(Tier.prototype, "name", {
        get: function () {
            return this._name;
        },
        set: function (value) {
            if (value === null || value.length < 3) {
                throw new Error("Name must be at least 3 Characters");
            }
            this._name = value.toUpperCase();
        },
        enumerable: false,
        configurable: true
    });
    Tier._instanceCount = 0;
    return Tier;
}());
var Hamster = /** @class */ (function (_super) {
    __extends(Hamster, _super);
    function Hamster(name, color, speed) {
        var _this = _super.call(this, name, color) || this;
        _this.wheelSpeed = speed;
        return _this;
    }
    return Hamster;
}(Tier));
var fliege = new Tier("sumsum", "black");
fliege.age = -1;
fliege.name = "buzz";
fliege["_name"] = "hoppla";
console.log("Die Fliege heisst ", fliege["_name"]);
fliege.init();
console.log("Age innen ", fliege.age, ", Age aussen ", age);
var hamster = new Hamster("Pogacar", "orange", 50);
try {
    hamster.name = "x";
}
catch (error) {
    console.log(error);
    //throw error;
}
console.log(hamster);
console.log("Es wurden insgesamt ".concat(Tier.instanceCount(), " Tier(e) instanziert"));
