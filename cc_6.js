// Step 2: Base Class
class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    describe() {
        return `Employee: ${this.name} works in the ${this.department} department.`;
    }
}

// Step 3: Subclass Manager
class Manager extends Employee {
    constructor(name, department, teamSize) {
        super(name, department); 
        this.teamSize = teamSize;
    }

    // describe() - ovveride 
    describe() {
        return `Manager: ${this.name} manages the ${this.department} department with a team of ${this.teamSize} employees.`;
    }
}

// Step 5: Company Class
class Company {
    constructor() {
        this.employees = [];
    }

    addEmployee(employee) {
        this.employees.push(employee);
    }

    listEmployees() {
        this.employees.forEach(emp => {
            console.log(emp.describe());
        });
    }
}

// Step 4: Sample Employees and Managers
const emp1 = new Employee("Kaoutar", "HR");
const emp2 = new Employee("Rania", "IT");

const mgr1 = new Manager("kay", "Finance", 25);
const mgr2 = new Manager("Mick", "Engineering", 18);

// Step 6
const company = new Company();

company.addEmployee(emp1);
company.addEmployee(emp2);
company.addEmployee(mgr1);
company.addEmployee(mgr2);

company.listEmployees();