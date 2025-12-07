import { useState } from "react";

export default function EventHandlingExample() {
    // onchange event
    const [message, setMessage] = useState("")
    const eventHandling = (event) => {
        setMessage(event.target.value)
    }


    return (
        <>
            <h1>event handling example</h1>
            <input type="text" onChange={eventHandling} placeholder="enter the text" />
            <p> {messagec}</p>
        </>

    );

}