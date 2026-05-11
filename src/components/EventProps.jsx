import React from 'react'

function EventProps() {
    const HandleWelcomeUser = (user) => {
        alert(`Hi ${user}`)
    }
    const handleHover = () => {
        alert('Thank You for Hovering Me')
    }
  return (
   <>
   {/*EventProps is a  Parent Component */}

   {/* WelcomeUser Child Component */}

   <WelcomeUser 
   onClick ={() => HandleWelcomeUser('John')}
   onMouseEnter={handleHover}
   />
   
   </>
  )
}
export default EventProps
const handleGreeting =(props) =>{
    console.log("Hello I am Child Function");
    props.onClick;
}
const WelcomeUser =(props) => {
    return(

    <>
    <button onClick={props.onClick}>Click Function</button>
    <button onMouseEnter={props.onMouseEnter}>Mouse Enter Function</button>
    <button onClick={handleGreeting}>Internal Function</button>
    
    </>
    )
}