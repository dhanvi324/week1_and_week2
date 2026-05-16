/*Task Management System (ToDo App Modules):
     Building a task manager like Todoist

Requirements:
     Create a modular todo app with 3 separate files:

       
          
        i. validator.js - Input validation
                      // TODO: Export these validation functions
                      
                      // 1. Validate task title (not empty, min 3 chars)
                      function validateTitle(title) {
                        // Your code here
                      }
                      
                      // 2. Validate priority (must be: low, medium, high)
                      function validatePriority(priority) {
                        // Your code here
                      }
                      
                      // 3. Validate due date (must be future date)
                      function validateDueDate(date) {
                        // Your code here
                      }
*/ 
export function validateTitle(title)
{
    if(title.length>=3)
    {
        return true
    }
    else
    {
        return false
    }
}
export function validatePriority(priority)
{
    if(priority=='low'||priority=='medium'||priority=='high')
    {
        return true
    }
    else
    {
        return false
    }
}
export function validdate(date)
{
    let [year,month,day]=date.split('-').map(Number)
    let due=new Date(year,month-1,day)
    let today=new Date()
    return due>today
}