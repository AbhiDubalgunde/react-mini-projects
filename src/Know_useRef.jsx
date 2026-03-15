import { useRef, useEffect, useState } from "react";

function Know_useRef() {
    
    const inputRef1 = useRef(null);
    const inputRef2 = useRef(null);
    const inputRef3 = useRef(null);

    function handleBtn1() {
        inputRef1.current.focus();
        inputRef1.current.style.backgroundColor ="green"
        inputRef2.current.style.backgroundColor =""
        inputRef3.current.style.backgroundColor =""


    }

    function handleBtn2() {
        inputRef2.current.focus();
        inputRef1.current.style.backgroundColor =""
        inputRef2.current.style.backgroundColor ="green"
        inputRef3.current.style.backgroundColor =""

    }
    
    function handleBtn3() {
        inputRef3.current.focus();
        inputRef1.current.style.backgroundColor =""
        inputRef2.current.style.backgroundColor =""
        inputRef3.current.style.backgroundColor ="green"

    }

    return(
    <>
        <button onClick={handleBtn1}>click it</button>
        {/* <h1>{inputRef1.current}</h1> */}
        
        <input ref={inputRef1} />
        <br />
        <button onClick={handleBtn2}>click it</button>

        <input ref={inputRef2} />
        <br />
        <button onClick={handleBtn3}>click it</button>

        <input ref={inputRef3} />
    </>);
}

export default Know_useRef;