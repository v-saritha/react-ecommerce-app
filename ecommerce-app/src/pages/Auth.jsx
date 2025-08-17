import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import backgroundImg from "../assets/login.jpeg"; // adjust path

const Auth = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true); // toggle login/register
  const [isForgot, setIsForgot] = useState(false); // toggle forgot password
  const [users, setUsers] = useState([]); // registered users
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [forgotEmail, setForgotEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isForgot) {
      // Forgot password flow
      const userIndex = users.findIndex(u => u.email === forgotEmail);
      if (userIndex === -1) {
        alert("Email not found! Please register first.");
      } else {
        const updatedUsers = [...users];
        updatedUsers[userIndex].password = newPassword;
        setUsers(updatedUsers);
        alert("Password reset successful! Please login.");
        setIsForgot(false);
        setForgotEmail("");
        setNewPassword("");
        setIsLogin(true);
      }
      return;
    }

    if (isLogin) {
      // Login flow
      const user = users.find(
        (u) => u.email === formData.email && u.password === formData.password
      );
      if (user) {
        alert(`Welcome back, ${user.name}!`);
        navigate("/"); // redirect to home
      } else {
        alert("Invalid email or password! Please register first.");
      }
    } else {
      // Register flow
      const exists = users.find((u) => u.email === formData.email);
      if (exists) {
        alert("Email already registered! Please login.");
      } else {
        setUsers([...users, formData]);
        alert("Registration successful! Please login.");
        setIsLogin(true);
        setFormData({ name: "", email: "", password: "" });
      }
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundImage: `url(${backgroundImg})`,
      backgroundSize: "cover",
      backgroundPosition: "center"
    }}>
      <div style={{
        background: "rgba(255, 255, 255, 0.95)",
        padding: "30px",
        borderRadius: "10px",
        width: "350px",
        boxShadow: "0 0 20px rgba(0,0,0,0.3)"
      }}>
        {!isForgot ? (
          <>
            <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
              {isLogin ? "Login" : "Register"}
            </h2>
            {!isLogin && (
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
                style={{ width: "100%", padding: "10px", margin: "5px 0" }}
              />
            )}
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: "10px", margin: "5px 0" }}
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: "10px", margin: "5px 0" }}
            />
            <button
              onClick={handleSubmit}
              style={{
                width: "100%",
                padding: "10px",
                marginTop: "10px",
                background: "#007bff",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              {isLogin ? "Login" : "Register"}
            </button>
            <p style={{ textAlign: "center", marginTop: "10px" }}>
              <span
                onClick={() => setIsForgot(true)}
                style={{ color: "#007bff", cursor: "pointer" }}
              >
                Forgot Password?
              </span>
            </p>
            <p style={{ textAlign: "center", marginTop: "15px" }}>
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <span
                onClick={() => setIsLogin(!isLogin)}
                style={{ color: "#007bff", cursor: "pointer" }}
              >
                {isLogin ? "Register here" : "Login here"}
              </span>
            </p>
          </>
        ) : (
          <>
            <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Reset Password</h2>
            <input
              type="email"
              placeholder="Enter your registered email"
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
              required
              style={{ width: "100%", padding: "10px", margin: "5px 0" }}
            />
            <input
              type="password"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              style={{ width: "100%", padding: "10px", margin: "5px 0" }}
            />
            <button
              onClick={handleSubmit}
              style={{
                width: "100%",
                padding: "10px",
                marginTop: "10px",
                background: "#28a745",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Reset Password
            </button>
            <p style={{ textAlign: "center", marginTop: "15px" }}>
              <span
                onClick={() => setIsForgot(false)}
                style={{ color: "#007bff", cursor: "pointer" }}
              >
                Back to Login
              </span>
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default Auth;
