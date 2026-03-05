"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addTwoNumbers = addTwoNumbers;
var name1 = "Alice";
var age = 30;
var isStudent = false;
var hobbies = [
    "reading",
    "traveling",
    "coding"
];
var person = {
    name: "Bob",
    age: 25,
    isStudent: true,
    hobbies: [
        "music",
        "sports"
    ]
};
function addTwoNumbers(a, b) {
    return a + b;
}
var unknownValue = "This can be any type";
console.log(name1);
console.log(age);
console.log(isStudent);
console.log(hobbies);
console.log(person);
console.log("Any type:", unknownValue);
var sum = addTwoNumbers(5, 10);
console.log("Sum of 5 and 10 is:", sum);
