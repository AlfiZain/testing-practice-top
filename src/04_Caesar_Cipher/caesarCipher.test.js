import { caesarCipher } from './caesarCipher';

describe('Caesar Cipher', () => {
  it('encodes words correctly', () => {
    expect(caesarCipher('abc', 3)).toBe('def');
  });

  it('wraps from z to a', () => {
    expect(caesarCipher('xyz', 3)).toBe('abc');
  });

  it('preserves lettercase', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
  });

  it('preserves punctuation', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
  });
});
