const ALPHABET_LENGTH = 26;

function isUpperCase(char) {
  return char >= 'A' && char <= 'Z';
}

function isLowerCase(char) {
  return char >= 'a' && char <= 'z';
}

function shiftChar(char, key) {
  let baseCode;

  if (isUpperCase(char)) {
    baseCode = 'A'.charCodeAt(0);
  } else if (isLowerCase(char)) {
    baseCode = 'a'.charCodeAt(0);
  } else {
    return char;
  }

  const currentCode = char.charCodeAt(0);

  const newCode = ((currentCode - baseCode + key) % ALPHABET_LENGTH) + baseCode;

  return String.fromCharCode(newCode);
}

export function caesarCipher(words, key) {
  return words
    .split('')
    .map((char) => shiftChar(char, key))
    .join('');
}
