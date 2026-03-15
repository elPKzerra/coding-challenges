// https://www.codewars.com/kata/59da47fa27ee00a8b90000b4/train/javascript

function solve(s) {
  let cont = 0;
  for (let i = 0; i < s.length; i++) {
    if (Number(s[i]) % 2 !== 0) cont += i + 1;
  }
  return cont;
}

console.log(solve("1341")); //ex output: 7
