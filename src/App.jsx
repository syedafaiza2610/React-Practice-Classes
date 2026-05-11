import React from "react";
import NetflixSeries, { Footer, Header } from "./components/NetflixSeries";
import Series from "./components/Series";
 import "./components/Netflix.css";


export const App = () => {
  return (
    <>
      <section className="container">
        <h2 className="card-heading">List of Best Netflix Series</h2> 
      <Series/>
      </section>
    </>
  );
};





// export const App = () => {
//   return (
//     <>
//       <section className="container">
//         <h2>List of Best Netflix Series</h2>
        
// <Series/>
//         {/* <NetflixSeries />
//       <NetflixSeries />
//       <NetflixSeries /> */}
//       </section>

//     </>

//   );
// };


















//  export const App = () => {
//   return React.createElement("h1", null, "Hello, World.");
// };
// //  export const App = () => {
// //   return <h1>Hello world....</h1>
// // };
// console.log(React.createElement("h1", null, "Hello, World."))


// const NetflixSeries = () => {
//   const name = "Queen Of Tears";
//   const rating = 8.2;
//   const summary = "Baek Hyun-woo and Hong Hae-in navigate a tense relationship,both at home and at work. But upon deciding his future, Hyun-woo pays a visit to his family."
//    const category = () => {
//     const cat = 'RomCom';//
//     return cat;
//    };
//   let age = 26;
//      const canWatch = () => {
//     if(age >= 18) return "Watch Now";
//     return "Not Available";
//    };
//   // let  canWatch = "Not Available";
//   // if(age >= 18) canWatch = "Watch Now";
//   // if(age < 18){
//   //   return (
//   //   <div>
//   //     <div>
//   //       <img src="pic.png" alt="" width="40%" height="40%" />
//   //     </div>
//   //     <h2>Name:{name}</h2>
//   //     <h3>Rating:{10 + 3}</h3>
//   //     <p>
//   //       Summary: {summary}
//   //     </p>
//   //     <p>Category :{category()}</p>
//   //     <button>Not Available</button>
//   //   </div>

//   // );
//   // }
//   // {
//   return (
//     <div>
//       <div>
//         <img src="pic.png" alt="" width="40%" height="40%" />
//       </div>
//       <h2>Name:{name}</h2>
//       <h3>Rating:{10 + 3}</h3>
//       <p>
//         Summary: {summary}
//       </p>
//       <p>Category :{category()}</p>
//       <button>{canWatch()}</button>
//       {/* <button>{canWatch}</button> */}
//         {/* <button>{age >= 18 ? "Watch Now" : "Not Available"}</button> */}
//     </div>

//   );
// };

