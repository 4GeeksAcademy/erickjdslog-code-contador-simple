import React, { useState, useEffect } from "react";
import "../../styles/index.css";

const SimpleCounter = () => {
    const [count, setCount] = useState(0);
    useEffect(() => {
        console.log("useEffect runs");
        const interval = setInterval(() => {
            setCount((prevCount) => prevCount + 1);
        }, 1000);
        return () => clearInterval(interval);

    }, []);


    const formattedCount = count.toString().padStart(6, "0");

    return (
        <div className="counter-container">

            <div className="digit icon">
                <i className="far fa-clock"></i>
            </div>

            <div className="digit">{formattedCount[0]}</div>
            <div className="digit">{formattedCount[1]}</div>
            <div className="digit">{formattedCount[2]}</div>
            <div className="digit">{formattedCount[3]}</div>
            <div className="digit">{formattedCount[4]}</div>
            <div className="digit">{formattedCount[5]}</div>
        </div>
    );
};


export default SimpleCounter;