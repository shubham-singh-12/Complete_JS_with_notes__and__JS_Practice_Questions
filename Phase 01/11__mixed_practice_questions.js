// ==================================================================================================================================================
// ================================================================ MIXED QUESTIONS =================================================================
// ==================================================================================================================================================

// 1. Create a mini biodata program using variables and template literals.
const userName_1 = "Shubham Singh";
let userAge_1 = 23;
const city_1 = "Meerut";
const state_1 = "Uttar Pradesh";
const pincode_1 = 250001;
let userQualifications_1 = "B.Tech in CSE";
let userPrimaryPragrammingSkill_1 = "JavaScript";
let isAvailableForWork_1 = true;

const userBioData_1 = `
===============================================================
                        USER MINI BIODATA
===============================================================
Name            : ${userName_1}
Age             : ${userAge_1}
Location        : ${city_1}, ${state_1} - ${pincode_1}
Qualification   : ${userQualifications_1}
Primary Skill   : ${userPrimaryPragrammingSkill_1}
Status          : ${isAvailableForWork_1 ? "Open to Work" : "Currently Employed"}`;

console.log(userBioData_1);

// ==================================================================================================================================================
// 2. Calculate the area of a rectangle.
let rectangleLength_2 = 20; // (in Cm)
let rectangleWidth_2 = 30; // (in Cm)
let areaOfRectangle;

if (
    typeof rectangleLength_2 !== "number" ||
    typeof rectangleWidth_2 !== "number" ||
    !Number.isFinite(rectangleLength_2) ||
    !Number.isFinite(rectangleWidth_2) ||
    rectangleLength_2 <= 0 ||
    rectangleWidth_2 <= 0
) {
    areaOfRectangle = undefined;
} else {
    areaOfRectangle = rectangleLength_2 * rectangleWidth_2;
}

if (areaOfRectangle === undefined) {
    console.log("INVALID INPUTS");
} else {
    console.log(`Area of Rectangle is: ${areaOfRectangle}`);
}

// ==================================================================================================================================================
// 3. Calculate the simple interest.
let principal_3 = 100; // (in Rupees)
let rate_3 = 2; // (in Percent)
let time_3 = 2; // (in Years)
let simpleInterest_3;

if (
    typeof principal_3 !== "number" ||
    typeof rate_3 !== "number" ||
    typeof time_3 !== "number" ||
    !Number.isFinite(principal_3) ||
    !Number.isFinite(rate_3) ||
    !Number.isFinite(time_3) ||
    principal_3 <= 0 ||
    rate_3 <= 0 ||
    time_3 <= 0
) {
    simpleInterest_3 = undefined;
} else {
    simpleInterest_3 = (principal_3 * rate_3 * time_3) / 100;
}

if (simpleInterest_3 === undefined) {
    console.log("INVALID INPUTS");
} else {
    console.log(`Simple Interest (SI): ${simpleInterest_3}`);
}

// ==================================================================================================================================================
// 4. Convert temperature from Celsius to Fahrenheit.
let celsiusTemperature_4 = 20; // (in ℃)
let fahrenheitTemperature_4;

if (
    typeof celsiusTemperature_4 !== "number" ||
    !Number.isFinite(celsiusTemperature_4) ||
    celsiusTemperature_4 < -273.15
) {
    fahrenheitTemperature_4 = undefined;
} else {
    fahrenheitTemperature_4 = celsiusTemperature_4 * (9 / 5) + 32;
}

if (fahrenheitTemperature_4 === undefined) {
    console.log("INVALID INPUTS");
} else {
    console.log(`${celsiusTemperature_4}℃ = ${fahrenheitTemperature_4}℉`);
}

// ==================================================================================================================================================
// 5. Convert kilometers into meters.
let kiloMeters_5 = 100; // (in numbers)
let meters_5;

if (
    typeof kiloMeters_5 !== "number" ||
    !Number.isFinite(kiloMeters_5) ||
    kiloMeters_5 < 0
) {
    meters_5 = undefined;
} else {
    meters_5 = kiloMeters_5 * 1000;
}

if (meters_5 === undefined) {
    console.log("INVALID INPUTS");
} else {
    console.log(`${kiloMeters_5}Km = ${meters_5}m`);
}

// ==================================================================================================================================================
// 6. Calculate total marks and percentage of 5 subjects.
let firstSubject_6 = 45;
let secondSubject_6 = 65;
let thirdSubject_6 = 45;
let fourthSubject_6 = 45;
let fifthSubject_6 = 67;

let totalMarks_6;
let percentage_6;

if (
    typeof firstSubject_6 !== "number" ||
    typeof secondSubject_6 !== "number" ||
    typeof thirdSubject_6 !== "number" ||
    typeof fourthSubject_6 !== "number" ||
    typeof fifthSubject_6 !== "number" ||
    !Number.isFinite(firstSubject_6) ||
    !Number.isFinite(secondSubject_6) ||
    !Number.isFinite(thirdSubject_6) ||
    !Number.isFinite(fourthSubject_6) ||
    !Number.isFinite(fifthSubject_6) ||
    firstSubject_6 < 0 ||
    secondSubject_6 < 0 ||
    thirdSubject_6 < 0 ||
    fourthSubject_6 < 0 ||
    fifthSubject_6 < 0 ||
    firstSubject_6 > 100 ||
    secondSubject_6 > 100 ||
    thirdSubject_6 > 100 ||
    fourthSubject_6 > 100 ||
    fifthSubject_6 > 100
) {
    totalMarks_6 = undefined;
    percentage_6 = undefined;
} else {
    totalMarks_6 =
        firstSubject_6 +
        secondSubject_6 +
        thirdSubject_6 +
        fourthSubject_6 +
        fifthSubject_6;
    percentage_6 = parseFloat(((totalMarks_6 / 500) * 100).toFixed(2));
}

if (totalMarks_6 === undefined || percentage_6 === undefined) {
    console.log("INVALID INPUTS IN MARKS");
} else {
    console.log(`Total Marks = ${totalMarks_6}`);
    console.log(`Total Percentage = ${percentage_6}%`);
}

// ==================================================================================================================================================
// 7. Calculate electricity bill based on units consumed.
let unitConsumes_7 = 100;
let totalBillAmount_7;

if (
    typeof unitConsumes_7 !== "number" ||
    !Number.isFinite(unitConsumes_7) ||
    unitConsumes_7 < 0
) {
    totalBillAmount_7 = undefined;
} else if (unitConsumes_7 <= 100) {
    totalBillAmount_7 = unitConsumes_7 * 5;
} else if (unitConsumes_7 > 100 && unitConsumes_7 <= 200) {
    totalBillAmount_7 = 100 * 5 + (unitConsumes_7 - 100) * 7;
} else if (unitConsumes_7 > 200 && unitConsumes_7 <= 300) {
    totalBillAmount_7 = 100 * 5 + 100 * 7 + (unitConsumes_7 - 200) * 10;
} else {
    totalBillAmount_7 =
        100 * 5 + 100 * 7 + 100 * 10 + (unitConsumes_7 - 300) * 15;
}

if (totalBillAmount_7 === undefined) {
    console.log("INVALID CONSUMED UNITS");
} else {
    console.log(`Total Electricity Bill: ${totalBillAmount_7}`);
}

// ==================================================================================================================================================
// 8. Create a username generator using first name and birth year.
let userFirstName_8 = "Shubham";
let userBirthYear_8 = 2002;
const currentYear_8 = new Date().getFullYear();

let username_8;

if (
    typeof userFirstName_8 !== "string" ||
    typeof userBirthYear_8 !== "number" ||
    !Number.isInteger(userBirthYear_8) ||
    userBirthYear_8 < 1900 ||
    userBirthYear_8 > currentYear_8
) {
    username_8 = undefined;
} else {
    username_8 = `${userFirstName_8.toLowerCase().trim().slice(0, 4)}${userBirthYear_8}}`;
}

if (username_8 === undefined) {
    console.log("INVALID REQUIRED DETAILS");
} else {
    console.log(`Available username: ${username_8}`);
}

// ==================================================================================================================================================
// 9. Check whether a string starts with a specific letter.
let givenString_9 = "Shubham";
let startingLetter_9 = "s";

let finalResult_9;

if (
    typeof givenString_9 !== "string" ||
    typeof startingLetter_9 !== "string" ||
    givenString_9.trim().length === 0 ||
    startingLetter_9.trim().length === 0
) {
    finalResult_9 = undefined;
} else {
    if (
        givenString_9.trim()[0].toLowerCase() ===
        startingLetter_9.trim().toLowerCase()
    ) {
        finalResult_9 = true;
    } else {
        finalResult_9 = false;
    }
}

if (finalResult_9 === undefined) {
    console.log(`INVALID INPUTS`);
} else if (finalResult_9 === false) {
    console.log(`${givenString_9} does NOT start with ${startingLetter_9}`);
} else {
    console.log(`${givenString_9} STARTS with ${startingLetter_9}`);
}

// ==================================================================================================================================================
// 10. Count the total characters in a sentence excluding spaces.
let givenSentence_10 = "Shubham Singh";
let totalCharacters_10;

if (
    typeof givenSentence_10 !== "string" ||
    givenSentence_10.trim().length === 0
) {
    totalCharacters_10 = undefined;
} else {
    totalCharacters_10 = givenSentence_10.trim().replaceAll(" ", "").length;
}

if (totalCharacters_10 === undefined) {
    console.log("INVALID INPUTS");
} else {
    console.log(`Total Characters are: ${totalCharacters_10}`);
}

// ==================================================================================================================================================
// 11. Build a short personal intro generator using variables and template literals.
let userName_11 = "Shubham Singh";
let userCity_11 = "Meerut";
let userRole_11 = "JavaScript Developer";
let userExperienceYears_11 = 2;

let personalIntro_11;

if (
    typeof userName_11 !== "string" ||
    userName_11.trim().length === 0 ||
    typeof userCity_11 !== "string" ||
    userCity_11.trim().length === 0 ||
    typeof userRole_11 !== "string" ||
    userRole_11.trim().length === 0 ||
    typeof userExperienceYears_11 !== "number" ||
    !Number.isFinite(userExperienceYears_11) ||
    userExperienceYears_11 < 0
) {
    personalIntro_11 = undefined;
} else {
    let yearLabels_11 = userExperienceYears_11 === 1 ? "yr" : "yrs";
    personalIntro_11 = `Hi, I'm ${userName_11.trim()} from ${userCity_11.trim()}. I work as a ${userRole_11.trim()} with ${userExperienceYears_11} ${yearLabels_11} of experience.`;
}

if (personalIntro_11 === undefined) {
    console.log(`INVALID INPUTS`);
} else {
    console.log(personalIntro_11);
}

// ==================================================================================================================================================
// 12. Work out the area and circumference of a circle.
let circleRadius_12 = 5;

let circleArea_12;
let circleCircumference_12;

if (
    typeof circleRadius_12 !== "number" ||
    !Number.isFinite(circleRadius_12) ||
    circleRadius_12 <= 0
) {
    circleArea_12 = undefined;
    circleCircumference_12 = undefined;
} else {
    circleArea_12 = Number((Math.PI * circleRadius_12 ** 2).toFixed(2));
    circleCircumference_12 = Number((2 * Math.PI * circleRadius_12).toFixed(2));
}

if (circleArea_12 === undefined || circleCircumference_12 === undefined) {
    console.log("INVALID RADIUS INPUTS");
} else {
    console.log(`${circleArea_12} \n${circleCircumference_12}`);
}

// ==================================================================================================================================================
// 13. Compute simple interest for a 3-year loan.
let principalAmount_13 = 50000; // (in Rupees)
let annualRate_13 = 8; // (in Percentage)
let timeInterval_13 = 3; // (in Years)

let simpleInterest_13;

if (
    typeof principalAmount_13 !== "number" ||
    typeof annualRate_13 !== "number" ||
    typeof timeInterval_13 !== "number" ||
    !Number.isFinite(principalAmount_13) ||
    !Number.isFinite(annualRate_13) ||
    !Number.isFinite(timeInterval_13) ||
    principalAmount_13 <= 0 ||
    annualRate_13 <= 0 ||
    timeInterval_13 <= 0
) {
    simpleInterest_13 = undefined;
} else {
    simpleInterest_13 =
        (principalAmount_13 * annualRate_13 * timeInterval_13) / 100;
}

if (simpleInterest_13 === undefined) {
    console.log(`INVALID INPUTS`);
} else {
    console.log(simpleInterest_13);
}

// ==================================================================================================================================================
// 14. Convert a temperature from Kelvin to Celsius.
let givenKelvinTemperature_14 = 500; // (in K)

let celsiusTemperature_14;

if (
    typeof givenKelvinTemperature_14 !== "number" ||
    !Number.isFinite(givenKelvinTemperature_14) ||
    givenKelvinTemperature_14 < 0
) {
    celsiusTemperature_14 = undefined;
} else {
    celsiusTemperature_14 = Number(
        (givenKelvinTemperature_14 - 273.15).toFixed(2),
    );
}

if (celsiusTemperature_14 === undefined) {
    console.log(`INVALID TEMPERATURE INPUT`);
} else {
    console.log(`${givenKelvinTemperature_14}K = ${celsiusTemperature_14}℃`);
}

// ==================================================================================================================================================
// 15. Convert miles into kilometers.
let givenMiles_15 = 1; // (in miles)

let requiredKilometers_15;

if (
    typeof givenMiles_15 !== "number" ||
    !Number.isFinite(givenMiles_15) ||
    givenMiles_15 < 0
) {
    requiredKilometers_15 = undefined;
} else {
    requiredKilometers_15 = Number((givenMiles_15 * 1.60934).toFixed(2));
}

if (requiredKilometers_15 === undefined) {
    console.log(`INVALID MILES INPUT`);
} else {
    console.log(`${givenMiles_15} miles = ${requiredKilometers_15}Km`);
}

// ==================================================================================================================================================
// 16. Compute total and average marks across 6 subjects.
let firstSubject_16 = 45;
let secondSubject_16 = 67;
let thirdSubject_16 = 34;
let fourthSubject_16 = 67;
let fifthSubject_16 = 67;
let sixthSubject_16 = 56;

let totalMarks_16;
let averageMarks_16;

if (
    typeof firstSubject_16 !== "number" ||
    typeof secondSubject_16 !== "number" ||
    typeof thirdSubject_16 !== "number" ||
    typeof fourthSubject_16 !== "number" ||
    typeof fifthSubject_16 !== "number" ||
    typeof sixthSubject_16 !== "number" ||
    !Number.isFinite(firstSubject_16) ||
    !Number.isFinite(secondSubject_16) ||
    !Number.isFinite(thirdSubject_16) ||
    !Number.isFinite(fourthSubject_16) ||
    !Number.isFinite(fifthSubject_16) ||
    !Number.isFinite(sixthSubject_16) ||
    firstSubject_16 < 0 ||
    firstSubject_16 > 100 ||
    secondSubject_16 < 0 ||
    secondSubject_16 > 100 ||
    thirdSubject_16 < 0 ||
    thirdSubject_16 > 100 ||
    fourthSubject_16 < 0 ||
    fourthSubject_16 > 100 ||
    fifthSubject_16 < 0 ||
    fifthSubject_16 > 100 ||
    sixthSubject_16 < 0 ||
    sixthSubject_16 > 100
) {
    totalMarks_16 = undefined;
    averageMarks_16 = undefined;
} else {
    totalMarks_16 =
        firstSubject_16 +
        secondSubject_16 +
        thirdSubject_16 +
        fourthSubject_16 +
        fifthSubject_16 +
        sixthSubject_16;
    averageMarks_16 = Number((totalMarks_16 / 6).toFixed(2));
}

if (totalMarks_16 === undefined || averageMarks_16 === undefined) {
    console.log(`INVALID MARKS INPUT`);
} else {
    console.log(`Total Marks: ${totalMarks_16}`);
    console.log(`Average Marks: ${averageMarks_16}`);
}

// ==================================================================================================================================================
// 17. Compute a water bill based on liters consumed.
let waterConsumed_17 = 20;

let billPerLiters_17;

if (
    typeof waterConsumed_17 !== "number" ||
    !Number.isFinite(waterConsumed_17) ||
    waterConsumed_17 < 0
) {
    billPerLiters_17 = undefined;
} else if (waterConsumed_17 <= 5) {
    billPerLiters_17 = waterConsumed_17 * 3;
} else if (waterConsumed_17 > 5 && waterConsumed_17 <= 15) {
    billPerLiters_17 = 5 * 3 + (waterConsumed_17 - 5) * 10;
} else if (waterConsumed_17 > 15 && waterConsumed_17 <= 30) {
    billPerLiters_17 = 5 * 3 + 10 * 10 + (waterConsumed_17 - 15) * 15;
} else {
    billPerLiters_17 = 5 * 3 + 10 * 10 + 15 * 15 + (waterConsumed_17 - 30) * 20;
}

if (billPerLiters_17 === undefined) {
    console.log(`INVALID INPUT OF WATER CONSUMES UNIT`);
} else {
    console.log(
        `Water consumed ${waterConsumed_17}, \nFinal Bill: ${billPerLiters_17}`,
    );
}

// ==================================================================================================================================================
// 18. Build an employee ID generator using department code and joining year.
let departmentCode_18 = "eng";
let joiningYear_18 = 2026;
let sequenceNumber_18 = 42;
let currentYear_18 = new Date().getFullYear();

let employeeID_18;

if (
    typeof departmentCode_18 !== "string" ||
    typeof joiningYear_18 !== "number" ||
    typeof sequenceNumber_18 !== "number" ||
    !Number.isInteger(joiningYear_18) ||
    !Number.isInteger(sequenceNumber_18) ||
    joiningYear_18 > currentYear_18 ||
    departmentCode_18.trim().length === 0 ||
    sequenceNumber_18 <= 0 ||
    joiningYear_18 < 1900
) {
    employeeID_18 = undefined;
} else {
    employeeID_18 = `${departmentCode_18.trim().toLowerCase()}-${joiningYear_18}-${sequenceNumber_18}`;
}

if (employeeID_18 === undefined) {
    console.log(`INVALID INPUTS`);
} else {
    console.log(`Employee ID: ${employeeID_18}`);
}

// ==================================================================================================================================================
// 19. Determine if a string ends with a particular letter.
let givenString_19 = "Shubham Singh";
let particularLetter_19 = "s";

let finalResult_19;

if (
    typeof givenString_19 !== "string" ||
    typeof particularLetter_19 !== "string" ||
    givenString_19.trim().length === 0 ||
    particularLetter_19.trim().length === 0
) {
    finalResult_19 = undefined;
} else {
    if (
        givenString_19.trim().toLowerCase().at(-1) ===
        particularLetter_19.trim().toLowerCase()
    ) {
        finalResult_19 = true;
    } else {
        finalResult_19 = false;
    }
}

if (finalResult_19 === undefined) {
    console.log(`INVALID INPUTS`);
} else if (finalResult_19 === false) {
    console.log(`${givenString_19} does NOT ENDS with ${particularLetter_19}`);
} else {
    console.log(`${givenString_19} ENDS with ${particularLetter_19}`);
}

// ==================================================================================================================================================
// 20. Count how many digits appear in a sentence (ignoring letters and spaces).
let givenSentence_20 = "20 years old";

let digitsAppears_20;

if (
    typeof givenSentence_20 !== "string" ||
    givenSentence_20.trim().length === 0
) {
    digitsAppears_20 = undefined;
} else {
    digitsAppears_20 = 0;

    for (let char of givenSentence_20) {
        if (char >= "0" && char <= "9") {
            digitsAppears_20++;
        }
    }
}

if (digitsAppears_20 === undefined) {
    console.log(`INVALID INPUTS`);
} else {
    console.log(`Total Digits founds: ${digitsAppears_20}`);
}