import { useState } from "react"

export default function StateExample() {
    const[count,setCount] = useState(0)
    const handleClick = () =>{
        setCount(count+1);
    }
    return <>
    <h1>state exmple</h1>
    <h5>counter {count}</h5>
    <button className="bg-color" onClick={handleClick}>click</button>
    </>
    
}