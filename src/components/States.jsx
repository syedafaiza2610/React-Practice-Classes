import React, { useState } from "react";

 function CounterApp() {
    const [count, setCount] = useState(0);
    const [running, setRunning] = useState(true);
    const increase = () => {
            setCount(() => count + 1);      
    };
    const decrease = () => {
        if(count == 0 ){
            setRunning(() => false)
        }else{ setCount(() => count - 1);
        }
    };
    const restartCounter = () => {
        setRunning(true);
        setCount(0);
    };
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-100">

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center w-80">

                <h1 className="text-4xl font-bold mb-6 text-blue-600">
                    Counter: {count}
                </h1>

                <div className="flex flex-wrap gap-3 justify-center">

                    <button
                        onClick={increase}
                        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
                    >
                        Increment
                    </button>

                    <button
                        onClick={decrease}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                    >
                        Decrement
                    </button>

                    <button
                        onClick={restartCounter}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
                    >
                        Restart
                    </button>

                </div>
            </div>
        </div>
    );
}

export default CounterApp;
// import React, { useState } from 'react'

// const States = () => {
//     let [count , setCount] = useState(0);
//     const handleButtonClick = () =>{
//         setCount(() =>  count + 1)
//     }
//     return (
//         <>
//             <h1>{count}</h1>
//             <button onClick={handleButtonClick}> Increament </button>
//         </>

//     )
// }

// export default States