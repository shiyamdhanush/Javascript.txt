// Synchronous function.

console.log("Hii");
function a(){
    for(let i=0;i<=1000000000;i++){}
    console.log("welcome");
}
a();
console.log("Bro");

 // Asynchronous function.

 console.log("Start");
 setTimeout(() => { // for runthe this part of code is after 2 seconds.
    console.log("Hello");
    
    
 },2000);
 console.log("end");


 // setInterval();- for runs a function repeatedly at a specified interval until stopped.

 let a1=setInterval(() => {
    console.log("Run");
    
    
 }, 2000);

setTimeout(() => {
   clearInterval(a1) // for stop the excution at a spcified time.
}, 5000);