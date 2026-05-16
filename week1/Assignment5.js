/*HANDS-ON 1: Smart Login Status Engine
----------------------------------------

Initial data:
    let isLoggedIn = true;
    let isProfileComplete = false;

Tasks:
   1. If user is not logged in → show "Please login"
   2. If logged in but profile incomplete → show "Complete your profile"
   3. If logged in and profile complete → show "Welcome back!"
   4. Store the result in message
   5. Print the message*/
   const temp = [32, 35, 28, 40, 38, 30, 42];
let res=temp.filter(element=>element>35)
let res1=temp.map(element=>(element*(9/5))+32)
let res2=temp.reduce((acc,temp)=>acc+temp)/temp.length
let res3=temp.find(temp=>temp>40)
let res4=temp.findIndex(temp=>temp==28)
console.log(res)
console.log(res1)
console.log(res2)
console.log(res3)
console.log(res4)
