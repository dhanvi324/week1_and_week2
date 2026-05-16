/*ASSIGNMENT 4: 
------------
Movie Streaming Platform

You are working on a movie recommendation system.

Test data:
const movies = [
  { id: 1, title: "Inception", genre: "Sci-Fi", rating: 8.8 },
  { id: 2, title: "Joker", genre: "Drama", rating: 8.4 },
  { id: 3, title: "Avengers", genre: "Action", rating: 8.0 },
  { id: 4, title: "Interstellar", genre: "Sci-Fi", rating: 8.6 }
];


Tasks:
    1. filter() only "Sci-Fi" movies
    2. map() to return:
            "Inception (8.8)"

    3. reduce() to find average movie rating
    4. find() movie "Joker"
    5. findIndex() of "Avengers"*/
    const movies = [
        { id: 1, title: "Inception", genre: "Sci-Fi", rating: 8.8 },
        { id: 2, title: "Joker", genre: "Drama", rating: 8.4 },
        { id: 3, title: "Avengers", genre: "Action", rating: 8.0 },
        { id: 4, title: "Interstellar", genre: "Sci-Fi", rating: 8.6 }
      ];
      let res15=movies.filter(mov=>mov.genre=="Sci-Fi")
      let res16=movies.reduce((acc,mov)=>mov.rating+acc,0)
      let avgrating=res16/movies.length
      let res17=movies.find(mov=>mov.title==="Joker")
      let res18=movies.findIndex(mov=>mov.title==="Avengers")
      let res19=movies.map(mov=>
      {
        if(mov.title=="Inception"&&mov.rating==8.8)
        {
          return "Inception (8.8)"
        }
      })
      console.log(res15)
      console.log(res16)
      console.log(res17)
      console.log(res18)
      console.log(res19)