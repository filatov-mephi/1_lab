const prompt = require('prompt-sync')();
let arr = [];
arr = prompt("Enter numbers separated by space: ");
let str_arr = arr.split(' ');
let num = [];
for (let i = 0; i < str_arr.length; i++) {
    if (str_arr[i] != '')
        num.push(Number(str_arr[i]));
}

function compare(a, b) {
    if (a > b) return 1;
    if (a == b ) return 0;
    else return -1;
}
num.sort(compare);
let str = '';
for (let i = 0; i < num.length; i++) {
    str += num[i] + ' ';
}
console.log(str);