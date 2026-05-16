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
};*/
/*MODULE-1 :USER PROCESSING ENGINE
  -> Get only active users
  -> Extract names of active users
  -> Check if any admin exists
  -> Find user by id
  -> Deactivate a user immutably*/
  // DATA
const users = [
    { id: 1, name: "Ravi", role: "student", active: true },
    { id: 2, name: "Anil", role: "admin", active: true },
    { id: 3, name: "Suman", role: "student", active: false }
  ];
  
  const res = users.filter(user => user.active);
 
  const res1 = users.filter(user => user.active).map(user => user.name);

  const res2= users.some(user => user.role === "admin");

  const res3 = users.find(user => user.id === 2);
  
  const res4 = users.map(user =>user.id === 1
      ? { ...user, active: false }
      : user
  );
  console.log("Active Users:",res);
  console.log("Active User Names:",res1);
  console.log("Is Admin Present?",res2);
  console.log("Found User:",res3);
  console.log("Updated Users:",res4);

  