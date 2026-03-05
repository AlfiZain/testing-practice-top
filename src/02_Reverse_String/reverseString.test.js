import { reverseString } from './reverseString';

describe('Reverse String', () => {
  it('reverses string', () => {
    expect(reverseString('Words')).toMatch('sdroW');
  });
});
