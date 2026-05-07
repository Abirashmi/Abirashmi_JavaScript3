//pascal notation = HiHelloJava
//camel notation = hiiHelloJava

class Details{
    name="Abi"  //properties
    role="QA analyst"
    exp=5
    
    demo(){    //method
        console.log("My Name Is",this.name,"i Have",this.exp,"in",this.role);
    }
}
let one=new Details
one.demo()

let two=new Details
console.log(two.name);

class Movie{
    constructor(name,actorname,actressname){   //parameter
        this.name=name;
        this.actorname=actorname;
        this.actressname=actressname;
    }

    one(){   //method
        console.log("movie name is:",this.name);
        
    }

    two(){
        console.log("The actor and actress name:",this.actorname,this.actressname);
    }
}

let movie1=new Movie("leo","vijay","thirsha")
movie1.one()
movie1.two()

//task 
//1.Create a class (Students) and pass the name,section in the constructor
//inside the class create a function to calculate the percentage of the student
//after creating the class and constructor.create 5 object by the name of student1,student2,...student5

//output
//name:Siva
//section:B
//percentage:88%

class Students{
    constructor(name,section){
        this.name=name;
        this.section=section;
    }
   percentage(eng,tam,sci,soc,math){
    let total= eng+tam+sci+soc+math;
    let percent=total/5
    console.log("name: "+this.name);
    console.log("section: "+this.section);
    console.log("percentage: "+percent+"%","\n");    
   }
}

let student1=new Students("Abi","A");
let student2=new Students("divya","A");
let student3=new Students("hema","B");
let student4=new Students("kavya","B");
let student5=new Students("sneha","B");

student1.percentage(90, 85, 88, 87, 90);
student2.percentage(70, 75, 80, 72, 78);
student3.percentage(88, 92, 84, 86, 90);
student4.percentage(60, 65, 70, 68, 66);
student5.percentage(95, 90, 92, 94, 96);