import { describe, it, expect, beforeEach } from 'vitest';
import { Calculator } from '../../src/calculator.js';

describe('Calculator', () => {
  let calc;

  beforeEach(() => {
    calc = new Calculator();
  });

  describe('getDisplay / clear', () => {
    it('изначально показывает 0', () => {
      expect(calc.getDisplay()).toBe('0');
    });

    it('clear сбрасывает дисплей в 0', () => {
      calc.appendNumber('5');
      expect(calc.clear()).toBe('0');
      expect(calc.getDisplay()).toBe('0');
    });
  });

  describe('appendNumber', () => {
    it('заменяет начальный 0 на введённую цифру', () => {
      expect(calc.appendNumber('7')).toBe('7');
    });

    it('дописывает цифры подряд', () => {
      calc.appendNumber('1');
      calc.appendNumber('2');
      expect(calc.appendNumber('3')).toBe('123');
    });

    it('после вычисления начинает новый ввод', () => {
      calc.appendNumber('2');
      calc.appendOperator('+');
      calc.appendNumber('3');
      calc.calculate();
      expect(calc.appendNumber('9')).toBe('9');
    });
  });

  describe('appendDecimal', () => {
    it('добавляет точку к числу', () => {
      calc.appendNumber('5');
      expect(calc.appendDecimal()).toBe('5.');
    });

    it('не добавляет вторую точку', () => {
      calc.appendNumber('5');
      calc.appendDecimal();
      expect(calc.appendDecimal()).toBe('5.');
    });

    it('начинает с 0. после сброса', () => {
      calc.appendNumber('1');
      calc.appendOperator('+');
      calc.appendNumber('1');
      calc.calculate();
      expect(calc.appendDecimal()).toBe('0.');
    });
  });

  describe('appendOperator', () => {
    it('добавляет оператор к выражению', () => {
      calc.appendNumber('8');
      expect(calc.appendOperator('+')).toBe('8+');
    });

    it('заменяет предыдущий оператор', () => {
      calc.appendNumber('8');
      calc.appendOperator('+');
      expect(calc.appendOperator('-')).toBe('8-');
    });
  });

  describe('calculate — положительные сценарии', () => {
    it('складывает числа', () => {
      calc.appendNumber('2');
      calc.appendOperator('+');
      calc.appendNumber('3');
      expect(calc.calculate()).toBe('5');
    });

    it('вычитает числа', () => {
      calc.appendNumber('1');
      calc.appendNumber('0');
      calc.appendOperator('-');
      calc.appendNumber('4');
      expect(calc.calculate()).toBe('6');
    });

    it('умножает числа', () => {
      calc.appendNumber('6');
      calc.appendOperator('*');
      calc.appendNumber('7');
      expect(calc.calculate()).toBe('42');
    });

    it('делит числа', () => {
      calc.appendNumber('8');
      calc.appendOperator('/');
      calc.appendNumber('2');
      expect(calc.calculate()).toBe('4');
    });

    it('считает выражение с десятичными', () => {
      calc.appendNumber('1');
      calc.appendDecimal();
      calc.appendNumber('5');
      calc.appendOperator('+');
      calc.appendNumber('2');
      calc.appendDecimal();
      calc.appendNumber('5');
      expect(calc.calculate()).toBe('4');
    });
  });

  describe('calculate — отрицательные сценарии', () => {
    it('возвращает Ошибка при делении на ноль', () => {
      calc.appendNumber('5');
      calc.appendOperator('/');
      calc.appendNumber('0');
      expect(calc.calculate()).toBe('Ошибка');
    });

    it('возвращает Ошибка при некорректном выражении', () => {
      calc.appendOperator('+');
      calc.appendOperator('+');
      expect(calc.calculate()).toBe('Ошибка');
    });
  });

  describe('deleteLast', () => {
    it('удаляет последний символ', () => {
      calc.appendNumber('1');
      calc.appendNumber('2');
      calc.appendNumber('3');
      expect(calc.deleteLast()).toBe('12');
    });

    it('ставит 0, если удалили единственный символ', () => {
      calc.appendNumber('9');
      expect(calc.deleteLast()).toBe('0');
    });

    it('после вычисления сбрасывает дисплей', () => {
      calc.appendNumber('2');
      calc.appendOperator('+');
      calc.appendNumber('2');
      calc.calculate();
      expect(calc.deleteLast()).toBe('0');
    });
  });

  describe('add / subtract / multiply / divide', () => {
    it('add складывает положительные числа', () => {
      expect(calc.add(2, 3)).toBe(5);
    });

    it('add работает с отрицательными', () => {
      expect(calc.add(-2, 5)).toBe(3);
    });

    it('subtract вычитает числа', () => {
      expect(calc.subtract(10, 4)).toBe(6);
    });

    it('subtract даёт отрицательный результат', () => {
      expect(calc.subtract(3, 8)).toBe(-5);
    });

    it('multiply умножает числа', () => {
      expect(calc.multiply(6, 7)).toBe(42);
    });

    it('multiply на ноль даёт ноль', () => {
      expect(calc.multiply(5, 0)).toBe(0);
    });

    it('divide делит числа', () => {
      expect(calc.divide(8, 2)).toBe(4);
    });

    it('divide бросает ошибку при делении на ноль', () => {
      expect(() => calc.divide(5, 0)).toThrow('Деление на ноль невозможно');
    });
  });
});
