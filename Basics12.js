// Hoisting== variable/function declaration should be done on top before being used

function add()
{
    let a=10
    let b=20
    console.log("Sum of the 2 numbers ="+ (a+b));
    
}
add()