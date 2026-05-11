const prompt = require('prompt-sync')();

let str = prompt("Enter brackets line: ");
let stack = [];
let flag = true;
for(let i = 0; i < str.length; i++) {
    if(str[i] == '(') {
        stack.push(str[i]);
    } else if (str[i] === ')') {
        if (stack.length === 0) {
            flag = false;
            break;
        } else stack.pop();
    } 
}
if (stack.length == 0 && flag) {
    console.log("Правильная");
} else {
    console.log("Неправильная");
}