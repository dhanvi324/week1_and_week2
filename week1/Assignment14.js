/*Assignment 2: Exam Result Summary
---------------------------------
Scenario : Marks are stored subject-wise for a student.

Test data:
const marks = {
  maths: 78,
  physics: 65,
  chemistry: 82,
  english: 55
};

Tasks:
    1. Calculate total marks
    2. Calculate average marks
    3. Find the highest scoring subject
    4. Add a new subject computer: 90*/
    const marks={
        maths:78,
        physics:65,
        chemistry:82,
        english:55,
        getTotal:function()
        {
            let sum=0;
            for(let v in marks )
            {
                if(typeof(marks[v])=='number')
                    {
                        sum=sum+marks[v]
                    }
            }
            console.log(sum)
        },
        getAvg:function()
        {
            let sum=0,i=0;
            for(let v in marks )
            {
                if(typeof(marks[v])=='number')
                    {
                        sum=sum+marks[v]
                        i=i+1
                    }
            }
            sum=sum/i
            console.log(sum)
        },
        getHighest:function()
        {
            let max=-1
            for(let v in marks )
            {
                if(typeof(marks[v])=='number')
                    {
                        if(marks[v]>max)
                        {
                            max=marks[v]
                        }
                    }
            }
            console.log(max)
        }
    }
    marks.getTotal()
    marks.getAvg()
    marks.getHighest()