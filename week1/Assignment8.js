/*ASSIGNMENT 1:
-------------
You are building a shopping cart summary for an e-commerce website.

Test Data : 
const cart = [
  { id: 101, name: "Laptop", price: 60000, quantity: 1, inStock: true },
  { id: 102, name: "Mouse", price: 800, quantity: 2, inStock: true },
  { id: 103, name: "Keyboard", price: 1500, quantity: 1, inStock: false },
  { id: 104, name: "Monitor", price: 12000, quantity: 1, inStock: true }
];

Tasks:
    1. Use filter() to get only inStock products
    2. Use map() to create a new array with:  { name, totalPrice }
    3. Use reduce() to calculate grand total cart value
    4. Use find() to get details of "Mouse"
    5. Use findIndex() to find the position of "Keyboard"*/
    const cart = [
        { id: 101, name: "Laptop", price: 60000, quantity: 1, inStock: true },
        { id: 102, name: "Mouse", price: 800, quantity: 2, inStock: true },
        { id: 103, name: "Keyboard", price: 1500, quantity: 1, inStock: false },
        { id: 104, name: "Monitor", price: 12000, quantity: 1, inStock: true }
      ];
      let arr=[]
      let res=cart.filter(cartObj=>(cartObj.inStock==true))
      let res1=cart.map(cartObj=>arr.push({name:cartObj.name, totalPrice:cartObj.price}))
      let res2=cart.find(cartObj=>{
        if(cartObj.name=='Mouse')
        {
            return cartObj
        }
    }
    )
    let res3=cart.findIndex(cartObj=>cartObj.name==='Keyboard')
    let res4=cart.reduce((acc,cartObj)=>acc+(cartObj.price*cartObj.quantity),0)
    console.log(res)
    console.log(res1)
    console.log(res2)
    console.log(res3)
    console.log(res4)
    
