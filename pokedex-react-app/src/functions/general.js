// function to convert gen json keys into readable format
function genToFullName(genStr) {
  const match = genStr.match(/^gen(\d+)$/i);
  if (match) {
    return `Generation ${match[1]}`;
  }
  return genStr; // fallback if no match
}

export { genToFullName}