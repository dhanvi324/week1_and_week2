/*ii. task.js - Task operations
                    // TODO: Import validator functions
                    // import { ... } from './validator.js';
                    
                    const tasks = [];
                    
                    // 1. Add new task
                    function addTask(title, priority, dueDate) {
                      // Validate using imported functions
                      // If valid, add to tasks array
                      // Return success/error message
                    }
                    
                    // 2. Get all tasks
                    function getAllTasks() {
                      // Return all tasks
                    }
                    
                    // 3. Mark task as complete
                    function completeTask(taskId) {
                      // Find task and mark as complete
                    }*/
import {validatePriority,validateTitle,validdate} from './Validator.js'
const task=[]
let id=1; 
export function addTask(title,priority,date)
{
    if(validateTitle(title)&&validatePriority(priority)&&validdate(date))
    {
        let t={
            id:id++,
            Title:title,
            Priority:priority,
            Date:date,
            completed:false
        }
        task.push(t)
        return "success"
    }
    else
    {
        return "error";
    }
} 
export function getAllTask()
{
    return task
} 
export function completeTask(id)
{
    for(let x of task)
    {
        if(x.id===id)
        {
            x.completed=true
        }
    }
}                  