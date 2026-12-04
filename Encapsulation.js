// Encapsulation.

class Bank{
    #balance ;
     setBalance(amount){
        this.#balance = amount;

     }
     getBalance(){
        return this.#balance;
     }
}
let b = new Bank();
b.setBalance(1800);
console.log(b.getBalance());

