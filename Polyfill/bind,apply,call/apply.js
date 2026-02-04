//polyfill for apply
Function.prototype.myapply=function(context,...argsArray)
{
    context=context||globalThis
    let fn=Symbol() //symbol is used for unique
    context[fn]=this
    let res=context[fn](...argsArray)
    delete context.fn
    return res
}

let user1={
    name:"varshitha",
    company:"epam"
}
function print1([city,day])
{
    console.log("my name is "+this.name  +" working in "+this.company  +" in "+city + " at "+day )
}
let res1=print1.myapply(user1,["Vizag","Tuesday"])
