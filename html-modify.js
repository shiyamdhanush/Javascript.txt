// MOdification html contents using js.

// modifing h1 tag value.

document.querySelector("h1").innerText="MY WORLD";

let a = document.querySelector("h1");
console.log(a);
 
// printing title value.

 let s=a.title;
 console.log(s);

 // modifing title value.
// a==h1.

 a.title="New Text";

 // using getAttribute method for modifing attributes.

 let d= a.getAttribute("title");
 console.log(d);
// using setAttribute method for modifing attributes.
 
a.setAttribute("title","latest");

// using hashAttribute mehtod for find the given attribute available or not.
// it's return the boolean values.

let x = a.hasAttribute("id");
console.log(x);



 

 
