// Abstraction

class Ridding{
    #start(){ // Private method. we cannot call private variable directly.
        console.log("Start the Bike");
        
    }


   rider() {
        this.#start();
        console.log("Ride the Bike");
        
    }
}
let a = new Ridding();
a.rider();
