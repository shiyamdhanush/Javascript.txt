//String methods.

// Types of String declearation.

let a1="Hello World";
let a2='Hello World';
let a3=`Welcome`;
let a4=new String("Hello World");
let a5="     Hi";

console.log(typeof(a1));
console.log(typeof(a2));
console.log(typeof(a3));
console.log(typeof(a4));

// Length;

console.log(a1.length);

// CharAt();

console.log(a1.charAt(1));

//toLowerCase();

console.log(a2.toLowerCase());

// toUpperCase();

console.log(a1.toLocaleUpperCase());

// Concat();

console.log(a1.concat(a3));

// StartsWith();

console.log(a1.startsWith("D")); // it is case sensitive.

// endsWith();

console.log(a2.endsWith("d"));// it is case sensitive.

// IndexOf();

console.log(a1.indexOf("o"));// it is case sensitive.

// lastIndexOf();

console.log(a1.lastIndexOf("l"));

// replace();

console.log(a2.replace("l","$"));

// replaceAll();

console.log(a1.replaceAll("l","*"));

// includes();

console.log(a2.includes("e"));

// repeat();

console.log(a3.repeat(4));

// trim()- for removing space.

console.log(a5.trim());

// trimStart();- for removing Starting spaces of the value.

console.log(a5.trimStart());

// trimEnd();- for removing ending spaces of the value.

console.log(a5.trimEnd());
