export function capitalize(word) {
  const firstCharacter = word.slice(0, 1);
  return firstCharacter.toUpperCase() + word.slice(1);
}
