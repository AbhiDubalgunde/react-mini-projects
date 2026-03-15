import { useState } from "react";

function ArrayUpdatationOfObject() {
    
    const [cars, setCars] = useState([]);
    const [carYear, setYear] = useState(new Date().getFullYear());
    const [carName, setName] = useState("");
    const [carColor, setColor] = useState("");
    
    function addNewCar() {
        const newCar = {
            year:carYear,
            name: carName,
            color: carColor,
        }

        setCars(c => [...c, newCar]);

        setYear(new Date().getFullYear())
        setName("")
        setColor("")
    }

    function removeCar(index) {
        setCars(c => c.filter((_, i) => i !== index));
    }

    function handleYear(event) {
        setYear(event.target.value);
    }
    function handleName(event) {
        setName(event.target.value);
    }
    function handleColor(event) {
        setColor(event.target.value);
    }

// returning the logic
    return(
        <div>
            <h3>Cars Stores</h3>

            <ol>
                {cars.map((car,index) =>
                    <li key={index}>
                        {car.name} {car.color} {car.year} 
                        
                        <button 
                            onClick={() => removeCar(index)}
                        >Remove 🚙    
                        </button>
                    </li>
                   
                )}
            </ol>

            <input 
                placeholder="enter car name" 
                type="name" 
                value={carName} 
                onChange={handleName}
            />
            <br />
            <input 
                type="number" 
                value={carYear} 
                onChange={handleYear}
            />
            <br />
            <input 
                placeholder="enter car color" 
                value={carColor} 
                type="text" 
                onChange={handleColor}
            />
            <br />
            <button onClick={addNewCar}>Add car🚗</button>
        </div>
    )
}

export default ArrayUpdatationOfObject;