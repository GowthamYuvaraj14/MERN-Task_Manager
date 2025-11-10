// first imports & State
import React,{ useState, useEffect } from "react";  //for  state and running code on load
import AddTask from './AddTask'; //Reusable from for adding tasks
import './App.css';

//State holds our list of tasks
function App() {
  const [tasks, setTasks] = useState([]); //initially empty array

  //useEffect runs when the app loads: fetch all tasks from backend
  useEffect(()=>{
    fetch('http://localhost:5000/tasks') //fetch from backend
    .then(res => res.json())
    .then(setTasks) //set tasks to the fetched tasks
    .catch(console.error);
  },[]); //empty dependency array means it runs once on load

  //Fuunction to refresh the list after any change
  const refreshTasks = () =>{
    fetch('http://localhost:5000/tasks')
    .then(res => res.json())
    .then(setTasks)
    .catch(console.error); 
  };

  //mark a task complete
  const completeTask = async (id,isDone) =>{
    await fetch(`http://localhost:5000/tasks/${id}`, {
       method: 'PATCH',
      headers:{'Content-Type': 'application/json'},
    body: JSON.stringify({ complete: isDone})
  });
    refreshTasks(); //after completing a task, refresh the list
    }; 

  const deleteTask = async (id) =>{
    await fetch(`http://localhost:5000/tasks/${id}`, { method: 'DELETE'});
    refreshTasks(); //after deleting a task, refresh the list
    };

    //UI(unordered list of task)
  return (
  <div className="app-container">
    <h1>Task Manager</h1>
    <AddTask onAdd={refreshTasks} />
    <ul className="task-list">
      {tasks.length === 0 ? (
        <li className="task-empty">✨ No tasks yet. Add your first one above!</li>
      ) : (
        tasks.map(task => (
        <li key={task._id} className={`task-item${task.complete ? " completed" : ""}`}>
            <span className="task-text" >{task.text}</span>
            <div className="task-actions">
              {task.complete ? (
                <button className="btn-undone" onClick={() => completeTask(task._id, false)}>Undone</button> 
              ):(
                <button className="btn-done" onClick={() => completeTask(task._id, true)}> Done</button>
              )}
              <button className="btn-delete" onClick={() => deleteTask(task._id)}>Delete</button>
            </div>     
    </li>
        ))
      )}
    </ul>
  
  </div>
);
} 
export default App;


