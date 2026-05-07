let str="javascript"
console.log(str,typeof(str));

let num=25
console.log(num,typeof(num));

let numnum=28.75
console.log(numnum,typeof(num));

let bool=true
console.log(bool,typeof(bool));

let bint=327572355n
console.log(bint,typeof(bint));

let one=null
console.log(one,typeof(one));

let two
console.log(two,typeof(two));

//non-primitive

let arr=[1,"two",3,"four",5]
console.log(arr,typeof(arr));
console.log(arr[2]);
arr[2]=3
console.log(arr);

//object  //key & values //json

let obj={
    name:"abi",
    role: "QA"
}
console.log(obj,typeof(obj));
console.log(obj.name);
obj.name="rashmi"
console.log(obj);

//function 

function demo()
{
    console.log("Hello JavaScript");
    
}
demo()

