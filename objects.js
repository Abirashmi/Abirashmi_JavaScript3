let demo={
    name:'Nishanth',
    age:40
}
console.log(demo);
console.log(demo.name);
demo.age=29
console.log(demo);

let electronic=[
    {product:"fridge",
     price:25000
    },
    {
      product:"AC",
      price:50000
    }
]
console.log(electronic[1].price);


let company=[

    "zen institute", //0
    2026,  //1
    ["chennai","coimbatore","bangalore"],  //2
    {
        department:"QA",
        employees:[
            {name:"abirashmi",role:"senior test engineer",skills:["playwright","javascript","API testing"]},
            {name:"avinesh",role:"test engineer",skills:["selenium","C#","UI testing"]}
        ]
    },  //3
    [
        {project:"Autoshop360",status:"ongoing"},
        {project:"Pharmacy",status:"completed"}
    ]  //4
];
console.log(company[3].employees[1].skills[2]);
console.log(company[4][1].project);



