import Navbar from "./components/Navbar"
import Home from "./components/Home"
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { About } from "./components/About";

function App() {
  return <>
    <BrowserRouter>
      <Navbar></Navbar>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/about" element={<About/>}></Route>
      </Routes>
    </BrowserRouter>
  </>
}

export default App
