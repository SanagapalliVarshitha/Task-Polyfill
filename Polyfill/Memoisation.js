function memoise(fn) {
    const cache = new Map();

    return function (...args) {
        const key = JSON.stringify(args);

        if (cache.has(key)) {
            console.log("cached:", args);
            return cache.get(key);
        }

        console.log("computed:", args);
        const result = fn.apply(this, args);
        cache.set(key, result);
        return result;
    };
}
function add(a, b) {
    return a + b;
}

const memoAdd = memoise(add);

console.log(memoAdd(2, 3));
console.log(memoAdd(2, 3)); 
console.log(memoAdd(4, 5)); 
console.log(memoAdd(4, 5)); 

function subtract(a,b)
{
    return a-b;
}
console.log(memoise(subtract)(5,3))
console.log(memoise(subtract)(5,3))
console.log(memoise(subtract)(4,2))