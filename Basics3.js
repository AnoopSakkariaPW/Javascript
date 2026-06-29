//Arrays
var marks=Array(6)
var marks= new Array(20,40,35,10,27,100)//one method to declare an array

var marks=[20,40,35,10,27,100]//another method to declare an array
console.log (marks[2]+","+marks[3])// printing the 3rd index from the array. array starts from 0,1,2...

marks[3]=14// changed the 3rd index from 10 to 14
console.log(marks)

console.log(marks.length)//to find the length of array

marks.push(65)// adds an element at the end of an array
console.log(marks)
marks.pop()// removes an element at the end of an array
console.log(marks)
marks.unshift(12)// adds an element at he begining of an array
console.log(marks)
marks.shift(12)//Removes an element from the begining of an array
console.log(marks)

console.log(marks.indexOf(100))//checking the index number
console.log(marks.includes(100))// if present true
console.log(marks.includes(120))// if not present false

let submarks=marks.slice(2,5)//prints the elements from the 2nd index to 5th index 5 th index is not taken 
console.log(submarks)

let sum=0
for(let i=0;i<marks.length;i++)
{
    console.log(marks[i])
    sum=sum+marks[i]
}
console.log(sum)
//=================================================Reduce method=======================================================================================================
let total=marks.reduce((summ,m)=>summ+m,0)
console.log(total)

let average=marks.reduce((avg,m)=>avg+m/marks.length,0)
console.log(average)

//====================================To find even numbers from an array===============================================
let evenscores=[];
let scores=[12,13,14,15,16]
for(let i=0;i<scores.length;i++)
{
    if(scores[i]%2==0)
    {
        evenscores.push(scores[i])
    }
}
console.log(evenscores)

//===================================================Filter method==================================================
let newfilterevenscores=scores.filter(s=>s%2==0)
console.log(newfilterevenscores)

//Mapping
let mappedarray=newfilterevenscores.map(score=>score*3)//Score is each elemenbt in newfilterevenscores
console.log (mappedarray)

let totalval=mappedarray.reduce((sum,val)=>sum+val,0)
console.log(totalval)

let sumvalue=scores.filter(s=>s%2==0).map(s=>s*3).reduce((sum,val)=>sum+val,0)
console.log(sumvalue)

let fruits=["Banana","Mango","Guava","Apple","Grapes"]//when entering names if we used uppercase in the begining we should use uppercase in beginging of all because this method uses ASCII code to sort
console.log(fruits.sort())
console.log(fruits.reverse())

var scores1=[12,3,19,16,14]
console.log(scores1.sort())
console.log(scores1.sort((a,b)=>a-b))//Ascending order
console.log(scores1.sort((a,b)=>b-a))//Descending order