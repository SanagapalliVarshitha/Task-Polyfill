function deepclone(obj)
{
    if(typeof obj!== "object" || obj===null)
    {
        return obj;
    }
    if(Array.isArray(obj))
    {
        let arr=[];
        for(let i=0;i<obj.length;i++)
        {
            arr.push(deepclone(obj[i]))
        }
        return arr;
    }
    else{
        let ans={};
        for(let k in obj)
        {
            ans[k]=deepclone(obj[k])
        }
        return ans;
    }
}
let t={
    a:1,
    b:2,
    c:{
        d:3
    }
}
console.log(deepclone(t))