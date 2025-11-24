class Student{
    constructor(firstName,lastName,late,scores){
        this.firstName=firstName;
        this.lastName=lastName;
        this.late=late || 0;
        this.scores=[];
    }


    fullName(){ //!!!THis is an instance method
        return `Your full Name is ${this.firstName} ${this.lastName}`
    }


    markLate(){
        this.late+=1;
        if(this.late>=3){
            return "You are expelled";
        }
    }


    addScore(score){
        this.scores.push(score);
        return this.scores;
    }




    //STATIC METHOD: method that belongs to the class itself and not to any object created from the class.
    static EnrollStudents(){
        return "Enrolling Students";
    }
}
/*The method to create new objects must be called constructor.
The class keyword creates a constant, so you cannot redefine it. */


//Creating objects from the class
let firstStudent=new Student("Santhosh","Krishnan",1); //we haven't provided scores so it will be undefined but we have handled that in constructor by initializing it to empty array.
let secondStudent=new Student("John","Doe",2);

console.log(firstStudent.fullName());//Your full Name is Santhosh Krishnan

console.log(secondStudent.markLate());//You are expelled
console.log(firstStudent.markLate());


console.log(firstStudent.addScore(90));//[90]
console.log(firstStudent.addScore(80));//[90,80]


console.log(Student.EnrollStudents());//Enrolling Students
