//closure functions
function greet()
{
    let name="Anu"
    function displayName()
    {
        return "Hello "+name
    }
    return displayName;
}
let g=greet()
console.log(g)
console.log(g())

