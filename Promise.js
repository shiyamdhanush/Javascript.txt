// Promise 

let trip = new Promise ((resolve,reject)=>{
    let success=true;
    if(success){
        resolve();
    }
    else{
        reject();
    }

})
trip // work as a callback value.
.then(()=>{console.log("Plan Success.");})
.catch(()=>{console.log("Plan Failure");
})


// promise inside the function. for handing mutiple promises at a time

function shy(param){
    return new Promise(()=>{
        let status=true;
        if(status){
            resolve()
        }
        else{
            reject()
        }
    })
}
shy()
.then(()=>{console.log("okay");
})
.catch(()=>{console.log("Not okay");

})


// Promise.all 

let cat = new Promise ((resolve,reject)=>{
    let catty = true;
    if (catty){
        setTimeout(resolve,1000,"arun reached")
    }
    else{
        reject("arun not reached")
    }
})

let cat1 = new Promise ((resolve,reject)=>{
    let catty = true;
    if (catty){
        setTimeout(resolve,1000,"varun reached")
    }
    else{
        reject("varun not reached")
    }
})

let cat2 = new Promise ((resolve,reject)=>{
    let catty = false;
    if (catty){
        setTimeout(resolve,1000,"tharun reached")
    }
    else{
        reject("tharun not reached")
    }
})

Promise.all([cat,cat1,cat2])
.then((msg)=>{console.log(msg);
})
.catch((msg)=>{console.log(msg);
})

// Promise.allSettled.

let rat = new Promise((resolve,reject)=>{
    let ratty = true;
    if(ratty){
        setTimeout(resolve,1000,"ram reched")
        }
        else{
            reject("ram not reached")
        }
})

let rat1=new Promise((resolve,reject)=>{
    let ratty =false;
    if(ratty){
        setTimeout(resolve,1000,"chandru reached")
    }
    else{
        reject("chandru not reached")
    }
})

let rat2=new Promise((resolve,reject)=>{
    let ratty =true;
    if(ratty){
        setTimeout(resolve,1000,"saran reached")
    }
    else{
        reject("Saran not reached")
    }
})

Promise.allSettled([rat,rat1,rat2])
.then((msg1)=>{console.log(msg1);
})
.catch((msg1)=>{console.log(msg1);

})



//Promise.any()


let hat = new Promise((resolve,reject)=>{
    let ratty = false;
    if(ratty){
        setTimeout(resolve,1000,"ram reched")
        }
        else{
            reject("ram not reached")
        }
})

let hat1=new Promise((resolve,reject)=>{
    let ratty =false;
    if(ratty){
        setTimeout(resolve,1000,"chandru reached")
    }
    else{
        reject("chandru not reached")
    }
})

let hat2=new Promise((resolve,reject)=>{
    let ratty =false;
    if(ratty){
        setTimeout(resolve,1000,"saran reached")
    }
    else{
        reject("Saran not reached")
    }
})

Promise.any([hat,hat1,hat2])
.then((msg2)=>{console.log(msg2);
})
.catch((msg2)=>{console.log(msg2);
})


//Promise.race()


let mat = new Promise((resolve,reject)=>{
    let ratty = true;
    if(ratty){
        setTimeout(resolve,1000,"ram reched")
        }
        else{
            reject("ram not reached")
        }
})

let mat1=new Promise((resolve,reject)=>{
    let ratty =false;
    if(ratty){
        setTimeout(resolve,1000,"chandru reached")
    }
    else{
        reject("chandru not reached")
    }
})

let mat2=new Promise((resolve,reject)=>{
    let ratty =true;
    if(ratty){
        setTimeout(resolve,1000,"saran reached")
    }
    else{
        reject("Saran not reached")
    }
})

Promise.race([mat,mat1,mat2])
.then((msg3)=>{console.log(msg3);
})
.catch((msg3)=>{console.log(msg3);
})


// sync promise & async function.

let fun = new Promise((resolve,reject)=>{
    let funk = true;
    if(funk){
        setTimeout(resolve,1000,"siva reached")
    }
    else{
        reject("sive not reached")
    }
})

async function greet(params){
    console.log("Hii");
    let result = await fun;
    console.log("Welcom");
    console.log("byee");
    
    
    
}
greet();


//

async function user(params) {
    try{
        let num = new Promise((resolve,reject)=>{
            let numb = true;
            if (numb){
                resolve("number is printed")
          }
          else{
            reject("number not printed")
          }

        })
        let result1= await num;
        console.log(result1);
        
    }
    catch(err){
        console.log(err);
        

    }
}
user()