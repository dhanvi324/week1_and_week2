/*HANDS-ON 1: Smart Login Status Engine
----------------------------------------

Initial data:
    let isLoggedIn = true;
    let isProfileComplete = false;

Tasks:
   1. If user is not logged in → show "Please login"
   2. If logged in but profile incomplete → show "Complete your profile"
   3. If logged in and profile complete → show "Welcome back!"
   4. Store the result in message
   5. Print the message*/

   let isLoggedIn = true;
   let isProfileComplete = false;

   function SmartLogin(logged,profile)
   {
    let message;
    if(logged==false)
    {
        message="Please login"
    }
    else if(logged==true&&profile==false)
    {
        message="Complete your profile"
    }
    else
    {
        message="Welcome back!"
    }
    return message;
   }
 let res1=SmartLogin(isLoggedIn,isProfileComplete)
 console.log(res1)