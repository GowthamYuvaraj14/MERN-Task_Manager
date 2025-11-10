//frontend validation and adding a new task
import React, {useState} from "react";

//AddTask gets a function form parent to refresh the list after adding a task
function AddTask ({ onAdd }){
    const [text, setText] = useState(''); //state to hold input text

 //function to handle form submission
 const handleSubmit = async e => {
    e.preventDefault(); //prevent page reload
    if(!text.trim()) {
        return;//if input is empty or only spaces, do nothing
    }
    await fetch('http://localhost:5000/tasks',{
        method: 'POST',
        headers: {'Content-Type' : 'application/json'},
        body: JSON.stringify({ text, complete: false})
    });
    setText(''); //clear input field or Box
    onAdd(); //tell App.js(parent) to update or refresh the list     
 };
 return (
    <form onSubmit={handleSubmit}>
        <input
        value = {text}
        onChange={e => setText(e.target.value)}
        placeholder=" New task..."
        required
        />
        <button type="submit"> ➕ Add Task</button>
    </form>
 );

}
export default AddTask;
