//Promise.any polyfill with Aggregate Error support
function promiseany(promises)
{
    return new Promise((resolve,reject)=>{
        let res=new Array(promises.length)
        let c=0;
        for(let i=0;i<promises.length;i++)
        {
            Promise.resolve(promises[i])
            .then((val)=>{
                resolve(val)
            })
            .catch((err)=>{
                c++
                res[i]=err
                if(c===promises.length)
                {
                    reject(new AggregateError(res,"All promises were rejected"));
                }
            })
        }
    })
}
promiseany([Promise.reject("Error"),Promise.reject("Error")]).then(console.log).catch(console.log)
//output:
/*ERROR!
AggregateError: All promises were rejected
    at /tmp/KM8hgWaL5A/main.js:121:28 {
  [errors]: [ 'Error', 'Error' ]
}*/
promiseany([Promise.reject("Error"),Promise.resolve(2)]).then(console.log).catch(console.log)
//output:2