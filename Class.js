// Class.

class Student{
    a=10;// instance variable.

    studentName(){// method.
        console.log("Arun");
        

    }
    studentId(){
        console.log("23");
        
    }

}
let s = new Student // object creation.
s.studentName();
s.studentId();
console.log(s.a);// calling instance varible using object reference.
