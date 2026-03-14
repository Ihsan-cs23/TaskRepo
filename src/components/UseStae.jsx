import React from 'react'

import { useState } from 'react';
const UseStae = () => {

    const [count, setCount] = useState(0);
    const Increase = () => {
        setCount("Hello");
        alert("Inrecrease button is clicked");
    }
    const Decrease = () => {
        setCount(count - 1);
        alert("Decrease button is clicked");
    }
    return (
        <>

            <h1> UseStae of Hooks </h1>
            <button onClick={Increase}>Increase</button>
            <span>Count :{count}</span>
            <button onClick={Decrease}>Decrease</button>
        </>
    )
}

export default UseStae
