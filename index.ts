let names: string[] = ["Nur", "jamac", "Ali"];
let grades: number[] = [12, 33, 44, 555, 663];
let userStatus: boolean[] = [true, false];

// names.push(32);       // ❌ Error
// grades.push("saalax"); // ❌ Error
// status.push("22");     // ❌ Error

console.log(names);
console.log(grades);
console.log(userStatus);

// Convert to TypeScript
// let products = ["Phone", "Laptop", 99];
let products: string[] = ["phone","tablet","keyboard"]
console.log(products)


// Use Tuples for Fixed Values
let Placelocation: [string, number, number] = ["Mogadishu", 2.0469, 45.3182];

Placelocation.push(34)
Placelocation.push("34")
Placelocation.push("34")

console.log(Placelocation)