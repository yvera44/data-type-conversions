//JavaScript Objects
let employee = {
    fistName: "Yair",
    lastName: "Vera",
    birthDate: new Date("September 22, 2001"),
    numYearsEmployment: 3,
    department: "Engineering",
    title: "CEO",
    isActice: true,
    salary: 120000
};

// Convert to JSON String
let jsonValue = JSON.stringify(employee);
console.log(jsonValue);
jsonValue = JSON.stringify(employee, null, 2);
console.log(jsonValue);

//Converting Value back to Object
let newEmployee = JSON.parse(jsonValue);
console.log(newEmployee);

//Wrting JSON Directly
let jsonString = `{
    "firstName": "Esmeralda",
    "lastName": "Baja"
}`;
let obj = JSON.parse(jsonString);
console.log(obj);

//Improperly formatted JSON
let notJSON = "hello";
let newObj = JSON.parse(notJSON);