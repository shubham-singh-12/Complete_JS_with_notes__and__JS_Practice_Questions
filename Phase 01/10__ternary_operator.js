// ==================================================================================================================================================
// ================================================================ TERNARY OPERATOR ================================================================
// ==================================================================================================================================================

// 1. Check whether a number is even or odd using ternary operator.
let givenNumber_1 = 2.2;
let finalResult_1;

finalResult_1 =
    typeof givenNumber_1 !== "number" || !Number.isInteger(givenNumber_1)
        ? "Invalid Inputs"
        : givenNumber_1 % 2 === 0
          ? `${givenNumber_1} is EVEN`
          : `${givenNumber_1} is ODD`;

console.log(finalResult_1);

// ==================================================================================================================================================
// 2. Check whether age is above 18 using ternary operator.
let userAge_2 = "17";
let finalResult_2;

finalResult_2 =
    typeof userAge_2 !== "number" ||
    !Number.isInteger(userAge_2) ||
    userAge_2 <= 0
        ? "Invalid Inputs"
        : userAge_2 === 18
          ? "User is 18 yrs old."
          : userAge_2 > 18
            ? `User is Adult`
            : `User is Minor`;

console.log(finalResult_2);

// ==================================================================================================================================================
// 3. Find the greater number between two values using ternary operator.
let firstNumber_3 = 2;
let secondNumber_3 = 4;
let greatestNumber_3;

greatestNumber_3 =
    typeof firstNumber_3 !== "number" ||
    typeof secondNumber_3 !== "number" ||
    !Number.isInteger(firstNumber_3) ||
    !Number.isInteger(secondNumber_3)
        ? "Invalid Inputs"
        : firstNumber_3 === secondNumber_3
          ? `${firstNumber_3} Equals to ${secondNumber_3}`
          : firstNumber_3 > secondNumber_3
            ? `${firstNumber_3} Greater than ${secondNumber_3}`
            : `${secondNumber_3} Greater than ${firstNumber_3}`;

console.log(greatestNumber_3);

// ==================================================================================================================================================
// 4. Determine whether a number is positive or negative using a ternary expression.
let givenNumber_4 = -1;
let finalResult_4;

finalResult_4 =
    typeof givenNumber_4 !== "number" || !Number.isFinite(givenNumber_4)
        ? "Invalid Inputs"
        : givenNumber_4 === 0
          ? "Given Number is Zero"
          : givenNumber_4 > 0
            ? `${givenNumber_4} is Positive`
            : `${givenNumber_4} is Negative`;

console.log(finalResult_4);

// ==================================================================================================================================================
// 5. Determine whether someone is a minor or adult (under/over 18) using a ternary expression.
let userAge_5 = 34;
let finalResult_5;

finalResult_5 =
    typeof userAge_5 !== "number" ||
    !Number.isInteger(userAge_5) ||
    userAge_5 <= 0
        ? "Invalid Age"
        : userAge_5 === 18
          ? "User is 18 yrs old."
          : userAge_5 > 18
            ? "User is Adult"
            : "User is Minor";

console.log(finalResult_5);

// ==================================================================================================================================================
// 6. Determine the larger of two scores using a ternary expression.
let firstScore_6 = 56;
let secondScore_6 = 54;
let greatestScore_6;

greatestScore_6 =
    typeof firstScore_6 !== "number" ||
    typeof secondScore_6 !== "number" ||
    !Number.isFinite(firstScore_6) ||
    !Number.isFinite(secondScore_6) ||
    firstScore_6 < 0 ||
    secondScore_6 < 0
        ? "INVALID INPUTS"
        : firstScore_6 === secondScore_6
          ? `Both Scores are Equal (${firstScore_6} == ${secondScore_6})`
          : firstScore_6 > secondScore_6
            ? `${firstScore_6} Greater than ${secondScore_6}`
            : `${secondScore_6} is Greater than ${firstScore_6}`;

console.log(greatestScore_6);