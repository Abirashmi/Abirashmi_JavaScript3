function goShop(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let shop=true
            if(shop){
                resolve("going for shopping");
                
            }
            else{
                reject("not shoping")
            }
        },3500);
    })
}

function Shopping(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let shop=true
            if(shop){
                resolve("doing shopping");
                
            }
            else{
                reject("not started")
            }
        },5000);
    })
}

function backShop(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let back=true
            if(back){
                resolve("shopping completed");
                
            }
            else{
                reject("not completed")
            }
        },2500);
    })
}

// goShop().then((el)=>{console.log(el);return Shopping()})
//         .then((el)=>{console.log(el);return backShop()})
//         .then((el)=>{console.log(el);console.log("happy shopping")})
//         .catch((err)=>{console.log("error:",err)})

async function demo() {
    try{
        const a=await goShop()
        console.log(a);
        const b=await Shopping()
        console.log(b);
        const c=await backShop()
        console.log(c);
    }
    catch(err){
        console.log("error:",err);
        
    }
}
demo()