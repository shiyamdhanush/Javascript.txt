// Type pf errors.

// 1.Syntax error

//console.log("Hello World);


// 2.Referance Error.

//console.log(a); - a is not defined.


// 3. Type Error.
// datatype operations missmatch.

// let b = 10;
// console.log(b.toUpperCase()); // - TypeError: b.toUpperCase is not a function at Object.

// 4.Range error.

// let arr =[1,2,3];

// arr.length= -1; //RangeError: Invalid array length.


// 5.Uri Error.

// let w="Hello World";
// let encoded = encodeURI(w);
// console.log(encoded);

// let decoded = decodeURI(encoded);
// console.log(decoded);

// let decoded1 = decodeURI("%20");
// console.log(decoded1);

// let decoded2 = decodeURI("%"); // -URIError: URI malformed at decodeURI (<anonymous>) at Object.
// console.log(decoded);


// Error Handling.

// try & catch.

try{
    console.log(a);
    
}
catch(err){
    console.log("Referance Error occured.");
    
}
console.log("Hello World.");


// try & finally.

try{
    // console.log(b
    
}
finally{
    console.log("Welcome.");
    
}


//try & catch and finally.

try{
    let arr=[1,2,3,4]
    arr.length = -1;
}
catch(err1){
    console.log("Range error occured.");
    
}
finally{
    console.log("Hi Bro");
    
}


// Custom Error.

// Type 1
// let user = "Shyam";
// if(user.length<=6){
//     throw "It is error."
// }
// else{
//     console.log("no error occur.");
    
// }


// Type 2.

try{
   let name = "Shyam";
if(name.length<=18){
    throw new Error ("Underage.");
}

}
catch(er){
    console.log(er.message);
    
}

    
