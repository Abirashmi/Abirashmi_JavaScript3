
//arthmetic operators

function arthmetic(){
    let a=10;
    let b=5;

    console.log(a+b); //15
    console.log(a-b); //5
    console.log(a*b); //50
    console.log(a/b); //2
    console.log(a%b); //0
    console.log(a**b); 
    
    //a++ //add one value //post increment 
    //a-- //subract one value //post decrement

    //++a //pre increment
    //--a //pre decrement

    console.log(a++);
    console.log(a);
    
    console.log(++a);
    
}
arthmetic()

function assignment(){
    let a=10;
    let b=5;

    console.log(a+=b); 
    console.log(a-=b); 
    console.log(a*=b); 
    console.log(a/=b); 
    console.log(a%=b); 
    console.log(a**=b); 
    
}
assignment()

//Equality
function equality(){
    let a=10;
    let b=5;
    let c=10;
    let d="20"

    console.log(a==b); 
    console.log(a==c);  //checks values
    console.log(b==d); 

    console.log(a===b); 
    console.log(a===c);  //it also checks datatype
    console.log(b===d); 
    
    console.log(a!=b); 
    console.log(a!=c);  //checks values
    console.log(b!=d); 

    console.log(a!==b); 
    console.log(a!==c);  //it also checks datatype
    console.log(b!==d); 
}
equality()

//comparison values //task

function comparison(){
    let a=30
    let b=70

    console.log(a>b);
    console.log(a<b);
    console.log(a>=b);
    console.log(a<=b);
   
}
comparison()


//logical

function logical(){
    let a =10
    let b=20
    let c=10

    console.log(a>b && a===c);
    console.log(a<b && a===c);
    console.log(a<b && a!=c);

    console.log(a>b || a==c);
    console.log(a>b || a!=c);
    console.log(a<b || a!=c);
}
logical()

//ternary

let marks=33;

let result=(marks>=35) ? "pass" : "fail";

console.log(result);

