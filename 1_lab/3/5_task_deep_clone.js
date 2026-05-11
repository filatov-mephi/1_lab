const prompt = require('prompt-sync')();

function deepClone(obj) {
    if (obj === null || typeof obj !== 'object') {
        return obj; 
    }
    if(Array.isArray(obj)){
        let arr_copy = [];
        for(let i = 0; i < obj.length; i++){
            arr_copy[i] = deepClone(obj[i]);
        }
        return arr_copy;
    }
    let cloned_obj = {};
    for(let key in obj){
        cloned_obj[key] = deepClone(obj[key]);
    }
    return cloned_obj;
}

myObj = {1: "one", 2: "two", 3: "three", 444: "ldldld", "lorem":
    {1: "ipsum", 2: "dolor", 3: "sit", 4: "amet"}, 
    "arr": [1, 2, 3, 4, 5]
};
console.log(deepClone(myObj));