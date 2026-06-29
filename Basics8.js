//inheritance
const Person = require("./Basics7");

class Pet extends Person// class names first letter should be capital letter
{
    // get location()
    // {
    //     return "USA" // overriding canada(basics7) to usa
    // }
    constructor(firstname,lastname)
    {
        super(firstname,lastname)//super used to call baseclass constructor
    }
}
let pet=new Pet("Sam","Sam")
pet.fullname()
console.log(pet.location)
console.log(pet.age)