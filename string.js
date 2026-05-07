let one="Abirashmi"
let two='hii'
let three=`learning"javascript" programming language'\n& also going to learn\t'playwright'`
let four=`hii hello' ${one}`;
console.log(four);

let str=`consistency is a key`

console.log(str.length); //length starts with 1
console.log(str.toUpperCase());
console.log(str.toLowerCase());
console.log(str.charAt(8));
console.log(str.indexOf("s")); //index starts from 0
console.log(str.lastIndexOf("s"));
console.log(str.includes("is"));
console.log(str.startsWith("con"));
console.log(str.endsWith("y"));
console.log(str.slice(12,14));
console.log(str.slice(-3));
console.log(str.slice(-8,-6));

console.log(str.replace("key","power"));
console.log(str.split(" "));

let newstr="    hope  the   best   "
console.log(newstr);
console.log(newstr.trim());

console.log(newstr.concat(newstr));


//task1&2
//banana => a=@ =>b@n@n@
//each char split

let fruit="banana"
console.log(fruit.replaceAll("a","@"));
console.log(fruit.split(""));













