import { calculator } from './calculator';

describe('calculator', () => {
  it('add two number correctly', () => {
    expect(calculator.add(3, 7)).toBe(10);
  });

  it('subtract two number correctly', () => {
    expect(calculator.subtract(7, 3)).toBe(4);
  });

  it('divide two number correctly', () => {
    expect(calculator.divide(8, 2)).toBe(4);
  });

  it('multiply two number correctly', () => {
    expect(calculator.multiply(8, 2)).toBe(16);
  });
});
