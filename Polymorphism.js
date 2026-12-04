// Polymorpision.

// over ridding.

// Parent

class Animal{
    sound(){
        console.log("Animal makes Sound.");
        
    }
}

// Child.

class dog extends Animal{
    sound(){
        console.log("Dog is barking");
        super.sound();
    }
}
let a =new dog();
a.sound();

