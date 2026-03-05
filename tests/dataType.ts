let name1: string = "Alice";
let age: number = 30;
let isStudent: boolean = false;
let hobbies: string[] = [
    "reading",
    "traveling",
    "coding"
];
let person: {
    name: string; age: number; isStudent: boolean; hobbies: string[]
} = {
    name: "Bob",
    age: 25,
    isStudent: true,
    hobbies: [
        "music",
        "sports"
    ]
};

function addTwoNumbers(a: number, b: number) {
    return a + b;
}
let unknownValue: any = "This can be any type";
console.log(name1);
console.log(age);
console.log(isStudent);
console.log(hobbies);
console.log(person);
console.log("Any type:", unknownValue);
const sum = addTwoNumbers(5, 10);
console.log("Sum of 5 and 10 is:", sum);

export { addTwoNumbers };
