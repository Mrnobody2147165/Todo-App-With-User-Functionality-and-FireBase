import "./list.css";

function List({ task, handleChange, startDate, onStatusChange , changeInput , editID , styles}) {
  
  const handleSelectChange = (e) => {
    const newStatus = e.target.value;
    if (newStatus === "Completed") {
      alert("Task Completed");
    } else if (newStatus === "In progress") {
      alert("The Task is In Progress");
    }
    onStatusChange(task.Id, newStatus);
  };

  return (
    <div className="list-content" style={styles}>
      <div>
        {task.status === 'Completed' && <h2>{task.input} ✅</h2>}
        {task.status === 'In Progress' && <h2>{task.input}</h2>}
        <p>Start Date:{startDate}</p>
        {task.status === "Completed" && <p>EndDate:{task.endDate}</p>}
      </div>
      <div className="buttons">
        <button onClick={() => {handleChange(); setIsOpen(false)}}>Delete</button>
        {task.status === 'In Progress' && <button onClick={() => {changeInput(task.input); editID(task.Id);}}>Edit</button>}
        <select
          onChange={handleSelectChange}
          value={task.status || "In progress"}
        >
          <option value="In Progress">In progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
    </div>
  );
}

export default List;
