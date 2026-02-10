// Ciklas For per visus masyvo narius
const masyvas = [
  "Vilnius",
  "Kaunas",
  "Klaipeda",
  "Siauliai",
  "Alytus",
  "Panevezys",
  "Jurbarkas",
  "Mariampole",
];
for (let i = 0; i < masyvas.length; i++) {
  console.log(`Lietuvos didziausi miestai yra: ${masyvas[i]}`);
}
// Ciklas for of
for (miestai of masyvas) {
  console.log(`Lietuvos didziausi miestai yra; ${miestai}`);
}
// Ciklas for in parodo masyvuose rinkiniu indeksus
for (index in masyvas) {
  console.log(typeof miestai);
  console.log(`Lietuvos didziausi miestai yra: ${index}. ${masyvas[index]} `);
}

// foreach ciklas
let sum = [];
masyvas.forEach(myFunction1);
function myFunction1(item) {
  sum += item + " ";
}
console.log(`Masyvo duomenys: ${sum}`);

// foreach ciklas – teisingas pavyzdys
let result = [];
const numbers = [65, 44, 12, 4];

numbers.forEach(myFunction);

function myFunction(item) {
  result.push(item);
}

console.log(`Masyvo duomenys: ${result}`);

// Kitas paprastesnis budas
const numbers1 = [78, 49, 52, 94];
const result1 = [];
numbers1.forEach((tema) => result1.push(tema));
console.log(`Masyvo1 duomenys: ${result1}`);

// paprastesnis budas
const numbers2 = [120, 250, 452, 594];
const result2 = numbers2.map((item) => item);
console.log(`Masyvo2 duomenys: ${result2}`);

// Taisykles:
// array.forEach(function(currentValue, index, arr), thisValue)
// Parameters
// function()	Required.
// A function to run for each array element.
// currentValue	Required.
// The value of the current element.
// index	Optional.
// The index of the current element.
// arr	Optional.
// The array of the current element.
// thisValue	Optional. Default undefined.
// A value passed to the function as its this value.
// Return Value
// undefined

// Dar vienas pavizdys
let text = "";
const fruits = ["apple", "orange", "cherry"];
fruits.forEach(myFunction3);

function myFunction3(item, index) {
  text += index + ": " + item + "<br>";
}
console.log(text);

// Pavizdys
let masyvasNaujas = [];
const numbers3 = [65, 44, 12, 4];
numbers3.forEach(myFunction4);

function myFunction4(item, index, arr) {
  arr[index] = item * 10;
  masyvasNaujas.push(arr[index]);
  console.log(arr[index]);
}
console.log(masyvasNaujas);
// function myFunction5(item, index, arr) {
//   arr[index] = item * 10;
//   console.log(arr[index]);
//   masyvasNaujas.push(arr[index]);
// }
// console.log(masyvasNaujas);
