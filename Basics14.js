//this keyword
class Student
{
    constructor(name,marks)
    {
        this.name=name
        this.marks=marks
    }
    display()
    {
        console.log("Student name="+this.name)
        console.log("Marks="+this.marks)
        
    }


}
class Sparta extends Student{
    constructor(name,marks){
        super(name,marks)
    }
    display()
    {
        // console.log("Name="+super.name)
        // console.log("Age="+super.marks)
        super.display();
        
    }
}
let stud=new Student("Kratos",99)
stud.display()
let sparta=new Sparta("Atreus",98)
sparta.display()