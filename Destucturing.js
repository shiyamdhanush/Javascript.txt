// Destructuring. - means stronig the array values in reference variable.

// Array[];

let arr =[10,20,30,40,50];
let[n,n1,n2,n3,n4]=arr;
console.log(n);
console.log(n1);
console.log(n2);
console.log(n3);
console.log(n4);

// using rest(...); method.

let arr1 =[10,20,30,40,50,60,70,80];
let[m,m1,m2,m3,...m4]=arr1;
console.log(m);
console.log(m1);
console.log(m2);
console.log(m3);
console.log(m4);

// using Default parameter .

let arr3 =[10,20,30,40,50,60,70];
let[q,q1,q2,q3=23,...q4]=arr3;
console.log(q);
console.log(q1);
console.log(q2);
console.log(q3);
console.log(q4);

// Destructuring in object.

let cat={
    name:"Arun",
    age:21,
    gender:"male"

};
let {name,age,gender}=cat;
console.log(name);
console.log(age);
console.log(gender);

// editing the variable names.

let rat={
    name:"varun",
    age:21,
    gender:"male"

};
let {name:name1,age:age1,gender:gender1}=rat;
console.log(name1);
console.log(age1);
console.log(gender1);

//using rest(); method.

let hat={
    name:"Arun",
    age:21,
    gender:"male",
    course:"java"

};
let {name:firstname,age:age2,...gender2}=hat;
console.log(firstname);
console.log(age2);
console.log(gender2);

