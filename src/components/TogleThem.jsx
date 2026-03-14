import React, { useState } from "react";
import "./TogleThem.css";

function TogleThem() {
    const [theme, setTheme] = useState("light");

    const toggle = () => {
        setTheme(theme === "light" ? "dark" : "light");
    };
    const [click, setClicked] = useState('clicked');
    const handleClick = () => {
        setClicked(click === 'clicked' ? setTimeout(() => {
            setClicked(alert("Time Out"));
        }, 3000) : 'clicked');
    }
    return (
        <div className={theme}>
            <button onClick={toggle}>Toggle Theme</button>
            <button onClick={handleClick}>Click</button>
        </div>
    );
}

export default TogleThem;