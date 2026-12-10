// Create a element in html using js. 

//praent

let c =document.getElementById("container");
console.log(c);

// child or created element for adding into parent element.

let p=document.createElement("p");
console.log(p);
p.id="myid";
p.innerText="this is content";
console.log(p);

c.appendChild(p);
c.removeChild(p);

