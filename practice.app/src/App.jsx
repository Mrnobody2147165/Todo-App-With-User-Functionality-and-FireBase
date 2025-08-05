import { useState, useEffect, useContext, Suspense, lazy } from "react";
import Input from "./Input";
import "./list.css";
import "./App.css";
import { ThemeContext, ThemeUpdater } from "./ThemeContext";
import Fallback from "./fallback";
import Modal from "./Modal";
import { useNavigate } from "react-router-dom";

const List = lazy(() => import("./List"));

function App() {
  const navigate = useNavigate();
  const toggleTheme = ThemeUpdater();
  const darkTheme = useContext(ThemeContext);

  useEffect(() => {
    document.documentElement.setAttribute("darkTheme", darkTheme);
  }, [darkTheme]);

  const ThemeStyles = {
    backgroundColor: darkTheme ? "#242424" : "rgb(217 217 217)",
    color: darkTheme ? "rgb(217 217 217)" : "#242424",
    borderColor: darkTheme ? "rgb(217 217 217)" : "#242424",
  };
  const currentUser = localStorage.getItem("currentUser");
  const local_key = currentUser ? `todos_${currentUser}` : "todos_guest";

  const [arr, setArr] = useState(
    localStorage.getItem(local_key)
      ? JSON.parse(localStorage.getItem(local_key))
      : []
  );

  const [input, setInput] = useState("");
  const [editID, setEditID] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(local_key, JSON.stringify(arr));
  }, [arr, local_key]);

  const handleDelete = (id) => {
    setArr(arr.filter((t) => t.Id !== id));
  };

  const handleLogOut = () => {
   localStorage.removeItem('currentUser');
   navigate('/');

  };

  const handleStatusChange = (id, newStatus) => {
    setArr(
      arr.map((task) =>
        task.Id === id
          ? {
              ...task,
              status: newStatus,
              endDate:
                newStatus === "Completed" ? new Date().toLocaleString() : "",
            }
          : task
      )
    );
  };

  return (
    <div className="wrapper" style={ThemeStyles}>
      <Modal open={isOpen} theme={darkTheme}>
        <h2>Created Using React</h2>
        <h3>Made By """""""""""</h3>
        <button className="close-btn" onClick={() => setIsOpen(false)}>
          Close
        </button>
      </Modal>
      <div className="top-btns">
        <div className="nav-btns-left">
        {darkTheme ? (
          <button className="themechanger" onClick={toggleTheme}>
            ☀️
          </button>
        ) : (
          <button className="themechanger" onClick={toggleTheme}>
            🌑
          </button>
        )}
        <p>Current User: {currentUser ? currentUser : "Guest"}</p>
        </div>
        <div className="nav-btns">
          <button className="about" onClick={() => setIsOpen(true)}>
            About
          </button>
          <button className="logout" onClick={handleLogOut}>Log Out</button>
        </div>
      </div>
      <h1>Todo List</h1>
      <Input
        setInput={setInput}
        setArr={setArr}
        input={input}
        array={arr}
        changeID={setEditID}
        editID={editID}
      />
      <div className="overflow-wrapper">
        <div className="content-wrapper">
          <ul>
            <Suspense fallback={<Fallback />}>
              {arr.map((task) => (
                <List
                  styles={ThemeStyles}
                  editID={setEditID}
                  changeInput={setInput}
                  key={task.Id}
                  startDate={task.Date}
                  task={task}
                  onStatusChange={handleStatusChange}
                  handleChange={() => handleDelete(task.Id)}
                />
              ))}
            </Suspense>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
