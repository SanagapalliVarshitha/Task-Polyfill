//polyfill fopr bind
Function.prototype.mybind=function(...args)
{
    let obj=this;
    let params=args.slice(1)
     return function(...args2)
     {
         obj.apply(args[0],[...params,...args2])
     }
}
let user2={
    name:"varshitha",
    company:"epam"
}
function print2(city,day,greeting,greetings)
{
    console.log("my name is "+this.name  +" working in "+this.company  +" in "+city + " in "+day + greeting + greetings )
}
let res2=print2.mybind(user2,"Bangalore","Wednesday")
res2("hello","bye")
// In this code hello bye represents args2
//Bangalore,Wednesday will represent params