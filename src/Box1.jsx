import { createContext, useState } from "react";
import Box2 from "./Box2";

export const NameContext = createContext();

function Box1() {
    
    const [name, setName] = useState("Abhishek");

    return(
        <>
        <div className="boxes box1">
            <h1 id="box1">Box1</h1>
            <h3>{`Hey, This is ${name}`}</h3>
            <NameContext.Provider value={name}>
                    <Box2 />
            </NameContext.Provider>

        </div>
        </>
    )
}

export default Box1;