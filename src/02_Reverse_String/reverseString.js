export function reverseString(word) {
  const wordArr = word.split('');
  const reverseWordArr = wordArr.reverse();
  return reverseWordArr.join('');
}
