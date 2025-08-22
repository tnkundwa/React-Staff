import React from "react";
import { useState, useEffect } from "react";

function DigitalClock () {
    const [time, setTime] = useState(new Date())
    useEffect(() => {
        setInterval(() => {
            setTime(new Date())
        }, 1000)
    }, [])
    const realTime = () => {
        const hours = time.getHours()
        const minutes = time.getMinutes()
        const seconds = time.getSeconds()

        const meridian = hours > 12 ? "PM" : "AM"
        const realHrs = hours % 12 || 0

        return `${padding(realHrs)} : ${padding(minutes)} : ${padding(seconds)} ${meridian}`
    }

    const padding = (num) => {
        return (num < 10 ? `0` : "") + num
    }

    return(
        <>
        <div className="clock-container">
        <h1 className="clock">{realTime()}</h1>
        </div>
        </>
    );
}
export default DigitalClock