//Abstraction
class Vehicle
{
    numberofwheels()
    {

    }
    
}
class Car extends Vehicle
{
    numberofwheels()
    {
        console.log("Car has 4 wheels")
    }
}
let v=new Vehicle();
v.numberofwheels();
let c=new Car();
c.numberofwheels();