function numOrString(a, b) {
    return a + b;
}
function optDefault(first, second) {
    if (second === void 0) { second = "n.n"; }
    return first + second;
}
function optNoDefault(first, second) {
    return first + ((second === undefined) ? "not defined" : second);
}
console.log(optDefault("eins"), optDefault("eins", "zwei"));
console.log(optNoDefault("eins", "n.n"), optNoDefault("eins"));
function sum() {
    var args = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        args[_i] = arguments[_i];
    }
    var result = args.reduce(function (p, c) { return p + c; }, 0);
    return result;
}
function arraySum(args) {
    var result = args.reduce(function (p, c) { return p + c; }, 0);
    return result;
}
console.log(sum(1, 2, 3), sum(1, 2, 3, 4, 5), arraySum([3, 4, 5]));
var aLaLambda = function (a) { return a * a; };
var xsquare = aLaLambda(20);
console.log(xsquare);
