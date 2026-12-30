// ==================================================================================================================================================
// ================================================================= TRUTHY / FALSY =================================================================
// ==================================================================================================================================================

// 1. Check whether an empty string is truthy or falsy.
let givenString_1 = "";

if (givenString_1) {
    console.log("Truthy");
} else {
    console.log("Falsy");
}

// ==================================================================================================================================================
// 2. Check whether `0` is truthy or falsy.
let givenDigit_2 = 0;

if (givenDigit_2) {
    console.log("Truthy");
} else {
    console.log("Falsy");
}

// ==================================================================================================================================================
// 3. Check whether `[]` is truthy or falsy.
let givenArray_3 = [];

if (givenArray_3) {
    console.log("Truthy");
} else {
    console.log("Falsy");
}

// ==================================================================================================================================================
// 4. Create a variable and print `"Valid"` if it has a value otherwise print `"Invalid"`.
let variable_4;

if (variable_4 !== undefined && variable_4 !== null) {
    console.log("Valid");
} else {
    console.log("Invalid");
}

// ==================================================================================================================================================
// 5. Determine if undefined is truthy or falsy.
let undefined_5 = undefined;

if (undefined_5) {
    console.log("Truthy");
} else {
    console.log("Falsy");
}

// ==================================================================================================================================================
// 6. Determine if the number -1 is truthy or falsy.
let givenNumber_6 = -1;

if (givenNumber_6) {
    console.log("Truthy");
} else {
    console.log("Falsy");
}

// ==================================================================================================================================================
// 7. Determine if an empty array [] is truthy or falsy.
let givenArray_7 = [];

if (givenArray_7) {
    console.log("Truthy");
} else {
    console.log("Falsy");
}

// ==================================================================================================================================================
// 8. Declare a variable and output "Set" if it holds a value, otherwise output "Not Set".
let givenVariable_8 = "Hello";

if (givenVariable_8 !== undefined && givenVariable_8 !== null) {
    console.log("Set");
} else {
    console.log("Not Set");
}