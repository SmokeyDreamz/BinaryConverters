/* function binaryToDec(binary) {
  let decimal = 0;
  for (let i = 0; i < binary.length; i++) {
    if (binary[binary.length - i - 1] === "1") {
      decimal = decimal + Math.pow(2, i);
    }
  }
  console.log(decimal);
}
binaryToDec("1010"); */

/* function decToBinary(integer) {
  let binary = "";
  while (integer > 0) {
    binary += integer % 2;
    integer = Math.floor(integer / 2);
  }
  console.log(binary);
}
decToBinary(99); */

//Algorithm
//sequencing
//selection if statement
//iteration

let x = [1, 2, 6, 9, 5];
let y = [1, 6, 3, 8];
let z = [];

z = [...x];
y.forEach((el) => {
  if (!z.includes(el)) {
    z.push(el);
  }
});

console.log(z);
