//if 

let age=52;

if(age>=18)
{
    console.log("Eligible for vote");
    
}

//else

else
{
    console.log("Not eligible for vote");
}

//tasks
//marks 35 pass or fail 
//odd or even
//task1
let checkMarks= function(subject,marks)
{
    if(marks>35)
    {
        console.log(subject,"marks obtained",marks,"pass");
        
    }
    else
    {
        console.log(subject,"marks obtained",marks,"fail");

    }
}

checkMarks("maths",30)
checkMarks("science",89)
checkMarks("english",33)
checkMarks("tamil",98)
checkMarks("social",76)


//task2
let num=32;

if(num %2==0)
{
    console.log("even")
}
else{
    console.log("odd");
    
}


//else if(condition)

let a =-1

if(a>0 && a <= 5){
    console.log("Rhymes");
}
else if(a>5 && a <= 15){
    console.log("Stories");
}
else if(a>15 && a <= 40){
    console.log("Songs");
}
else if(a>40 && a <= 80){
    console.log("news");
}
else if(a>80 && a <= 110){
    console.log("old movies");
}
else{
   console.log("check the input");
}

//switch statement
let pet="parrot"

switch(pet){
  case "cat":
    console.log("my pet is cat");
    break;
  case "fish":
    console.log("my pet is fish");
    break;
  case "parrot":
    console.log("my pet is parrot");
    break;
  case "dog":
    console.log("my pet is dog");
    break;
  default:
    console.log("i dont have any pets");

}
//task: 
//students(name, age,t,e,m,s,ss)
//Name: SHALINI
//Age: 15
//Total mark:480
//Percentage:92%
//Remark: Excellent

//91-100 == >excellent
//71-90 === >very good
//51-70 === >good
//35-50 === >average
//35 below == >fail

function Students(name,age,tam,eng,math,sci,soc){
    let uname=name.toUpperCase();
    console.log("Name: ",uname);
    console.log("Age: ",age);
    let total=tam+eng+math+sci+soc;
    console.log("total: ",total);
    let percentage=total/5;
    console.log("Percentage: ",percentage, "%");
    if(percentage>91 && percentage<=100) {
    console.log("remarks:excellent");
}
else if(percentage>71 && percentage<=90){
   console.log("remarks:Very Good");}
else if(percentage>51 && percentage<=70){
   console.log("remarks:Good");}
else if(percentage>35 && percentage<=50){
   console.log("remarks:Average");}
else if(percentage<35){
   console.log("remarks:Fail");   
}
else
{
   console.log("Invalid Details");
}

}
Students("abi",16,90,80,30,50,60)

//Task 1: Employee Salary System
// Create a function employeeDetails with parameters:
// name
// basicSalary
// bonus
// deduction
// 👉 Calculate:
// totalSalary = basic + bonus - deduction
// 👉 Print:
// name
// total salary
// remarks:
// salary > 50000 → "High Salary"
// 30000–50000 → "Medium Salary"
// below 30000 → "Low Salary"


function employeeDetails(name,basicSalary,bonus,deduction){
    let totalSalary=(basicSalary+bonus)-deduction;
    console.log("Name:",name);
    console.log("TotalSalary:",totalSalary);
    if(totalSalary>50000){
        console.log("remarks: High salary");
    }
    else if(totalSalary>30000 && totalSalary<=49999){
        console.log("remarks: Medium salary");
    }
    else if(totalSalary<30000)  {
        console.log("remarks: low salary");    
    }
    else{
        console.log("Check Employee Details");
        
    }
}
employeeDetails("Nishanth",25000,2000,1000)
employeeDetails("Abirashmi",38000,4000,2000)
employeeDetails("suhaprana",55000,5000,4000)

// Task 2: Pizza Order System
// Create a function pizzaOrder with parameters:
// name
// size
// quantity
// 👉 Price per pizza:
// small → 100
// medium → 200
// large → 300
// 👉 Calculate:
// totalAmount = price × quantity
// 👉 Print:
// name
// size
// quantity
// total amount

function pizzaOrder(name,size,quantity){
    let price
    console.log("Name:",name);
    if (size==="small") {
        price = 100;
        console.log("Size:",size);
    }
    else if (size==="medium") {
        price = 200;
        console.log("Size:",size);
    }
    else if (size === "large") {
        price = 300;
        console.log("Size:", size);
    }
    else {
        console.log("Check PizzaOrder");
    }
    console.log("Quantity:",quantity);
    let totalAmount = price*quantity;
    console.log("Total Amount:",totalAmount);
}
pizzaOrder("Farm house Pizza","medium",1);