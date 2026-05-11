const prompt = require('prompt-sync')();

function is_palindrome(str){
    let input_arr = input_text.split('');
    for(let i = 0; i < (input_arr.length / 2); i++)
        if (input_arr[i] != input_arr[input_arr.length - 1 - i ]) return false;
    return true;
}

let input_text = prompt("Enter your string: ");
if(is_palindrome(input_text) == false) 
    console.log("Нет");
else console.log("Да");