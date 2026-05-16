/*HANDS-ON 2: Course Price Tag Labeler
------------------------------------
Initial data:
     let price = 1299;

Tasks:
   1. If price < 500 → "Budget Course"
   2. If price between 500–1000 → "Standard Course"
   3. If price > 1000 → "Premium Course"
   4. Store label in courseTag
   5. Print the label*/
   const cou= ["javascript", "react", "node", "mongodb", "express"];
let ans=cou.filter(element=>element.length>5)
let ans1=cou.map(element=>element.toUpperCase())
let ans2=cou.reduce((acc,cou)=>acc.toUpperCase()+' | '+cou.toUpperCase())
let ans3=cou.find(cou=>cou==="react")
let ans4=cou.findIndex(cou=>cou=="node")
console.log(ans)
console.log(ans1)
console.log(ans2)
console.log(ans3)
console.log(ans4)