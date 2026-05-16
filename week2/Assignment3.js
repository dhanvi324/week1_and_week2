//Input:
//    let dob = "2000-05-15";


//Tasks:
//    1. Calculate exact age in years
let dob = "2000-05-15"
function age(date)
{
    let parts=date.split('-');
    let year=parts[0];
    let month=parts[1]-1;
    let day=parts[2];
    let d=new Date(Date.now())
    let presentyear=d.getFullYear();
    let presentmonth=d.getMonth();
    let presentday=d.getDay();
    let res=presentyear-year;
    if(month<=presentmonth&&day<=presentday){
        return res;
    }
    return res-1;
}
console.log(age(dob));