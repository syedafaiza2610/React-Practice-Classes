import React from 'react'

const EventHandling = () => {
    //Traditional Function 
    // function handleButton() {
    //     alert('Hello this my button')
    // }

    //fat arrow function 
    const handleButton = (event) => {
        console.log(event)
        // console.log(event.type)
        // console.log(event.target)
        alert('Hello this my button')
    }
    const handleWelcomeUser = (user) => {
        console.log(`Hey ${user} Welcome !`)
    }
    return (
        <>
            <button onClick={handleButton}>Click Me</button>
            <button onClick={(event) => handleButton(event)}>Click Me</button>

            {/* Inline Arrow Function */}
            <button onClick={() => alert('Hello I am Inline Function')}>Inline</button>

             <button onClick={() => handleWelcomeUser('John')}>Click Me</button>

        </>
    )
}
export default EventHandling