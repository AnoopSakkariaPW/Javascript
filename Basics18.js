//Promises
const myPromise=Promise.resolve("hello welcome to obsqura")
myPromise.then(message=>{
    console.log(message)
})
Promise.reject("Something is wrong")
.catch(error=>
    console.log("Error"+error)
    
)
function fetchData()
{
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            //resolve("Data received")
             reject("Data not received")
        }, 1000);
    })
}
fetchData()
.then(data=>console.log(data))
.catch(error=>console.log(error))

const promise=Promise.resolve("Data fetched")
promise.then(result=>{
    console.log(result)
    
})
.catch(error=>{console.log(error)})
.finally(()=>{console.log("Operation completed")})
