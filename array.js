let one=["one",2,"three",4,"five"]
console.log(one);
console.log(one[3]);
one[4]="six";
console.log(4);

let vegtables=["carrot","beans","potato","tomato","brinjal"]
vegtables.push("cabbage")
console.log(vegtables);
vegtables.pop()
console.log(vegtables);
vegtables.shift()
console.log(vegtables);
vegtables.unshift("bottleguard")
console.log(vegtables);

let fruit=["apple","orange","banana","papaya","kiwi"]
console.log(fruit);

console.log(fruit.slice(2,4));
console.log(fruit.slice(-3,-1));

fruit.splice(2,0,"cherry")
console.log(fruit);
fruit.splice(4,1)
console.log(fruit);
fruit.splice(1,1,"strawberry")
console.log(fruit);

console.log(fruit.includes("banana"));
console.log(fruit.reverse());
console.log(fruit.sort());
console.log(fruit.reverse());

let arr=[1,1,2,1,3,4,5,1,6]

console.log(arr.indexOf(1)); //0
console.log(arr.lastIndexOf(1));//7

console.log(fruit.concat(arr));

//task3
//"playwright" --> get last three character
let tool="playwright"
console.log(tool.slice(-3));

//task4
//"hi i am javascript" --> word count
let str="Hi i am javascript"
console.log(str.trim().split(" ").length);

//task5
//"chennai city center" -->change c to C
let city="chennai city center"
console.log(city.replaceAll("c","C"));

//task6
// Create an empty array
// push 10,20 and 30 into it
// use pop to remove theTlast element
// use unshift(5) to add 5 at the beginning
// use shift to remove the first element
// print the final array after each operation

let arr1=[];
arr1.push(10,20,30)
console.log(arr1);
arr1.pop(3)
console.log(arr1);
arr1.unshift(5)
console.log(arr1);
arr1.shift(1)
console.log(arr1);

//task7
//reverse a string using method let name="abirashmi" => "imhsaribA" => join
let Name="abirashmi"
Name=Name.split("").reverse().join("")
console.log(Name);

//task8
// palindrome
// "moon" === "noom"
let sky="moon"
let reversed=sky.split("").reverse().join("")
if(sky === reversed)
{
   console.log("palindrome");
}
else{
    console.log("not a palindrome")
}

//task9
//"apple" =>string starts as a vowel
let fruitt="apple"
let vowels=['a','e','i','o','u']

if(vowels.includes(fruitt[0].toLowerCase())){
    console.log("string starts with vowel");
}
else{
    console.log("not starts with vowel");
    
}
//task10
//take any 6 names in an array
//=>filter names with length>3
//map them to uppercase

let students = ["abi", "nish", "suha", "ram", "ma", "sam"];
let name=students.filter(name=>name.length>3).map(name=>name.toUpperCase());
console.log(name);












