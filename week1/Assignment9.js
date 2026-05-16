/*ASSIGNMENT 2:
-------------
Student Performance Dashboard

You are working on a college result analysis system.

Test Data:
const students = [
  { id: 1, name: "Ravi", marks: 78 },
  { id: 2, name: "Anjali", marks: 92 },
  { id: 3, name: "Kiran", marks: 35 },
  { id: 4, name: "Sneha", marks: 88 },
  { id: 5, name: "Arjun", marks: 40 }
];

Tasks:
    1. filter() students who passed (marks ≥ 40)
    2. map() to add a grade field
              ≥90 → A
              ≥75 → B
              ≥60 → C
              else → D

   3. reduce() to calculate average marks
   4. find() the student who scored 92
   5. findIndex() of student "Kiran"*/

const students = [
  { id: 1, name: "Ravi", marks: 78 },
  { id: 2, name: "Anjali", marks: 92 },
  { id: 3, name: "Kiran", marks: 35 },
  { id: 4, name: "Sneha", marks: 88 },
  { id: 5, name: "Arjun", marks: 40 }
];
let res5=students.filter(studobj=>studobj.marks>=40)
let res6=students.map(studobj=>
{
  if(studobj.marks>=90)
  {
    grade='A'
  }
  else if(studobj.marks>=75)
  {
    grade='B'
  }
  else if(studobj.marks>=60)
  {
    grade='C'
  }
  else
  {
    grade='D'
  }
  return { ...studobj, grade }; 
})
let res7=students.reduce((acc,studobj)=>acc+studobj.marks,0)
let avg=res7/students.length
let res8=students.find(studobj=>studobj.marks===92)
let res9=students.findIndex(studobj=>studobj.name==="kiran")
console.log(res5)
console.log(res6)
console.log(res7)
console.log(res8)
console.log(res9)
