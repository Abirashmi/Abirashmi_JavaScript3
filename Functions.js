//function Declaration

function demo(){
    console.log("Hello JavaScript");
    
}
demo()

details("suha",3,"Coimbatore") //hoisting 
function details(name,age,district) //parameter
{
    console.log("My name is",name);
    console.log("My age is",age);
    console.log("I live in",district);
}
details("Abirashmi",27,"Coimbatore")  //arguments
details("Avinesh",29,"coimbatore")

//function expression

let material= function(cloth,price)
{
    console.log("The fabric is",cloth,"and the cost is",price);
}

material("silk Cotton",5000)
material("pure cotton",2000)

//arrow function

let movie=(name,ticket,snacks,petrol,parking)=>{
   console.log("movie name is",name,"the total expenses is",(ticket+snacks+petrol+parking));
   
}
movie("thaai kelavi",400,200,100,20)

//IIFE

(function(){
    console.log("hello hii");
    
})()

//area | length,width  |  length*width  |  Area:200
//percentage | t+e+m+s+ss |  (t+e+m+s+ss)/500*100     | percentage:92%
//bodmas

//task1
function area(length,width){
     console.log("The total Area",(length*width));
}
area(10,6)

//task2
function subjects(tamil, english, maths, science, social) {

    let total = tamil + english + maths + science + social;
    let percentage = (total / 500) * 100;

    console.log("Percentage:", percentage + "%");
}

subjects(98, 99, 80, 99, 99); 