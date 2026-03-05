import { analyzeArray } from './analyzeArray';

describe('Analyze Array', () => {
  const array = [1, 8, 3, 4, 2, 6];

  it('returns average value', () => {
    expect(analyzeArray(array)).toMatchObject({
      average: 4,
    });
  });

  it('returns minimum value', () => {
    expect(analyzeArray(array)).toMatchObject({
      min: 1,
    });
  });

  it('returns maximum value', () => {
    expect(analyzeArray(array)).toMatchObject({
      max: 8,
    });
  });

  it('returns array length', () => {
    expect(analyzeArray(array)).toMatchObject({
      length: 6,
    });
  });

  it('returns object with correct values', () => {
    expect(analyzeArray(array)).toStrictEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6,
    });
  });
});
