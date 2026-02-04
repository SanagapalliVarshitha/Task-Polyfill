//promise.all polyfill with rejection handling
function promiseAll(promises) {
    return new Promise((resolve, reject) => {
        const results = new Array(promises.length);
        let completed = 0;
        if (promises.length === 0) {
            resolve([]);
            return;
        }

        promises.forEach((promise, index) => {
            Promise.resolve(promise) 
                .then(value => {
                    results[index] = value;  
                    completed++;

                    if (completed === promises.length) {
                        resolve(results);
                    }
                })
                .catch(error => {
                    reject(error); 

                });
        });
    });
}
promiseAll([
  Promise.resolve(1),
  Promise.resolve(2),
  Promise.resolve(3)
])
.then(console.log)
.catch(console.log);
// //Output: [1,2,3]
// promiseAll([
//   Promise.resolve(1),
//   Promise.reject("Error"),
//   Promise.resolve(3)
// ])
// .then(console.log)
// .catch(console.log);
// //Output: Error