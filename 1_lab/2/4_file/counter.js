counter = {
    count: 0,
    add: function(value) {
        this.count += value;
    },
    sub: function(value) {
        this.count -= value;
    }
}

let Counter = Object.create(counter);
console.log(Counter.count);
Counter.add(3);
console.log(Counter.count);
Counter.sub(4);
console.log(Counter.count);