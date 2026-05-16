//Assignment 2: Date Comparison & Validation (Beginner → Intermediate)
//--------------------------------------------------------------------

 //Given:
 //     let enrollmentDeadline = new Date("2026-01-20");

//Tasks:
//  1.Check if:
//      * Today is before deadline → "Enrollment Open"
//      * Today is after deadline → "Enrollment Closed"

//  2. Validate user input date:
//      * Input: "2026-02-30"
//      * Detect whether the date is valid or invalid
let  d2= new Date("2026-01-20");
function todayenrollment(d2)
{
    let d3=new Date(Date.now());
    if(d2>d3)
    {
        console.log('enrollment open');
    }
    else{
        console.log('enrollment close');
    }
}
todayenrollment(d2);
let d4="2026-02-30";
function validdate(date)
{
    let parts=date.split("-");//string 
    let year=Number(parts[0]);
    let month=Number(parts[1]);
    let day=Number(parts[2]);
    function getDaysInMonth(year,month){
        return new Date(year,month,0).getDate();
    }
    if(year<0){
        return false;
    }
    else if(month<1||month>12)
    {
        return false;
    }
    else{
        let maxdays=getDaysInMonth(year,month);
        if(day<1||day>maxdays)
        {
            return false;
        }
    }
    return true;
}
let c=validdate(d4);
console.log(c);