//asss1
//Assignment 1: Date Creation & Extraction (Beginner)
//---------------------------------------------------
//Tasks:
//     1. Create a Date object for current date & time.
//     2. Extract and display:
//                    * Year
//                  * Month (human readable)
//                  * Date
//                  * Day of week
//                  * Hours, minutes, seconds
//  3. Display the date in this format:
//                    DD-MM-YYYY HH:mm:ss
let d1=new Date(Date.now())
console.log(d1.getFullYear());
let month=d1.toLocaleString('default',{month:'long'});//default system timing
console.log(month);
console.log(d1.getDate());
console.log(d1.getHours());
console.log(d1.getMinutes());
console.log(d1.getSeconds());
console.log(d1.getDay());
let ans=d1.toLocaleString('en-GB',{
    day:'2-digit',
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
});
let res=ans.replace(',',' ').replaceAll('/','-');
console.log(d1.toString());
console.log(d1.toLocaleString());
console.log(res)