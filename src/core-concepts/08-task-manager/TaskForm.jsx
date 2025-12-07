import { useState } from "react"

export default function TaskForm(addTask)
{
    const [value,setValue]= useState("");
    const handleSubmit =(event)=>{
        event.preventDefault()
        if (value.trim()) {
            console.log("form submitted",value)
            addTask(value);
            setValue("")
            
        }
        

    }
    return(
        
        <>
        <form action="" onSubmit={handleSubmit}>
            <div className="add-task-action">
                <input 
                   type="text" 
                   value={value}
                   onChange={(e)=>{setValue(e.target.value)}}
                   placeholder="add tasks..." 
                   />
                <button type="submit" className="add-task-btn"> add </button>
            </div>
            
        </form>
        </>

    );
}