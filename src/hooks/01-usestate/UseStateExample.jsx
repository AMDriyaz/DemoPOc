import { useState } from "react"

export default function UseStateExample()
{
    const [isVisible,setIsVisible]= useState(false)
    function handleClick()
    {
        setIsVisible(!isVisible)
    }

    return(
        <div>
            <button onClick={handleClick}>show text</button>
            {isVisible && <p>this is the text that gets toggled!</p>}
        </div>
    )
}