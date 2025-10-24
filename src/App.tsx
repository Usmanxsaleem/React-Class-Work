// // import { useState } from 'react'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from '/vite.svg'
// import './App.css'
// // import Greeting from './components/Greeting';
// // import Welcome from './components/Welcome'
// // import Message from './components/Message';
// // import UserCard from './components/UserCard';
// // import Button from './components/Button';

// function App(){
//   const showMessage = () =>{
//     alert("hello from parent component");
//   };
//   return(
//       <div>
//         {/* <h2>Passing funcion as Prop</h2>
//         <button onClick={showMessage}/>
//         <Greeting name="Usman"/>
//         <Greeting name="Students"/>
//         <Message text = " Hello from parent component"/>
//         <Welcome/>
//         <UserCard name = "Usman" age = {24} city="Illinoi"/>  */}
         
//       </div>

//   );
// }

// export default App;

// // src/App.tsx
// import { useState } from "react";
// import 'bootstrap/dist/css/bootstrap.min.css';
// import ThemeBox from "./components/Themebox";

// const themes = [
//   { name: "Red", color: "#df2a12ff" },
//   { name: "Yellow", color: "#f1dc1cff" },
//   { name: "Sky Blue", color: "#87ceeb" },
//   { name: "Green", color: "#28a745" }
// ];

// function App() {
//   const [bgColor, setBgColor] = useState("#f8f9fa");

//   return (
//     <div
//       className="d-flex flex-column align-items-center justify-content-center vh-100"
//       style={{ backgroundColor: bgColor, transition: "0.5s" }}
//     >
//       <h2 className="mb-4"> Theme Changer</h2>
//       <div className="d-flex gap-3">
//         {themes.map((theme) => (
//           <ThemeBox
//             key={theme.name}
//             color={theme.color}
//             name={theme.name}
//             onClick={() => setBgColor(theme.color)}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;

// import React from "react";
// import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
// import Home from "./components/Home";
// // import About from "./components/About";
// // import Contact from "./components/Contact";
// import FetchPosts from "./components/FetchPosts";

// function App() {
//   return (
//     <Router>
//       <div style={{ textAlign: "center", padding: "20px" }}>
//         <h2>React Router Example</h2>

//         {/* Navigation Links */}
//         <nav>
//           <Link to="/" style={{ margin: "10px" }}>
//             Home
//           </Link>
//           <Link to="/about" style={{ margin: "10px" }}>
//             About
//           </Link>
//           <Link to="/contact" style={{ margin: "10px" }}>
//             Contact
//           </Link>
//         </nav>

//         {/* Routes */}
//         <Routes>
//           <Route path="/" element={<Home />} />
//           {/* <Route path="/about" element={<About />} />
//           <Route path="/contact" element={<Contact />} /> */}
//         </Routes>

        
//         <Route path="/posts" element={<FetchPosts />} />
//       </div>
//     </Router>
//   );
// }

// export default App;
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import FetchPosts from "./components/FetchPosts"; // Import your component

function App() {
  return (
    <Router>
      <div className="container mt-4 text-center">
        <h1>React API Fetch Example </h1>
        <nav>
          <Link to="/" className="btn btn-outline-primary m-2">
            Home
          </Link>
          <Link to="/posts" className="btn btn-outline-success m-2">
            View Posts
          </Link>
        </nav>
        <Routes>
          <Route
            path="/"
            element={<h3>Welcome! Click "View Posts" to fetch API data.</h3>}
          />
          <Route path="/posts" element={<FetchPosts />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;