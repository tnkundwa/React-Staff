import React from "react";
import { useState } from "react";

function ToDoList (){
    const [tasks, setTasks] = useState(["Eat breakfast", "Take a shower", "Walk the dog"])
    const [newTask, setNewTask] = useState("")
    const writting = (e) => {
        setNewTask(e.target.value)
    }
    const newShit = () => {
        if (newTask.trim() !== ""){
            setTasks([...tasks, newTask])
            setNewTask("")
        }
    }
    const remove = (index) => {
        setTasks(tasks.filter((_,i) => i !== index))
    }
    const moveUp = (index) => {
        const improved = [... tasks]
        if (index > 0){
            const hold = improved[index]
            improved[index] = improved[index - 1]
            improved[index - 1] = hold
            setTasks(improved)
        }
    }
    const moveDown = (index) => {
        const improved = [...tasks]
        if (index < tasks.length - 1) {
            const hold = improved[index]
            improved[index] = improved[index + 1]
            improved[index + 1] = hold
            setTasks(improved)
        }
    }

    return(
        <>
        <h1>To Do List</h1>
        <input onChange={writting} type="text" value={newTask} placeholder="Enter something!"/>
        <button onClick={newShit}>Add</button>
        <ul>
            {tasks.map((task, index) => <li key={index}>{task} <button onClick={() => remove(index)}>Delete</button> <button onClick={() => moveUp(index)}>Up</button> <button onClick={() => moveDown(index)}>Down</button></li>)}
        </ul>
        </>

    );
}
export default ToDoList