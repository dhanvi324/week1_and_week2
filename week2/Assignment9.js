/*Project story:
-------------
“We are building the data engine of an online learning platform(like Udemy / Coursera / company LMS).Frontend and backend will later consume THIS logic.”

Data setup:
-----------
const users = [
  { id: 1, name: "Ravi", role: "student", active: true },
  { id: 2, name: "Anil", role: "admin", active: true },
  { id: 3, name: "Suman", role: "student", active: false }
];

const courses = [
  { id: 101, title: "JavaScript", price: 999, published: true },
  { id: 102, title: "React", price: 1499, published: false },
  { id: 103, title: "Node", price: 1299, published: true }
];

const cart = [
  { courseId: 101, qty: 1 },
  { courseId: 103, qty: 2 }
];

const roles = {
  admin: ["create", "update", "delete", "view"],
  student: ["view"]
};
MODULE 4: ROLE & PERMISSION ENGINE
  -> Get all role names
  -> Check if student can delete
  -> Create a flat list of all unique permissions
  -> Add new role moderator immutably*/
  // DATA
const roles = {
    admin: ["create", "update", "delete", "view"],
    student: ["view"]
  };
  const res15= Object.keys(roles);
  const res16 = roles.student.includes("delete");
  const res17 = [...new Set(Object.values(roles).flat())];
  const res18 = {
    ...roles,
    moderator: ["update", "view"]
  };
  
  
  console.log("Role Names:",res15);
  console.log("Can Student Delete?",res16);
  console.log("Unique Permissions:",res17);
  console.log("Updated Roles:",res18);