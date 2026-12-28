function calculateAge(currentAge) {
    return currentAge + 1;
}

function calculateSalary(salary, bonus) {
    return salary + bonus;
}

const age = "25";

const salary = "3000";

const bonus = 500;

const nextAge = calculateAge(age);

const totalSalary = calculateSalary(salary, bonus);

console.log("Current age:", age);

console.log("Next age:", nextAge);

console.log("Total salary:", totalSalary);


function displayInformation(name, age) {
    console.log(name + " is " + age + " years old.");
}

displayInformation("Aysel", age);