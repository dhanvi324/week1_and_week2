/**iii. app.js - Main application
                  // TODO: Import task functions
                  // import { ... } from './task.js';
                  // Test your module system
                  // 1. Add some tasks
                  // 2. Display all tasks
                  // 3. Complete a task
                  // 4. Display all tasks again */
import {addTask,getAllTask,completeTask} from './Task.js'
addTask('competeAssignment','high','2026-01-27')
addTask('returnBook','medium','2026-01-30')
console.log(getAllTask())
completeTask(1)
console.log(getAllTask())