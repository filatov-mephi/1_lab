const prompt = require('prompt-sync')();

let input_text = prompt("Enter word list with ',' delimeter: ");
let devided_text = input_text.split(',');
let output_text = devided_text.join(".");

console.log(output_text);
