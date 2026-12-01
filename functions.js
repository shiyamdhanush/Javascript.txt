// Function.

// normal function without parameters.

function cat(params){
    let name="arun";
    let msg="hello"+" "+"MR."+name+".";
    console.log(msg);
}
cat()


// normal function with parameters.

function add(a,b){
    console.log(a+b);
}
add(2,5)
add(10,5)

// Arrow function.

let rat=()=>{
    console.log("HI BRO");

}
rat()


// function declaration.

// Without parameters.

a();
function a(params){
  console.log("Hi");
    
}
a();

// With parameters.

c(4,5);
function c(a,b){
    console.log(a+b);
}
c(2,3);


// Using return type.



function d(a,b){
    return a+b;

}
let s=d(3,4);
console.log(s);
// (or)
console.log(d(3,4));


// Using Arguments.

let a1=2;
let a2=4;

function e(a,b){
    console.log(a+b);
}
e(a1,a2);


// Find the Name. // function name not manditory.

// without function name.
let can=function(){
    console.log("HEllo World");
    
}
console.log(can);

// with function name.

let ran=function hat(){
    console.log("HEllo World");
    
}
console.log(ran);


// fuinction expression.
// expression()- means storing the function in a variable instead of function name. and calling that function using that variable name.

let a3=function(){
    console.log("Welocome");
}
a3();


// (self invoking functioin). this must be always comes first.

(function a4(a,b){
    console.log(a*b);
})
(2,3)


// Arguments function 
 
function add(a,b){
    console.log(a+b);
 }
add(2,3,4,5,6)


function add1(a,b){
    console.log(arguments);// arguments - the our givenvalues are automatically stored in Arguments. ex:[Arguments] { '0': 2, '1': 3, '2': 4, '3': 5, '4': 6, '5': 7 }.
    let total =0;
    for (const element of arguments) {
        total = total + element;
    }
    console.log(total);
    
}
add1(2,3,4,5,6,7);


// Rest(...) operator function. it is similar to spread operator but it print it print the values in array format.

// function data(values){
//     console.log(values);
// }
// data(10,20,30,40);

function data(name,...marks){
    console.log(name+marks);
}
data("Arun",10,20,30,40);

function date(...val){
    let tot=0;
    for (const element of val) {
        tot=tot+element;
        
    }
    console.log(tot);
}
date(1,2,3,4,5);


// Default parameter function.

function user(name,age=21){
    console.log(name+" "+age);
    
}
user("Arul",25);


function user1(name,age=21){
    console.log(name+" "+age);
    
}
user1("Arul");