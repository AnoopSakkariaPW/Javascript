//==================================================String Array functions===============================================

let day="Tuesday"
console.log(day.length)//Finding the number of letters in the string

let subday=day.slice(0,4)
console.log(subday)//Printing first 4 letters(index starting from 0,1,2,3[4])
console.log(day[1])//Printing 2nd letter of the string

let spiltday=day.split("s")
console.log(spiltday[0])
console.log(spiltday[1])
// console.log(spiltday[2])

let date="23"
let nextdate="27"
let difference=parseInt(nextdate)-parseInt(date)
console.log(difference)

let newquote=day+" is funday"
console.log(newquote)

let val=newquote.indexOf("day")
console.log(val)
let value=newquote.indexOf("day",5)
console.log(value)
let count=0
while(val!==-1)
{
    count++
    val=newquote.indexOf("day",val+1)
}
console.log(count)
console.log(val)