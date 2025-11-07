const count = true

let countFunction = function(resolve,reject){

    //PENDING: temp de traitement 
    setTimeout(
        ()=>{
            if(count === true){
        resolve('yes') // full fieled
    }  
    else{
        reject('no') // Rejected
    }

        },3000
    );


    
}

let countValue = new Promise(countFunction)
countValue.then((value) => console.log(value))

console.log(countValue)