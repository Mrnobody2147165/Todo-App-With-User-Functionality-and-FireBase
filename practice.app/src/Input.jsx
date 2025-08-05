import "./Input.css";
import { useContext } from 'react'
import { ThemeContext } from "./ThemeContext";

function Input({ setInput, setArr, input, array,changeID, editID }) {


  const handleChange = (e) => {
    setInput(e.target.value);
    e.preventDefault();
  };

  const handleClick = (e) => {
    e.preventDefault();
    if (array.some((t) => t.input.toLowerCase() === input.toLowerCase())) {
      alert("Task Already Exists");
    } 
    else if(editID !== null){
      setArr(array.map(task => task.Id === editID ? {...task , input} : task));
      changeID(null);
      setInput('');
    }
    else if (input === "") {
      alert("Please enter a task");
    } 
    else {
      const newTask = 
        {
          Id: Math.random(3) * Math.ceil(1) + Math.floor(2) + 1,
          input: input,
          Date:new Date().toLocaleString(),
          status:'In Progress',
          endDate:'',
        };
      setInput('');
      setTimeout(() => {
        setArr((i) => [...i , newTask]);

      }, 2500);
    }
  };

  return (
    <form className="form-wrapper">
      <input type="text" className="task-input" onChange={handleChange} value={input}></input>
      <input
        type="submit"
        className="btn"
        value = {editID !== null ? "Update Task" : "Add Task"}
        onClick={handleClick}
      ></input>
    </form>
  );
}

export default Input;
