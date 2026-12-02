// Callback Function. one function act as a argument of another function.

function a(name,callback){
    console.log("Hi "+name+" Bro");
    callback();// this is parameter calling is manditary. 
    //values takes from b function.
}
function b(){ // acts as a argument for a function (Callback-parameter).
    console.log("Welcome")
}
a("Siva",b)// pass the b function as a value.