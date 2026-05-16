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
MODULE 3: SHOPPING CART ENGINE 
  -> Merge cart with courses to get full course info
  -> Calculate total cart amount
  -> Increase quantity of a course (immutably)
  -> Remove a course from cart
  -> Check if all cart items are paid courses*/
  // DATA
const courses = [
    { id: 101, title: "JavaScript", price: 999, published: true },
    { id: 102, title: "React", price: 1499, published: false },
    { id: 103, title: "Node", price: 1299, published: true }
  ];
  
  const cart = [
    { courseId: 101, qty: 1 },
    { courseId: 103, qty: 2 }
  ];
  
  const res10= cart.map(item => {
    const course = courses.find(c => c.id === item.courseId);
    return {
      courseId: item.courseId,
      title: course.title,
      price: course.price,
      qty: item.qty,
      total: course.price * item.qty
    };
  });
  const res11 = cartDetails.reduce((total, item) => total + item.total,0);
  const res12= cart.map(item =>
    item.courseId === 101
      ? { ...item, qty: item.qty + 1 }
      : item
  );
  const res13 = cart.filter(item => item.courseId !== 103);
  const res14 = cart.every(item => {
    const course = courses.find(c => c.id === item.courseId);
  
    return course.price > 0;
  });
  console.log("Cart Details:",res10);
  console.log("Total Cart Amount:",res11);
  console.log("Updated Cart:",res12);
  console.log("Cart After Removal:",res13);
  console.log("Are all courses paid?",res14);
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  