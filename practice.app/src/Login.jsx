import React from "react";
import "./Login.css";
import { useContext, useState, useEffect } from "react";
import { ThemeContext, ThemeUpdater } from "./ThemeContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const toggleTheme = ThemeUpdater();
  const darkTheme = useContext(ThemeContext);
  const navigate = useNavigate();
  const [Login, setLogin] = useState([
    { username: "saad", password: "123" },
    { username: "ahmed", password: "1234" },
    { username: "ali", password: "12345" },
    { username: "abdullah", password: "123456" },
  ]);
  const [input, setInput] = useState({ username: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = Login.find((task) => task.username === input.username);

    if (!user) {
      alert("Invalid Username!");
    } else if (user.password !== input.password) {
      alert("Invalid Password!");
    } else {
      alert("Login Sucessfull");
      localStorage.setItem('currentUser' , JSON.stringify(user.username));
      setTimeout(() => {
        navigate("/App.jsx");
      }, 1000);
    }

  };

  const ThemeStyles = {
    backgroundColor: darkTheme ? "#242424" : "rgb(217 217 217)",
    color: darkTheme ? "rgb(217 217 217)" : "#242424",
    borderColor: darkTheme ? "rgb(217 217 217)" : "#242424",
  };

  useEffect(() => {
    document.documentElement.setAttribute("darkTheme", darkTheme);
  }, [darkTheme]);

  return (
    <div className="login-wrapper" style={ThemeStyles}>
      <div className="header">
        <h1>Login</h1>
        {darkTheme ? (
          <button className="themechanger" onClick={toggleTheme}>
            ☀️
          </button>
        ) : (
          <button className="themechanger" onClick={toggleTheme}>
            🌑
          </button>
        )}
      </div>
      <form id="wrapper" onSubmit={handleSubmit}>
        <label>Username:</label>
        <input
        id="username"
          type="text"
          value={input.username}
          onChange={(e) =>
            setInput((prev) => ({ ...prev, username: e.target.value }))
          }
        />
        <label>Password:</label>
        <input
          id="password"
          type="password"
          value={input.password}
          onChange={(e) =>
            setInput((prev) => ({ ...prev, password: e.target.value }))
          }
        />
        <input type="submit" value="LOGIN" id="btn"></input>
      </form>
    </div>
  );
};

export default Login;
