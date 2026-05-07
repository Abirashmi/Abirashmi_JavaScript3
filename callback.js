//callback
function orderfood(input){
    setTimeout(()=>{
        console.log("ordering the food");
        input()
    },5000)
}
                                          //synchronous
function readytoeat(){
    setTimeout(()=>{
        console.log("ready to eat");
        
    },3000)
}

orderfood(readytoeat)

//callbackhell
function Brush(a){
    setTimeout(()=>{
    console.log("Time taken for brush 1000");
    a()
    },1000);
}
                                      //synchronous in callbackhell method
function bath(b){
setTimeout(() => {
console.log("time taken for bath 3500");
b()
}, 3500);

}

function eat(c){
setTimeout(() => {
console.log("time taken to eat 5000");
c()
}, 5000);
}

function relax (d){
setTimeout (() => {
console.log("time taken for relax 500");
d()
}, 500);
}

function ready(){
setTimeout (() => {
console.log("time taken for ready 2500");
}, 2500);
}

Brush(()=>{
    bath(()=>{
        eat(()=>{
            relax(ready);
        })
    })
})

//task
