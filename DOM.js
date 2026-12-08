//Access html code using js.

//Id

let q=document.getElementById("qw");
console.log(q);

// get id name.

let w=document.getElementById("qw").id;
console.log(w);

// inner content.

let e=document.getElementById("qw").innerText;
console.log(e);



//Class

let r= document.getElementsByClassName("level");
console.log(r);

// Tag name.

let t=document.getElementsByTagName("h3");
console.log(t);


// Using query selector.

// tag name.

let y=document.querySelector("p");
console.log(y);

// Id value.

let u = document.querySelector("#qw");
console.log(u);

// Class name.

let i=document.querySelector(".ty");
console.log(i);

// anthor way

let o=document.querySelector("p.er"); // .er- class name.
console.log(o);


// QuefryselectorAll method.

let p=document.querySelectorAll("p");
console.log(p);









