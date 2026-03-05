import { capitalize } from './capitalize';

describe('capitalize', () => {
  it('capitalizes first character', () => {
    expect(capitalize('words')).toMatch('Words');
  });
});
