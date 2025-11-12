const Logger = require('./Logger.js');

class Calculator {
  constructor() {
    this.id = Math.floor(Math.random() * 1000000);
    this.logger = new Logger(this.id);
  }

  add(num1, num2) {
    const value = num1 + num2;
    this.logger.log(value);
    return value;
  }

  subtract(num1, num2) {
    const value = num1 - num2;
    this.logger.log(value);
    return value;
  }

  multiply(num1, num2) {
    const value = num1 * num2;
    this.logger.log(value);
    return value;
  }

  divide(num1, num2) {
    if (num2 === 0) {
        this.logger.log("Error: Division by zero");
        throw new Error("Cannot divide by zero");
    }
    const value = num1 / num2;
    this.logger.log(value);
    return value;
  }
}

module.exports = Calculator;