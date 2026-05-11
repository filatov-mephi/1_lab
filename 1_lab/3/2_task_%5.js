const prompt = require('prompt-sync')();
let arr = [];
arr = prompt("Enter numbers separated by space: ");
let str_arr = arr.split(' ');
let num = [];
for (let i = 0; i < str_arr.length; i++) {
    if (str_arr[i] != '')
        num.push(Number(str_arr[i]));
}

let res = num.map(function(item, index, array){
    return item % 5;
    
})     
console.log(res);