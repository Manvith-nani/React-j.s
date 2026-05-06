// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'
// import Abcd from './components/Abcd'
// import Efgh from './components/Efgh'

// function App() {
//   const [count, setCount] = useState(0);
//   const a = 'hello i am data from props';
//   const[number,setNumber]=useState(0);
//   const[color,setColor]=useState('pink');
//   const increment=()=>
//   {
//     setNumber(number+1)
//   }
// const decrement=()=>
// {
//   setNumber(number-1)
// }

//   return (
//     <>
//       <div style={{
//         backgroundColor: color,
//         height: "100vh",
//         color:'white'
//       }}>i am learnimg react j.s    this is my  first class</div>

//       <Abcd data={a} />
//       <Efgh/> 
//       <h1>{number}</h1>
//       <button onClick={increment}> Increment</button> 
//       <button onClick={decrement}>Decrement</button>

//       <button onClick={()=>setColor('orange')}>Orange</button>
//       <button onClick={()=>setColor('Blue')}>Blue</button>

//     </>
//   )
// }

// export default App



// import React from 'react'
// import { useState, useEffect } from 'react'

// const App = () => {
//   const [data, setData] = useState([]);

//   const getData = async () => {
//     try {
//       const a = await fetch("https://dummyjson.com/posts");
//       const b = await a.json();
//       console.log(b.posts);
//       setData(b.posts)
//     }
//     catch (error) {
//       console.log(error);
//     }
//   }
//   useEffect(() => {
//     getData();
//   })
//   return (

//     <div>{data.map((each) => (
//       <div key={each.id}>
//         <h1> {each.title}</h1>
//         <p>{each.body}</p>
//         <h3>{each.tags.map((item)=>(
//           <h6>{item}</h6>
//         )
//         )}</h3>
//       </div>

//     ))}
//     <button type="button" class="btn btn-primary">Primary</button>
// <button type="button" class="btn btn-secondary">Secondary</button>
// <button type="button" class="btn btn-success">Success</button>
// <button type="button" class="btn btn-danger">Danger</button>
// <button type="button" class="btn btn-warning">Warning</button>
// <button type="button" class="btn btn-info">Info</button>
// <button type="button" class="btn btn-light">Light</button>
// <button type="button" class="btn btn-dark">Dark</button>

// <button type="button" class="btn btn-link">Link</button>
//     </div>
//   )
// }

// export default App




// import React from 'react'
// import { useState, useEffect } from 'react'

// const App = () => {
//   const [data, setData] = useState([]);

//   const getData = async () => {
//     try {
//       const a = await fetch("https://dummyjson.com/recipes");
//       const b = await a.json();
//       console.log(b.);
//       setData(b.posts)
//     }
//     catch (error) {
//       console.log(error);
//     }
//   }
//   useEffect(() => {
//     getData();
//   })
//   return (

//     <div>{data.map((each) => (
//       <div key={each.id}>
//         <h1> {each.title}</h1>
//         <p>{each.body}</p>
//         <h3>{each.tags.map((item)=>(
//           <h6>{item}</h6>
//         )
//         )}</h3>
//       </div>

//     ))}

//     </div>
//   )
// }

// export default App



// import { BrowserRouter, Routers, Route, Routes } from "react-router-dom";
// import React from "react";
// import home from "./components/home";
// import about from "./components/about";
// import notfound from "./components/notfound";

// const App = () => {
//   return (
//     <div>
//       <BrowserRouter>
//         <Routes>
//           <Route exact path="/home" elements={<home />} />
//           <Route exact path="/about" element={<about />} />
//           <Route exact path="/*" element={<notfound />} />

//         </Routes>

//       </BrowserRouter>
//     </div>
//   )
// }
