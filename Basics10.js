//Polymorphism == same function behaving differently

class Calculation
{
    display()
    {
        let a=10
        let b=20
        console.log("sum of the numbers "+(a+b))
    }
}
class Addition extends Calculation
{
    display()
    {
        let a=15
        let b=20
        let c=25
        console.log("sum of the numbers "+(a+b+c))
    }
    
}
class Multiplication extends Calculation{
    display()
    {
        let a=10
        let b=20
        console.log("product of the numbers :"+(a*b))
        
    }
}
let cal=new Calculation()
cal.display()
let add=new Addition()
add.display()
let mul=new Multiplication()
mul.display()