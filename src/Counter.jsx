import { useState } from "react";

function Counter() {

    const [count, setCount] = useState(0);

    const increaseValue = () => {
        setCount(count+1)
    }
    const decreaseValue = () => {
        setCount(count-1)
    }
    const resetValue = () => {
        setCount(0)
    }

    return(
        <div className="counterContainer">
            <p      className="count-display">{count}</p>
            <button className="counterBtns" onClick={increaseValue}>Increase</button>
            <button className="counterBtns" onClick={decreaseValue}>Decrease</button>
            <button className="counterBtns" onClick={resetValue}>   Reset   </button>
        </div>
    );
}

export default Counter;