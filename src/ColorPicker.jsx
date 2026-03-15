import './ColorPicker.css';
import { useState } from 'react';

function ColorPicker() {
    const [color, setColor] = useState("yellow");

    function changeColor(event) {
        setColor(event.target.value);
    }

    return( 
    <>
        <div className='totalContent'>
            <h1>Pick Color</h1>

            <div className='colorBox' style={{backgroundColor:color}}>
                <p>Color: {color}</p>
            </div>

            <label htmlFor="picker">Select your color: 
            <input type="color" value={color} name="picker" id="" onChange={changeColor}/>
            </label>
        </div>
    </>);
}

export default ColorPicker;