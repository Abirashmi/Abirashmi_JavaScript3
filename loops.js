
for(let i=0;i<=10;i++) //initialization;condition;increment
{
    console.log(i);//0-1-2-3..10
    
}

let x=0;
for(let i=1;i<=10;i++){
    x+=i//x=x+i => 0+1=1  =>1+2=3 =>3+3=6 =>6+4=10 
    //console.log(x);
}
console.log(x);

let arr=["one","two","three","four","five"]
for(let i=0;i<arr.length;i++){  
    console.log(arr[i]);   
}

// let str="javascript"
// for(let i=0;i<str.length;i++){
//     console.log(str[i]);
    
// }

let str="javascript"
let rev=""
for(let i=0;i<str.length;i++){
    rev+=str[i] //rev=rev+str[i] => +j=j =>j+a=ja =>ja+v=jav
    console.log(rev); 
}
//console.log(rev);


//while loop
let i=1
while(i<=10){
    console.log(i);
    i++
}

let num=[25,46,78,91,35,29,1999,]
let y=0
while(num[y]!=35){
    console.log(num[y]);
    y++
}

//do while loop

let z=1;
do{
    console.log(z);
    z++
}
while(z<=10)


//for in loop
let obj={
    name:"Susi",
    age: 15,
    percentage:"97%"
}
for(let i in obj){   //keys
   console.log(i,"-",obj[i]);
   
}

//for of loop     //value
let pet=["cat","dog","fish","parrot","rabbit"]
for(let i of pet){
    console.log(i);
}

//foreach loop //arrays only //value|index|array
let day=["monday","tuesday","wednesday","thursday","friday"]
day.forEach((a,b,c)=>{   //value|index|array
    console.log(a,b);      //value|index|array
})


//task1
//reverse a string input="shalu" output="ulahs"
let student="suhaprana"
let reverse=""
for(let i=student.length-1;i>=0;i--){  //Start from last char, run until first char and decrese index value
    reverse+=student[i];
    //console.log(reverse); 
}
console.log(reverse);

//task2 
//multiplication table 
let number=5;
for(let i=1;i<=10;i++){
    console.log(i+"*"+number+"="+(i*number));
}

//task3
//reverse a string without changing its position
//input="my name is abirashmi" output="ym eman si imhsariba" 
let sentence="my name is abirashmi";
let words=sentence.split(" ");
let finalReverse="";

for (let i=0;i<words.length;i++){
    let word=words[i];
    let reverse="";

    for (let j=word.length-1;j>=0;j--){
        reverse+=word[j];
    }

    finalReverse+=reverse+" ";
}
console.log(finalReverse.trim());


//task4
//pattern program
for(let i=1;i<=5;i++)
{
    console.log("*".repeat(i));
    
}

//task5
//create a while loop and fail the condition if the mark is lesser than 35
let mark=30;

while(mark<=35){
    console.log("fail");
    break;
}
if(mark>35){
    console.log("pass");
}