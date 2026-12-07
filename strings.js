//Task 1
const firstName="Sanvi";
const lastName="Bajracharya";
const city="Lalitpur";
console.log(firstName+" "+lastName+" lives in "+city);

//Task 2
console.log(`${firstName} ${lastName} lives in ${city}`);

//Task 3
const fullName=firstName+" "+lastName;
console.log(fullName.length);  //The space counts too

//Task 4
const one="apple";
const two='apple';
const three=`apple`;
console.log(typeof(one));  
console.log(typeof(two));
console.log(typeof(three));

//Task 5
let message="Welcome";
message += " to";
message += " Techspire";
console.log(message);

//Task 6
const num1="10"+5;
const num2="10"-5;
const num3=Number("10")+5;
console.log(num1);
console.log(num2);
console.log(num3);

//Task 7
const name="Ram Thapa";
const rollNumber=21;
const semester="I";
const college="Techspire";
console.log(`Name: ${name}|Roll No: ${rollNumber}|Semester: ${semester}|College: ${college}`);

//Task 8
const itemName="Notebook";
const price=150;
console.log(`You bought a ${itemName} for Rs.${price}`);

//Task 9
const delivery=20;
console.log(`Total price with delivery is Rs.${price+delivery}`);

//Task 10
console.log(fullName.toUpperCase());
console.log(fullName.toLowerCase());