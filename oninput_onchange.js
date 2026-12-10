//oninput

function backgroundColor(params) {
   let color= document.getElementById("color").value
   document.getElementById("color").style.backgroundColor=color;
}

//onchange.

function charCount(params){
    let text = document.getElementById("char").value
    let count = text.length;
    document.getElementById("count").innerHTML="Character count:"+count;
}

// onmouseover

function mouseOver(params){
    document.getElementById("js").style.color="red";
}

//onmouseout
function mouseOut(params){
    document.getElementById("js").style.color="black";
}