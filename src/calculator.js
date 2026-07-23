/**
 * Класс калькулятора с базовыми арифметическими операциями.
 */
export class Calculator {
  constructor() {
    this.currentInput = '0';
    this.shouldResetDisplay = false;
  }

  /** Текущее значение на дисплее */
  getDisplay() {
    return this.currentInput;
  }

  /** Добавить цифру */
  appendNumber(number) {
    if (this.shouldResetDisplay) {
      this.currentInput = '0';
      this.shouldResetDisplay = false;
    }

    if (this.currentInput === '0') {
      this.currentInput = number;
    } else {
      this.currentInput += number;
    }

    return this.currentInput;
  }

  /** Добавить десятичную точку */
  appendDecimal() {
    if (this.shouldResetDisplay) {
      this.currentInput = '0';
      this.shouldResetDisplay = false;
    }

    const parts = this.currentInput.split(/[+\-*/]/);
    const lastNumber = parts[parts.length - 1];

    if (!lastNumber.includes('.')) {
      const lastChar = this.currentInput[this.currentInput.length - 1];
      if (['+', '-', '*', '/'].includes(lastChar)) {
        this.currentInput += '0.';
      } else {
        this.currentInput += '.';
      }
    }

    return this.currentInput;
  }

  /** Добавить оператор +, -, *, / */
  appendOperator(operator) {
    if (this.shouldResetDisplay) {
      this.shouldResetDisplay = false;
    }

    const lastChar = this.currentInput[this.currentInput.length - 1];
    if (['+', '-', '*', '/'].includes(lastChar)) {
      this.currentInput = this.currentInput.slice(0, -1) + operator;
    } else {
      this.currentInput += operator;
    }

    return this.currentInput;
  }

  /**
   * Вычислить выражение.
   * При делении на ноль и прочих ошибках возвращает «Ошибка».
   */
  calculate() {
    try {
      let expression = this.currentInput.replace(/×/g, '*');

      if (expression.includes('/0') && !expression.includes('/0.')) {
        this.currentInput = 'Ошибка';
        this.shouldResetDisplay = true;
        return this.currentInput;
      }

      const result = Function('"use strict"; return (' + expression + ')')();

      if (isNaN(result) || !isFinite(result)) {
        this.currentInput = 'Ошибка';
      } else {
        this.currentInput = result.toString();
      }

      this.shouldResetDisplay = true;
      return this.currentInput;
    } catch {
      this.currentInput = 'Ошибка';
      this.shouldResetDisplay = true;
      return this.currentInput;
    }
  }

  /** Сбросить дисплей */
  clear() {
    this.currentInput = '0';
    this.shouldResetDisplay = false;
    return this.currentInput;
  }

  /** Удалить последний символ */
  deleteLast() {
    if (this.shouldResetDisplay) {
      return this.clear();
    }

    if (this.currentInput.length > 1) {
      this.currentInput = this.currentInput.slice(0, -1);
    } else {
      this.currentInput = '0';
    }

    return this.currentInput;
  }

  /** Сложение */
  add(a, b) {
    return a + b;
  }

  /** Вычитание */
  subtract(a, b) {
    return a - b;
  }

  /** Умножение */
  multiply(a, b) {
    return a * b;
  }

  /**
   * Деление.
   * @throws {Error} при делении на ноль
   */
  divide(a, b) {
    if (b === 0) {
      throw new Error('Деление на ноль невозможно');
    }
    return a / b;
  }
}
