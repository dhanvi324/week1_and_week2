/*ASSIGNMENT 3:
-------------
Employee Payroll Processor

You are building a salary processing module in a company HR app.

Test data:
const employees = [
  { id: 201, name: "Amit", salary: 45000, department: "IT" },
  { id: 202, name: "Neha", salary: 60000, department: "HR" },
  { id: 203, name: "Rahul", salary: 75000, department: "IT" },
  { id: 204, name: "Pooja", salary: 30000, department: "Sales" }
];

Tasks:
    1. filter() employees from IT department
    2. map() to add:
            netSalary = salary + 10% bonus

    3. reduce() to calculate total salary payout
    4. find() employee with salary 30000
    5. findIndex() of employee "Neha"*/
    const employees = [
        { id: 201, name: "Amit", salary: 45000, department: "IT" },
        { id: 202, name: "Neha", salary: 60000, department: "HR" },
        { id: 203, name: "Rahul", salary: 75000, department: "IT" },
        { id: 204, name: "Pooja", salary: 30000, department: "Sales" }
      ];
      let res10=employees.filter(studobj=>studobj.department=="IT")
      let res11=employees.map(studobj=>
        {
        netsalalry=(studobj.salary+studobj.salary*10)/100
        return {...studobj,netsalalry};
        })
      let res12=employees.reduce((acc,studobj)=>acc+studobj.netsalalry,0)
      let res13=employees.find(studobj=>studobj.salary===30000)
      let res14=employees.findIndex(studobj=>studobj.name==="Neha")
      console.log(res10)
      console.log(res11)
      console.log(res12)
      console.log(res13)
      console.log(res14)