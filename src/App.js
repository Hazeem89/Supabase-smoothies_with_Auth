import { BrowserRouter, Routes, Route, Link } from "react-router-dom"

// pages
import Home from "./pages/Home"
import Create from "./pages/Create"
import Update from "./pages/Update"
import SmoothieDetail from "./pages/Smoothiedetail"

function App() {
  return (
    <BrowserRouter>
      <nav>
        <h1>Supa Smoothies</h1>
        <div>
          <Link to="/create">Create New Smoothie</Link>
          <Link to="/">Home</Link>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Create />} />
        <Route path="/update/:id" element={<Update />} />
        <Route path="/smoothies/:id" element={<SmoothieDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
