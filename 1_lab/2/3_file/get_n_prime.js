const prompt = require('prompt-sync')();

function is_prime(number){
    for(let j = 2; j < i; j++){
        if (i % j == 0) return false;
    }
    return true;
}

let prime_amount = parseInt(prompt("Enter amount of prime numbers you want to see: "));
let prime_arr = [];
let i = 1;
while(prime_arr.length < prime_amount){
    if (is_prime(i)){
        prime_arr.push(i);
    }
    i++;
}

let str = prime_arr.join(' ');
console.log(str);