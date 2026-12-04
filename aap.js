// let number1=parseInt(prompt("Enter your 1 st number "))
// let number2=parseInt(prompt("Enter your  2and number "))


// let total=number1+Number(number2)
// let divide=number1/number2
// let double=number1*number2
// console.log(total);
// console.log(divide)
// // console.log(double)


// // Boolean -true and False

// let isStudent=confirm("Are u student?")
// console.log(isStudent)


// //if.else

//     if(isStudunt){
//         console.log("Welcome Student")

//     }else{
//         console.log("Sorry, this page is only for the Students.")
//     }

// let age=prompt("how old are you?")
// if(age>=18){
//     console.log("You are allowed to register")
// }else{
//     console.log("Sorry, yor age is below 18")
// }
// let color=prompt("whet is the color of traffic light?")
// if(color=="green"){
//     console.log("You can go ")

// }else if (color=='yellow'){
//     console.log("Plase, prepare ");
    
// }else if(color=='red'){
//     console.log("Please,wait");
    
// }else{
//     console.log("Sorry, traffic light doesn't have this color")
// }
let num1=+prompt("enter your number") //number
let num2=+prompt("Enter your second number")  //string

if(num1>num2){
    console.log(num1, 'is bigger than', num2)

}else if (num1<num2){
    console.log(num2, "is bugger than", num1)

}else if(num1===num2){
    console.log("numbers are egoal");
    
}else{
    console.log("error");
    
}