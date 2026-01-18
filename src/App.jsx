import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import { AuthProvider, useAuth } from "./context/AuthContext"
import ProtectedRoute from "./components/auth/ProtectedRoute"

// pages
import Home from "./pages/Home"
import Create from "./pages/Create"
import Update from "./pages/Update"
import SmoothieDetail from "./pages/Smoothiedetail"
import Signup from "./pages/Signup"
import Login from "./pages/Login"

// Navigation component that uses auth state
function Navigation() {
  const { user, signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
  };

  return (
    <nav>
      <h1>Supa Smoothies</h1>
      <div>
        <Link to="/">Home</Link>
        {user ? (
          <>
            <Link to="/create">Create New Smoothie</Link>
            <button onClick={handleLogout} className="nav-logout-btn">
              Log out
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Log in</Link>
            <Link to="/signup">Sign up</Link>
          </>
        )}
      </div>
    </nav>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Home />} />
          <Route
            path="/create"
            element={
              <ProtectedRoute>
                <Create />
              </ProtectedRoute>
            }
          />
          <Route
            path="/update/:id"
            element={
              <ProtectedRoute>
                <Update />
              </ProtectedRoute>
            }
          />
          <Route path="/smoothies/:id" element={<SmoothieDetail />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
