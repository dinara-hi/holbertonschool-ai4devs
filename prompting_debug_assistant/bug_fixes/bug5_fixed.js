function calculateAge(currentAge) { return currentAge + 1; }

function calculateSalary(salary, bonus) { return salary + bonus; }

const age = Number("25"); const salary = Number("3000"); const bonus = 500;

const nextAge = calculateAge(age); const totalSalary = calculateSalary(salary, bonus);

console.log("Current age:", age); console.log("Next age:", nextAge); console.log("Total salary:", totalSalary);

function displayInformation(name, age) { console.log(name + " is " + age + " years old."); }

displayInformation("Aysel", age);

console.assert(nextAge === 26, "Age calculation failed"); console.assert(totalSalary === 3500, "Salary calculation failed");