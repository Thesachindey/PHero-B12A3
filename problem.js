/** Problem -01 ( Divide the Asset ) */
var area=15 ;
console.log(area/2);


/** Problem -02 ( Cycle or Laptop ) */
var money = 100000;
if (money>=25000) {
    console.log("laptop");
} else if(money>=10000) {
    console.log("Cycle");
}else{
    console.log("Chocolate");
}


/** Problem -03 ( Medicine Planner ) */
var lastDay = 6 ;
//write your code here

for (var day = 1; day <= lastDay; day++) {
  (day%3===0)? console.log(`${day} - medicine`): console.log(`${day} - rest`)
}


/** Problem 04 - (Delete / Store) */
var fileName= "#docx.xpdf";
//write your code here
var storeRule=fileName;

if (
    storeRule.slice(0,1)==="#"|| 
    storeRule.slice(-5)===".docx"||
    storeRule.slice(-4)===".pdf" 
) {
    console.log("Store")
}else{
    console.log("Delete")
}



// ------------------------

// if (fileName.endsWith(".jpg") || fileName.endsWith(".png")||fileName.endsWith(".docx")||fileName.startsWith("#") ) {
//     console.log("Store")
// }else{
//     console.log("Delete")
// }

/** Problem 05 - ( PH Email Generator )  */
var Student= {  name: "mewo" , roll: 96 ,department: "cse"  }
//write your code here
var Output=Student.name.toLowerCase()+Student.roll+"."+Student.department+"@ph.ac.bd";
console.log(Output);


/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here
var currentSalary=startingSalary;
for (var index = 1; index <=experience; index++) {
   
    currentSalary += currentSalary * 5/100;
}
console.log(currentSalary.toFixed(2));