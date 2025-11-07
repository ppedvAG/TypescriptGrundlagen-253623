# People + LINQ-Äquivalente in TypeScript

## Person-Klasse

```ts
export class Person {
  constructor(
    public name: string,
    public age: number,
    public friends: Person[] = []
  ) {}
}
```

---

## Generator für Demo-Daten

```ts
export function generatePeople(): Person[] {
  const names = ["Alice", "Bob", "Claire", "David", "Eva", "Felix", "Gina", "Hugo", "Ida", "Jonas"];
  const people = names.map(
    n => new Person(n, Math.floor(Math.random() * 50) + 18)
  );

  for (const p of people) {
    const friendCount = Math.floor(Math.random() * 3);
    for (let i = 0; i < friendCount; i++) {
      const friend = people[Math.floor(Math.random() * people.length)];
      if (friend !== p && !p.friends.includes(friend)) {
        p.friends.push(friend);
      }
    }
  }

  return people;
}
```

---

## LINQ → JavaScript / TypeScript Array-Methoden

| LINQ               | JavaScript/TypeScript                     | Beispiel                                      |
|-------------------|-------------------------------------------|-----------------------------------------------|
| `Where`            | `.filter(...)`                            | `arr.filter(x => x.age > 30)`                 |
| `Select`           | `.map(...)`                               | `arr.map(x => x.name)`                        |
| `SelectMany`       | `.flatMap(...)`                           | `arr.flatMap(x => x.friends)`                 |
| `OrderBy`          | `.sort((a,b)=>...)`                       | `arr.sort((a,b)=>a.age-b.age)`                |
| `OrderByDescending`| `.sort((a,b)=>...).reverse()`             | `arr.sort((a,b)=>b.age-a.age)`                |
| `Any`              | `.some(...)`                              | `arr.some(x => x.age > 50)`                   |
| `All`              | `.every(...)`                             | `arr.every(x => x.age >= 18)`                 |
| `FirstOrDefault`   | `.find(...) ?? defaultValue`              | `arr.find(x => x.name==="Eva") ?? null`       |
| `Average`          | `.reduce(...) / length`                   | `arr.reduce((s,x)=>s+x.age,0) / arr.length`   |
| `Count`            | `.length`                                 | `arr.length`                                  |

---

## main.ts – zum Ausprobieren

```ts
import { generatePeople } from "./generatePeople.js";

export function main() {
  const people = generatePeople();
  console.log("People:", people);

  // const adults = people.filter(p => p.age >= 30);
  // const names = people.map(p => p.name);
  // const sorted = people.sort((a, b) => a.age - b.age);
  // const hasUnder20 = people.some(p => p.age < 20);
  // const allAdults = people.every(p => p.age >= 18);
  // const claire = people.find(p => p.name === "Claire") ?? null;
  // const avgAge = people.reduce((s, p) => s + p.age, 0) / people.length;
  // const allFriendsFlat = people.flatMap(p => p.friends);
}

main();
```
