import supabase from "../../config/supabaseClient";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const LoginForm = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const {setUser} = useContext(AuthContext)

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      setError(error.message);

    } else {
      setMessage("Login successful!");
      setIsLoggedIn(true);
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      console.log(user);
      // Redirect to home page after a short delay
      setTimeout(() => {
        navigate("/");
      }, 1500);
    }
    setLoading(false);
  };
  return (
    <div className="login-form">
      <form onSubmit={handleLogin}>
        <h2>Login</h2>
        <br />
        {error && <p className="error">{error}</p>}
        {message && <p className="message">{message}</p>}
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          placeholder="example@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          placeholder="Your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
      <br />
      <div className="info">
        <p>Don't you have an account?</p>
        <Link to="/signup">Sign up here</Link>
      </div>
    </div>
  );
};

export default LoginForm;
