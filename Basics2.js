const flag=false
if (flag)
{
    (console.log("condition satisfied"))


}
else{
    console.log("condition not satisfied")
}

//While loop(Entry controlled loop)checks condition on entry
let i=0;
while(i<10){
    i++
    console.log(i)
}

//Do while loop(Exit controlled loop)checks condition on exit
i=0
do{
    i++
    console.log(i)
}
while(i<10);

//For loop(Another entry controlled eg)

for(let i=1;i<=10;i++)
{
    console.log(i)
}

//For loop with condition
for(let i=1;i<=100;i++)
{
    if((i%2==0)&&(i%5==0))
    {
        console.log(i)
    }
}

