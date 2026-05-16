/*HANDS-ON 3: Enrollment Eligibility Checker
------------------------------------------
Initial data:
    let hasPaid = true;
    let hasCompletedBasics = false;

Tasks:
   1. If both conditions are true → "Enroll Now"
   2. Otherwise → "Complete Requirements"
   3. Use ternary operator
   4. Store result in enrollMessage
   5. Print message*/
   const mar = [78, 92, 35, 88, 40, 67];
let a=mar.filter(mar=>mar>=40)
let a1=mar.map(mar=>mar+5)
let a2=mar.reduce((acc,mar)=>acc>mar?acc:mar)
let a3=mar.find(mar=>mar<40)
let a4=mar.findIndex(mar=>mar==92)
console.log(a)
console.log(a1)
console.log(a2)
console.log(a3)
console.log(a4)