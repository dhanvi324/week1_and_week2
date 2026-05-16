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
MODULE 2: COURSE CATALOG ENGINE
  -> Get published courses
  -> Sort courses by price (high → low)
  -> Extract { title, price } only
  -> Calculate total value of published courses
  -> Add a new course immutably*/
  // DATA
const courses = [
    { id: 101, title: "JavaScript", price: 999, published: true },
    { id: 102, title: "React", price: 1499, published: false },
    { id: 103, title: "Node", price: 1299, published: true }
  ];
  const res5 = courses.filter(course => course.published);

  const res6 = [...courses].sort((a, b) => b.price - a.price);

  const res7 = courses.map(course => ({
    title: course.title,
    price: course.price
  }));
  
  const res8 = courses
    .filter(course => course.published)
    .reduce((total, course) => total + course.price, 0);

  const newCourse = {id: 104,title: "MongoDB",price: 899,published: true};
  const res9 = [...courses, newCourse];
  
  console.log("Published Courses:",res5);
  console.log("Sorted Courses:",res6);
  console.log("Course Details:",res7);
  console.log("Total Published Courses Value:",res8);
  console.log("Updated Courses:",res9);

  
  