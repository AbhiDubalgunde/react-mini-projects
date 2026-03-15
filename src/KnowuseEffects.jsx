import { useState, useEffect } from "react";

function KnowuseEffects() {
   
    const [width, setWidth] = useState(window.innerWidth);
    const [height, setHeight] = useState(window.innerHeight);
    // const [count, setCount] = useState(0)
    // const [color, setColor] = useState("yellow");

    // useEffect(() => {
    //     document.title = `My app is counting: ${count} ${color}`;
    // }, [count])

    // function addCount() {
    //     setCount(c => c+1);
    // }

    // function subtractCount() {
    //     setCount(c => c-1);
    // }

    // function changeColor() {
    //     setColor(c => c === "yellow" ? "white" : "yellow");
    // }

    useEffect(() => {
        window.addEventListener("resize", handleWidth);
                console.log(window.innerWidth);

                return(
                    () =>{
                    window.removeEventListener("resize", handleWidth);
                    console.log(window.innerWidth);
                    }
                )
    }, [])

    useEffect(() => {
        document.title = `My App ${width} & ${height}`
    }, [width] [height])
    
    function handleWidth() {
        setWidth(window.innerWidth);
        setHeight(window.innerHeight)

    }

    return(
    <>
    <p onClick={handleWidth}>window innerWidth : {width}</p>
    <p onClick={handleWidth}>window innerHeight : {height}</p>

        {/* <p style={{color: color}}>Count: {count}</p>

        <button onClick={addCount}>Add</button>
        <button onClick={subtractCount}>Subtract</button>
        <br />
        <button onClick={changeColor}>Change Color</button> */}
    </>
    )
}

export default KnowuseEffects;