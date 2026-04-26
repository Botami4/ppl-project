import { describe, it, expect } from "vitest";
import EmployeeStatistics from "./EmployeeStatistics";

describe("EmployeeStatistics", () => {

  const employees1 = [
    { name: "Ágó", age: 25, salary: 3000 },
    { name: "Beni", age: 35, salary: 4000 },
    { name: "Milán", age: 45, salary: 5000 }
  ];

  const employees2 = [
    { name: "Jakab", age: 20, salary: 2000 },
    { name: "Gipsz", age: 30, salary: 3000 },
    { name: "Elek", age: 40, salary: 4000 }
  ];

  it("átlagfizetés számítása 1", () => {
    const stats = new EmployeeStatistics(employees1);
    expect(stats.getAverageSalary()).toBe(4000);
  });

  it("átlagfizetés számítása 2", () => {
    const stats = new EmployeeStatistics(employees2);
    expect(stats.getAverageSalary()).toBe(3000);
  });

  it("max fizetés 1", () => {
    const stats = new EmployeeStatistics(employees1);
    expect(stats.getMaxSalary()).toBe(5000);
  });

  it("max fizetés 2", () => {
    const stats = new EmployeeStatistics(employees2);
    expect(stats.getMaxSalary()).toBe(4000);
  });

  it("min fizetés 1", () => {
    const stats = new EmployeeStatistics(employees1);
    expect(stats.getMinSalary()).toBe(3000);
  });

  it("min fizetés 2", () => {
    const stats = new EmployeeStatistics(employees2);
    expect(stats.getMinSalary()).toBe(2000);
  });

  it("átlagéletkor 1", () => {
    const stats = new EmployeeStatistics(employees1);
    expect(stats.getAverageAge()).toBe(35);
  });

  it("átlagéletkor 2", () => {
    const stats = new EmployeeStatistics(employees2);
    expect(stats.getAverageAge()).toBe(30);
  });

  it("legjobban fizetett dolgozó 1", () => {
    const stats = new EmployeeStatistics(employees1);
    expect(stats.getHighestPaidEmployee()).toBe("Milán");
  });

  it("legjobban fizetett dolgozó 2", () => {
    const stats = new EmployeeStatistics(employees2);
    expect(stats.getHighestPaidEmployee()).toBe("Elek");
  });

});