// JSON object. - use for store values and using values in servers. it connot handle the object values.
let person={
    Name:"Arun",
    lastName:"Kumar",
    age:20,
    address:{
        city:"chennai",
        state:"tamilnadu"
    },
    course:["javaFullSytack","HTML","CSS"]


}
console.log(person);

// JSON.stringify(); - for changing the normal object to JSON object.

let a=JSON.stringify(person);
console.log(a);

//JSON.parse();- for convert the JSON object into normal object. and handle the values of the object.

let b= JSON.parse(a);
console.log(b);
console.log(b.address);
console.log(b.address.city);


//JSON Array.

let arr=[
    {name:"Arun",lastName:"kumar",age:21,id:24,},
    {name:"Tharun",lastName:"kumar",age:29,id:28,},
    {name:"Varun",lastName:"kumar",age:27,id:34,},
    
];
console.log(arr);

// JSON.stringify(); - for changing the normal object to JSON object.

let arr1=JSON.stringify(arr);
console.log(arr1);

//JSON.parse();- for convert the JSON object into normal object. and handle the values of the object.

let arr2 = JSON.parse(arr1);
console.log(arr2);

console.log(arr2[1]);
 
console.log(arr2[1].id);
