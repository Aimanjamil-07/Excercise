// ANSWER NO 1

var city=prompt("enter city name")
console.log("welcome to city of lights")
alert("welcome to city of lights")
 
// ANSWER NO 2
var gender=prompt("enter your gender")
if (gender =="male"){
    alert("good morning sir")
}
if (gender == "female" ) {
    alert("good morning ma'am")
}
// ANSWER NO 3

var color=prompt("enter traffic signal color")
if (color =="red"){
    alert("must stop")
}
else if (color == "yellow" ) {
    alert ("ready to move" )
}
else if (color == "green"){
    alert("move now")
}



// ANSWER NO 4

var fuel = prompt("enter your remaining fuel")
if(fuel<0.25){
    alert("please refill the fuel in your car")
}

// ANSWER NO 5

 var a=4
 if(++a ===5){
     alert("given conditions for variable is a true")
 }
 else(
    alert("given condition is false")
 )
 var b = 82
 if(b++ === 83){
    alert("given condition for variable b is true")
 }
else(
    alert("given condition is false")
 )
 var c = 12
if(c++ === 13){
     alert("condition is true")
 }
 else{
     alert("condition is false")
 }

if (++c <14){
     alert("condition is true")
 }
else{
    alert("condition is false")
 }
if(c === 14){
     alert('condition is true')
}
else{
     alert("condition is false")
 }
 if (c === 14){
     alert("condition is true")
}
 else{
 alert("condition is false")
 }

 var materialcost=20000
var laborcost=2000
 var totalcost=materialcost+laborcost
 if (totalcost===laborcost+materialcost){
     alert("the cost equals")
 }

 if(true){
    alert("true")
 }
 if(false){
        alert("false")
}
if("car"<"cat"){
    alert("car is smaller than cat")
 }
 

// ANSWER NO 6
 var sub1=prompt('enter firts subject name')
 var sub2=prompt('enter seceond subject name')
 var sub3=prompt('enter third subject name')
 var totalmarks=300
 var mark1=Number(prompt('enter firts subject marks'))
 var mark2=Number(prompt('enter second subject marks'))
var mark3=Number(prompt('enter third subject marks'))

 var obtainedmarks=Number(mark1)+Number(mark2)+Number(mark3)
 var percentage=obtainedmarks/totalmarks *100
 alert("your obtainedmarks is"+obtainedmarks+"your percentange is "+percentage+"%")
if(percentage>=80){
     grade=("A-one")
    remarks=("excellent")
 }
else if(percentage>=70){
    grade=("A")
     remarks=("good")
 }
 else if(percentage>=60){
    grade=("B")
    remarks=("you need to improve")
 }
 else if(percentage<60){
    grade=("fail")
    remarks=("sorry")
 }
 alert("percentage"+percentage+"%"+"\ngrade"+grade+"\nremarks"+remarks)


//  ANSWER NO 7
//   GUESS GAME:
var secretnumber=4
var guess=prompt('guess the secret number')
if (secretnumber==guess){
    alert("Bingo! correct answer")
 
}
else if(guess+1===secretnumber){
    alert("close enough to correct answer")
}
// ANSWER NO 8

var num=3
if(num%3==0){
    alert("the number is divisible by 3")
}
else{
    alert("the number i not divisible by 3")
}
// ANSWER NO 9

var num=7
if(num%2==0){
    alert("the number is even")
}
else{
    alert("the number is odd")
}

// ANSWER NO 10

var temp=25

if(temp>40){
    alert("it is too hot outside")
}
else if(temp>30){
    alert("the weather today is normal")
}
else if(temp>20){
    alert("today's weather is cool")
}
else if(temp>10){
alert("omg! today's weather is cool")
}

// ANSWER NO 11

// 

var num=+prompt("enter firts number")
var num2=+prompt("enter second number")
var operator=+prompt("enter operator(+,-,*,/)")
operator=operator.trim()
var result;
if (operator==="+"){
    result=num+num2

}
else if( operator==="-"){
    result=num-num2
}
else if(operator==="*"){
    result=num*num2
}
else if(operator==="/"){
    result=num/num2
}
else if(operator==="%"){
result=num%num2
}
else{
    result="invalid operator"
}
alert("result"+result)


