//promise.race polyfill resolving or rejecting first settled
function promiserace(promises)
{
    return new Promise((resolve,reject)=>{
        for(let i of promises)
        {
            Promise.resolve(i).
            then(resolve,reject) // we gave both at a time
        }
    })
}
promiserace([Promise.resolve(1),Promise.reject("Error"),Promise.resolve(3)]).then(console.log).catch(console.log)
//output: 1
promiserace([Promise.reject("Error"),Promise.resolve(3)]).then(console.log).catch(console.log)
//output: Error

// normally success handlers are attached first and the rejected handlers 
// as in race we want the first one either it is rejected or resolved do here 
// we kept both resolve,reject in the then