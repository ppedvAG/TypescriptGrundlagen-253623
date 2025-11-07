function numOrString(a: string, b:string): string;
function numOrString(a:number, b:number): number;

function numOrString(a: any, b:any): any{
    return a + b;
}

function optDefault(first: string, second: string = "n.n") {
    return first + second;
}

function optNoDefault(first: string, second?: string) {
    return first + ((second === undefined) ? "not defined" : second);
}

console.log(optDefault("eins"), optDefault("eins", "zwei"));
console.log(optNoDefault("eins","n.n"), optNoDefault("eins"));

function sum(...args: number[]) : number {
    const result = args.reduce((p,c) => p+c, 0);
    return result;
}

function arraySum(args: number[]) : number {
    const result = args.reduce((p,c) => p+c, 0);
    return result;
}

console.log(sum(1,2,3), sum(1,2,3,4,5), arraySum([3,4,5]));

const aLaLambda: (a: number)=> number = a=> a*a;

let xsquare = aLaLambda(20);
console.log(xsquare);