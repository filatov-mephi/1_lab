const prompt = require('prompt-sync')();

function get_values_from_input(){
    let arr = [];
    arr = prompt("Enter numbers separated by space: ");
    let str_arr = arr.split(' ');
    let num = [];
    for (let i = 0; i < str_arr.length; i++) {
        if (str_arr[i] != '')
            num.push(Number(str_arr[i]));
    }
    return num;
}

function compare(a, b) {
    if (a > b) return 1;
    if (a == b ) return 0;
    else return -1;
}
function get_median(num){
    if (num.length == 0) {
        return null;
    }
    num.sort(compare);

    let median = 0.0;
    if (num.length % 2 == 0) {
        median = (num[num.length / 2 - 1] + num[num.length / 2]) / 2;
    } else {
        median = num[Math.floor(num.length / 2)];
    }
    return median;
}

let med = get_values_from_input();
console.log(get_median(med));
console.log(get_median([1, 3, 5, 7, 9, 11, 11, 11, 11]));