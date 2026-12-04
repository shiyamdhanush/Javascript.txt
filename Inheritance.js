// Inheritance .
// Single.

//Parent class.

class Student {
    studentName(){
        console.log("Arun");
        
    }

}

class School extends Student{
    schoolName(){
        console.log("S.S.Hr school");
        
    }
}
let s=new School();
s.studentName();
s.schoolName();


// Multi-level Inheritance. - more than one parent class access the one child class. like a tree structure.

// Grand Parent.

class GrandParent{
    grandpa(relation){
        console.log(relation);
    }
}

// Parent.

class Parent extends GrandParent{
    father(){
        console.log("Father");
        
    }
}

// Child.

class Child extends Parent{
    child(){
        console.log("Child");
        
    }
}

let r = new Child();
r.grandpa("GrandParent");
r.father();
r.child();

// Hybrid Inheritance.- one parent class access more than child class.

// Parent
class RBI{
    amountToSbi(){
        console.log("Amount transfer to SBI.");
        
    }
    amountToRbi(){
        console.log("Amount transfer to RBI");
        
    }
}

// child 1

class SBI extends RBI{
    sbi(){
        console.log("Amount in SBI 6cr.");
        
    }
}
 let q = new SBI();
 q.amountToSbi();
 q.sbi();
 
// child 2.

class IB extends RBI{
    ib(){
        console.log("Amount in IB is 7cr.");
        
    }
}
 let b = new IB();
 b.amountToRbi();
 b.ib();
