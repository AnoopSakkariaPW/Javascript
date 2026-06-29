let person={
    firstname:'Tim',// properties of object(person)
    lastname:'Joe',
    age:24,
    fullname:function(){ //functions can be stored as a property
        console.log(this.firstname+" "+this.lastname)
    }
}
console.log(person.fullname ())// to print function
console.log(person.lastname)
console.log(person.firstname)
// console.log(person.firstname+lastname)
console.log(person['lastname'])
person.firstname="Tim Dane"
console.log(person.firstname)
person.gender="male"//Adding a new info
console.log(person)
delete person.gender//deleting an info
console.log(person)
console.log('gender'in person)
console.log('age'in person)

for (let key in person)//to print all elements
{
    console.log(person[key])
}
