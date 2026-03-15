import { useState } from "react";
import "./UpdaterFunctions.css";

function updaterFunctions() {
    const [count, setCount] = useState(0);

    function increase() {
        setCount(c => c+1);
        setCount(c => c+1);
    }

    function decrease() {
        setCount(c => c-1);
        setCount(c => c-1);
    }

    function reset() {
        setCount(0);
    }

    return(
    <div className="container">
        <h1>Counter: {count}</h1>
        <button onClick={decrease}>Decrease</button>
        <button onClick={reset}>Reset</button>
        <button onClick={increase}>Increase</button>
    </div>
    );
}

export default updaterFunctions;