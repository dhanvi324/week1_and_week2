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
   let hasPaid = true;
let hasCompletedBasics = false;
function Enrollmentelgibilty(paid,basics)
{
    let enrollMessage
    enrollMessage=paid&&basics ? "Enroll Now" : "Complete Requirements"
    return enrollMessage
}
let res3=Enrollmentelgibilty(hasPaid,hasCompletedBasics)
console.log(res3)