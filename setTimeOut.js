setTimeout(()=>{
    console.log("Stay Tuned");
    
}, 3000); //millisecond

function set(){
    console.log("hello");
}
set()

function Brush(){
    setTimeout(()=>{
    console.log("Time taken for brush 1000");

    },1000);
}
                                      //asynchronous
function bath(){
setTimeout(() => {
console.log("time taken for bath 3500");
}, 3500);

}

function eat(){
setTimeout(() => {
console.log("time taken to eat 5000");
}, 5000);
}

function relax (){
setTimeout (() => {
console.log("time taken for relax 500")
}, 500);
}

function ready(){
setTimeout (() => {
console.log("time taken for ready 2500");
}, 2500);
}

brush()
bath()
eat ()
relax()
ready()