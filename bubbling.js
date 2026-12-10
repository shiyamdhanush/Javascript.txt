// Event Bubbling.

document.getElementById("btn").addEventListener("click",function (e) { // e- predefined function.
    e.stopPropagation();
    console.log("Button Clicked");

})

document.getElementById("container").addEventListener("click",function (params) {
    console.log("Container Clicked");
    
})