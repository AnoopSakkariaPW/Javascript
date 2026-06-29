//Scope
let a=10 //global scope
function outer()
{
    let b=20
    function inner()
    {
        let c=a+b
        console.log(c)
        
    }
    inner()
}
outer()