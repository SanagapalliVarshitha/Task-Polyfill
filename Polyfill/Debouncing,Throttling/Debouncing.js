//debouncing handling both
//immediate:whether to implement the start of debounce period
//trailing:whether to implement the end of debounce period
function debounce(func,wait,options={ immediate: false,trailing: true})
{
    let timeout=null;
    let lastArgs=null;
    let lastThis=null;
    const later=()=>{
        if(options.trailing && lastArgs)
        {
            func.apply(lastThis,lastArgs);
        }
        timeout=null;
        lastArgs=null;
        lastThis=null;
    }
    return function(...args)
    {
        lastArgs=args;
        lastThis=this;
        const callNow=options.immediate && !timeout; // immediate true and immediate should be null
        clearTimeout(timeout);
        timeout=setTimeout(later,wait);
        if(callNow)
        {
            func.apply(lastThis,lastArgs);
            lastArgs=null;
            lastThis=null;
        }
    }
}
const log = (msg) => console.log(Date.now(), msg);
const debounced = debounce(log, 500);

debounced("A");
debounced("B");
debounced("C");
debounced("D")
debounced("E")
debounced("F")
debounced("G")



//debouncing handling trailing mode
function debouncestrailing(fn,delay)
{
    let timer;
    return function()
    {
        clearTimeout(timer);
        timer=setTimeout(fn,delay)
    }
}

//debouncing handling immediate mode
function debouncesimmediate(fn,delay)
{
    let timer;
    return function(...args)
    {
        if(!timer)
        {
            fn.apply(this,args)
        }
        clearTimeout(timer);
        timer=setTimeout(()=>{
           timer=null;
        },delay);
    }
}
