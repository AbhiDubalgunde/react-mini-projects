import { useState } from "react";

function Example() {
    
    const [isOn, isSetOn] = useState(false);
    

    return(
    <>
        <p>
            {isOn ? "ON" : "OFF"}
        </p>

        <button onClick={() => isSetOn(!isOn)}> toggle</button>
    </>
    );
}

export default Example;