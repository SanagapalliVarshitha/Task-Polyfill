// throttling handling both
//leading:start
//trailing:last
function throttle(fn,wait,options={leading:true,trailing:true})
{
    let timeout=null;
    let lastArgs=null;
    let lastThis=null;
    let lastCallTime=0;
    const invoke=(time)=>{
        lastCallTime = time;
        fn.apply(lastThis, lastArgs);
        lastArgs = null;
        lastThis = null;
    }
    const trailingCall = () => {
        if (options.trailing && lastArgs) {
            invoke(Date.now());
        }
        timeout = null;
    };
    return function(...args)
    {
        const now=Date.now()
        lastArgs=args;
        lastThis=this;
        if(!lastCallTime && options.leading === false)
        {
              lastCallTime=now;
        }
        const remaining=wait-(now-lastCallTime)
        if(remaining<=0 || remaining>wait)
        {
            if(timeout)
            {
                clearTimeout(timeout);
                timeout=null;
            }
            invoke(now);
        }
        else if(!timeout && options.trailing!==false)
        {
            timeout=setTimeout(trailingCall,remaining)
        }
    }
}
const log = (msg) => console.log(Date.now(), msg);

const throttled = throttle(log, 1000);
throttled("A");
setTimeout(() => throttled("B"), 300);
setTimeout(() => throttled("C"), 600);
setTimeout(() => throttled("D"), 1100);




//throttling handling leading
function throttleleading(fn,delay)
{
    let flag=true;
    return function()
    {
        if(flag)
        {
            fn();
            flag=false;
            setTimeout(()=>flag=true,delay)
        }
    }
}



//throttling trailing
function throttleTrailing(fn, delay) {
    let timer;
    return function (...args) {
        if (!timer) {
            timer = setTimeout(() => {
                fn.apply(this, args);
                timer = null;
            }, delay);
        }
    };
}
