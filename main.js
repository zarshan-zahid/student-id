
const calculateSalary = (salary) => salary + (salary * 10 / 100);

let salary = Number(prompt("Enter Employee Salary:"));

if (!isNaN(salary) && salary > 0) {
    let finalSalary = calculateSalary(salary);

    console.log("Original Salary:", salary);
    console.log("Bonus (10%):", salary * 0.10);
    console.log("Final Salary:", finalSalary);
} else {
    console.log("Please enter a valid salary.");
}