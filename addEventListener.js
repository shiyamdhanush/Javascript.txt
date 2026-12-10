// addEventListener.

//onclick
document.getElementById("btn").addEventListener("click",function (params) { // click - onclick
    alert("Hii");
    
})

//oninput

let input=document.getElementById("name");
let display=document.getElementById("display");
input.addEventListener("input",function (params) { // input - oninput.
  display.innerText=input.value  // innerText - used add content in html.
})

// onchange

let text = document.getElementById("text");

text.addEventListener("change",function (params) {
    text.value=text.value.toUpperCase();
})

//mouseover

let h1=document.getElementById("js");
h1.addEventListener("mouseover",function (params) {
    h1.style.fontStyle="italic";
})

//mouseout

h1.addEventListener("mouseout",function (params) {
    h1.style.fontStyle="normal";
})

