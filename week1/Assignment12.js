/*ASSIGNMENT 5: 
-------------
Bank Transaction Analyzer

You are building a bank statement summary.

Test data:
const transactions = [
  { id: 1, type: "credit", amount: 5000 },
  { id: 2, type: "debit", amount: 2000 },
  { id: 3, type: "credit", amount: 10000 },
  { id: 4, type: "debit", amount: 3000 }
];


Tasks:
    1. filter() all credit transactions
    2. map() to extract only transaction amounts
    3. reduce() to calculate final account balance
    4. find() the first debit transaction
    5. findIndex() of transaction with amount 10000*/
    const transactions = [
        { id: 1, type: "credit", amount: 5000 },
        { id: 2, type: "debit", amount: 2000 },
        { id: 3, type: "credit", amount: 10000 },
        { id: 4, type: "debit", amount: 3000 }
      ];
      let res20=transactions.filter(tran=>tran.type=="credit")
      let res21=transactions.map(tran=>tran.amount)
      let res22=transactions.findIndex(tran=>tran.amount===10000)
      let res23=transactions.reduce((acc,tran)=>
      {
        if(tran.type==="credit")
        {
          acc=acc+tran.amount
        }
        else
        {
          acc=acc-tran.amount
        }
        return acc;
      },0)
      let res24=transactions.find(tran=>tran.type==="debit")
      console.log(res20)
      console.log(res21)
      console.log(res22)
      console.log(res23)
      console.log(res24)