//Encapsulation

class Bank
{
 #balance  //private
 constructor(balance)
 {
    this.#balance=balance
 }
    display()
    {
        console.log("my bank balance is: "+ this.#balance)
        
    }
}
// class Loan extends Bank        //  base class values will not be available on sub class
// {
//     display()
//     {
//         console.log("my loan balance is : "+ super.#balance)
//     }
// }
let bank=new Bank(10000)
bank.display()
// let loan=new Loan()
// loan.display()