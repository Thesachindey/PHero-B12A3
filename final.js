/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
console.log(area / 2);


/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here
if (money >= 25000) {
    console.log("Laptop");
} else if (money >= 10000) {
    console.log("Cycle");
} else {
    console.log("Chocolate");
}

/** Problem -03 ( Medicine Planner ) */
var lastDay = 11;
//write your code here

for (var day = 1; day <= lastDay; day++) {
    (day % 3 === 0) ? console.log(`${day} - medicine`) : console.log(`${day} - rest`)
}


/** Problem 04 - (Delete / Store) */
var fileName = "pdfData.jpg";
//write your code here

var storeRule = fileName;

if (
    storeRule.slice(0, 1) === "#" ||
    storeRule.slice(-5) === ".docx" ||
    storeRule.slice(-4) === ".pdf"
) {
    console.log("Store")
} else {
    console.log("Delete")
}


/** Problem 05 - ( PH Email Generator )  */
var student = { name: "jhankar", roll: 1014, department: "cse" };
//write your code here

var Output = student.name.toLowerCase() + student.roll + "." + student.department + "@ph.ac.bd";
console.log(Output);


/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here

var currentSalary = startingSalary;
for (var index = 1; index <= experience; index++) {

    currentSalary += currentSalary * 5 / 100;
}
console.log(currentSalary.toFixed(2));