//polyfill for call
Function.prototype.mycall=function(context,...args)
{
     context=context||globalThis
     let fn=Symbol()
     context[fn]=this
     let res=context[fn](...args)
     delete context.fn
     return res
}
let user={
    name:"varshitha",
    company:"epam"
}
function print(city)
{
    console.log("my name is "+this.name  +" working in "+this.company  +" in "+city )
}
let res=print.mycall(user,"Hyderabad")