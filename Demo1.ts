let message:string="Hello world"
console.log(message)
// message:number=200
// console.log(message)    // not possible in typescript
let age:number=20
console.log(age)
let isactive:boolean=true
console.log(isactive)
let numbers:number[]=[1,2,3]//number array =number[] string array=string[]
console.log(numbers)
let data:any="Hello world"
console.log(data)
data=200
console.log(data)

function add(a:number,b:number):number
{
    return a+b
}
console.log(add(3,4))

let user:{name:string,age:number}={name:"Bob",age:30}
//user:{location:string}={location:"USA"}
console.log(user);






