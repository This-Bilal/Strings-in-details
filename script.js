// A. JS String is a primititve data type used to represent textual contents.
// String is a sequence of characters enclosed in a quote. They are immutable cause they cannot be changed directly but can be manipulated with some methods like slice and co.
// Strings can be enclosed in double quote, single quote and template literals/backticks.

// Instead of the normal way we create strings by assigning it to a variable, we can actually create it in such a way it will serve as an object when consoled. Example below:

// New string method
const constructor = new String("Hello world!")
console.log(constructor);
// This is the normal way not serving as an object when consoled.
const string = "Fawaz"
console.log(string);

// length property
console.log(constructor.length);
// Note: space is being counted too.

// Index
console.log(constructor[1]);
console.log(constructor[5]);
console.log(constructor.charAt(6));

// B. String immutability: strings cannot be changed directly but can be manipulated with some methods like slice and concat.
let text = "Hello world!"
console.log(text);
// Manipulating the string with the slice method
text = "Y" + text.slice(1)
console.log(text);

// C. String Concatenation: adding two or more strings together.
let first = "Hello"
let second = "world"

console.log(first+" "+second);
// concat method from array
const concat = first.concat(" ", second)
console.log(concat);

let comb = `Hello ${'world'}, ${'here'} i ${'come'}!`
console.log(comb);

// D. Template literals - use of backticks
let name = "Fawaz"
let age = 13

let sentence = `My name is ${name} and i am ${age} years old.`
console.log(sentence);

// Multiline strings
const message = `
Hello
Welcome
To JS`
console.log(message);

// E. COMMON JS STRING METHODS
// 1. toUpperCase(): used to convert strings to uppercase. 
// 2. toLowerCase()
// 3. trim(): used to remove white spaces before and after a string.

let yo = " Hey "
console.log(yo);
console.log(yo.length);
const yoo = yo.trim();
console.log(yoo);
console.log(yoo.length);

console.log(text.trim());
// Note: trim does not erase the space in bewteen strings.
// We also can specify whether we want to trim from the start or the end.

console.log(yo.trimStart().length);

console.log(yo.trimEnd().length);

// 4. includes(): used to check if a string contains a value and it returns a boolean value.
const hold = "Javascript is so fun"
console.log(hold.includes("fun"));
console.log(hold.includes("J"));

// 5. indexOf(): Find the position of a substring.
console.log(hold.indexOf("is"));
console.log(hold.indexOf("iss"));
// Note: -1 in the console indicates that the specified values is not present in the string.

// 6. slice(): used to extract a portion of a string, it supports negative values.
console.log(hold.slice(0, 10));
console.log(hold.slice(0, -2));

// 7. substring(): similar to slice, it is used to extract a portion of a string, but it does not support negative values.
console.log(hold.substring(11, 13));

// 8. replace(): used to replace part or all of a string with another value.
const news = "I love Java"
console.log(news.replace("Java", "Javascript"));

const r = "hey"
console.log(r.replace("hey", "hello"));

// 9. split(): used to covert a string into an array.
const fruit = "apple banana orange lemon"
console.log(fruit);
console.log(fruit.split(" "));

// 10. charAt(): used to access the character at a specified index. It does not support negative values, if you try to access a negative index it will return an empty string.
const java = "Javascript"
console.log(java.charAt(3));

// 11. concat(): used to join two or more strings together.
const a = "Hello"
const b = "world"
console.log(a.concat(" ", b));

// F. Escape characters: used to include special characters in a string. It is denoted by a backslash (\) followed by the character you want to include.
const escape = "I am a \"developer\""
console.log(escape); 
// Note: the backslash is not included in the output, it is only used to escape the special character.
// To add a backslash in a string, you need to escape it with another backslash.
const backslash = "This is a backslash: \\"
console.log(backslash);

const newLine = "This is a new line \n This is another new line"
// Note: \n is used to create a new line in a string.
console.log(newLine);

const tab = "This is a tab \t This is another tab"
// Note: \t is used to create a tab in a string.
console.log(tab);

// G. String comparison: strings can be compared using the comparison operators (==, ===, !=, !==, >, <, >=, <=). The comparison is done based on the Unicode values of the characters in the string.
const str1 = "Hello"
const str2 = "hello"
console.log(str1 == str2);
console.log(str1 === str2);
// Note: the comparison is case sensitive, so "Hello" and "hello" are considered different strings. Case sensitive cause string itself is case sensitive.

// I ITERATING THROUGH STRINGS
let loopWord = "Hello"

for(let i = 0; i < loopWord.length; i++){
    console.log(loopWord[i]);
}

// another way of iterating through strings.
for (let char of loopWord){
    console.log(char);
}

// J. CONVERTING OTHER DATA TYPES TO STRINGS
// 1. Using the String() function
const num = 123
const str = String(num)
console.log(str);
console.log(typeof str);
const bool = true
const boolStr = String(bool)
console.log(boolStr);
console.log(typeof boolStr);
// 2. Using the toString() method
const num2 = 456
const strr2 = num2.toString()
console.log(strr2);
console.log(typeof strr2);

const capitalize =(word) => {
    return word.charAt(0).toUpperCase() + word.slice(1)
}
console.log(capitalize("javascript"));

//
function isGmail (email) {
    return email.includes("@gmail.com") === true ? "Valid Gmail address" : "Invalid Gmail address"
}
console.log(isGmail("ola@gmail.com"));
console.log(isGmail("ola"));

//
function hiddenNum(num) {
    return num.replace("123", "***")
}

console.log(hiddenNum("08012345678"));

//
function hidenum(nums) {
    let firstNum = nums[0]
    let lastNum = nums[nums.length - 1]

    let hidden = "*".repeat(nums.length - 2)

    return firstNum + hidden + lastNum
}

console.log(hidenum("08123456785")); 

// self
function done(number) {
    let first = number[0]
    let last = number[number.length - 1]

    let hid = "*".repeat(number.length - 2)
    return first + hid + last
}

console.log(done("09021099973"));

function dew(numz) {
    let front = numz[0]
    let back = numz[numz.length - 1]

    let hides = "*".repeat(numz.length - 2)
    return front + hides + back
}

console.log(dew("08167182469"));


// Assignment 5
function email(name) {
    let split = name.split("@")
    let start = split[0]
    let slice = name.slice(-10)
    let one = start[0]
    let mid = "*".repeat(start.length - 1)
    return one + mid + slice
}
console.log(email("Olaniyizainab@gmail.com"));

// 1.
let firstName = "Azeez"
let lastName = "Fawaz"
let random = Math.floor(Math.random() * 10 + 1)

let userName = firstName.concat(lastName, random).toLowerCase()

console.log(userName);

// 2. 
let words = "I have a target to meet"
let split = words.split(" ")
console.log(split.length);

// 3. 
let animal = "hippopotamus"
console.log(animal.includes("z"));

// 4. 
function greetUser(name) {
    console.log("Hello there " + name);
}

greetUser("Fawaz") 

let re = "yoo"
console.log(re);