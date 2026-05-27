import { LinkedList } from "./linkedList.js";

// ── Basic population ────────────────────────────────────────────────────────
const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log("=== toString ===");
console.log(list.toString());
// ( dog ) -> ( cat ) -> ( parrot ) -> ( hamster ) -> ( snake ) -> ( turtle ) -> null

// ── Core methods ────────────────────────────────────────────────────────────
console.log("\n=== Core methods ===");
console.log("size()      :", list.size());       // 6
console.log("head()      :", list.head());       // dog
console.log("tail()      :", list.tail());       // turtle
console.log("at(0)       :", list.at(0));        // dog
console.log("at(2)       :", list.at(2));        // parrot
console.log("at(99)      :", list.at(99));       // undefined

console.log("contains('cat')  :", list.contains("cat"));   // true
console.log("contains('lion') :", list.contains("lion"));  // false

console.log("findIndex('hamster') :", list.findIndex("hamster")); // 3
console.log("findIndex('lion')    :", list.findIndex("lion"));    // -1

// ── prepend ─────────────────────────────────────────────────────────────────
console.log("\n=== prepend('fish') ===");
list.prepend("fish");
console.log(list.toString());
// ( fish ) -> ( dog ) -> ... -> ( turtle ) -> null

// ── pop ─────────────────────────────────────────────────────────────────────
console.log("\n=== pop() ===");
console.log("Removed:", list.pop()); // fish
console.log(list.toString());

// ── Extra credit: insertAt ───────────────────────────────────────────────────
console.log("\n=== insertAt(1, 10, 11) ===");
const numList = new LinkedList();
numList.append(1);
numList.append(2);
numList.append(3);
console.log("Before:", numList.toString()); // ( 1 ) -> ( 2 ) -> ( 3 ) -> null
numList.insertAt(1, 10, 11);
console.log("After :", numList.toString()); // ( 1 ) -> ( 10 ) -> ( 11 ) -> ( 2 ) -> ( 3 ) -> null

// ── Extra credit: removeAt ───────────────────────────────────────────────────
console.log("\n=== removeAt(2) ===");
console.log("Removed:", numList.removeAt(2)); // 11
console.log(numList.toString()); // ( 1 ) -> ( 10 ) -> ( 2 ) -> ( 3 ) -> null

// ── RangeError checks ────────────────────────────────────────────────────────
console.log("\n=== RangeError checks ===");
try {
  numList.insertAt(99, "x");
} catch (e) {
  console.log(e.message);
}
try {
  numList.removeAt(-1);
} catch (e) {
  console.log(e.message);
}
