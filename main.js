// JavaScript practice: arrays, strings, functions and nested arrays

// ---------- Helper functions ----------

// Prints the position of a name in a list, or a warning if it is missing
function search(list, name) {
    const position = list.indexOf(name);

    if (position !== -1) {
        console.log(name, "Position:", position);
    } else {
        console.log("Warning: Name not found!");
    }
}

// Returns the average of an array of numbers
function average(grades) {
    let sum = 0;
    for (let i = 0; i < grades.length; i++) {
        sum += grades[i];
    }
    return sum / grades.length;
}

// ---------- Part 1: working with names ----------

const text = prompt("Enter 5 student names separated by (-):");
const names = text.split("-");

if (names.length !== 5) {
    console.log("Error: Enter exactly 5 names!");
} else {
    console.log("Original text:", text);
    console.log("First (-):", text.indexOf("-"));
    console.log("Last (-):", text.lastIndexOf("-"));

    // Sort a copy so the original order stays untouched
    const sortedNames = [...names].sort();
    console.log("Sorted list:", sortedNames);

    // Modify the array
    names.unshift("nour");     // add to the start
    names.push("salma");       // add to the end
    names.pop();               // remove the last
    names.shift();             // remove the first
    names.splice(1, 2, "hana"); // replace 2 items starting at index 1
    console.log("Final list:", names);

    names.push("omar");

    // Remove duplicates
    const newList = [];
    for (let i = 0; i < names.length; i++) {
        if (!newList.includes(names[i])) {
            newList.push(names[i]);
        }
    }

    search(newList, "omar");

    newList.sort();
    const result = newList.join("#");
    console.log("Final string:", result);
}

// ---------- Part 2: students and grades ----------

const students = [
    ["salma", [60, 70, 80]],
    ["omar", [40, 50, 60]],
    ["sara", [30, 40, 50]]
];

for (let i = 0; i < students.length; i++) {
    const name = students[i][0];
    const grades = students[i][1];
    console.log(name, average(grades));
}

console.log("First grade of second student:", students[1][1][0]);
console.log("All students:", students);
