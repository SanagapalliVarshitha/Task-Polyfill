//promise.allSettled polyfill returning status objects
function promiseallsettled(promises)
{
    return new Promise((resolve,reject)=>{
        const res=new Array(promises.length)
        let c=0;
        for(let i=0;i<promises.length;i++)
        {
            Promise.resolve(promises[i]).then((val)=>{
                 res[i]={
                     status:"fulfilled",
                     value:val,
                 }
            })
            .catch((err)=>{
                res[i]={
                    status:"rejected",
                    value:err,
                }
            })
            .finally(()=>
            {
                c++;
                if(c===promises.length)
                {
                    resolve(res)
                }
            })
        }
    })
}
promiseallsettled([Promise.resolve(1),Promise.reject("Error"),Promise.resolve(3)])
.then(console.log)
/*
output:
[
  { status: 'fulfilled', value: 1 },
  { status: 'rejected', value: 'Error' },
  { status: 'fulfilled', value: 3 }
]*/
