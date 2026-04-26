export default class EmployeeStatistics {
    constructor(employees) {
      this.employees = employees;
    }
  
    getAverageSalary() {
      const sum = this.employees.reduce((acc, e) => acc + e.salary, 0);
      return sum / this.employees.length;
    }
  
    getMaxSalary() {
      return Math.max(...this.employees.map(e => e.salary));
    }
  
    getMinSalary() {
      return Math.min(...this.employees.map(e => e.salary));
    }
  
    getAverageAge() {
      const sum = this.employees.reduce((acc, e) => acc + e.age, 0);
      return sum / this.employees.length;
    }
  
    getHighestPaidEmployee() {
      const maxEmployee = this.employees.reduce((prev, curr) =>
        curr.salary > prev.salary ? curr : prev
      );
      return maxEmployee.name;
    }
  }