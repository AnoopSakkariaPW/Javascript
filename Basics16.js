//Callback functions
function greet(name,Callback)
{
    console.log("hello"+name)
    Callback()
}
function callme()
{
    console.log("I am a callback function")
}
greet("Anu",callme)