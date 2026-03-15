import { useState } from "react";
import "./ObjectUpdater.css"

function objectUpdater() {
    
    const [car, setCar] = useState({
        name:"Tesla",
        year:2026,
        model:"new",
    });

    function changeName(event) {
        setCar(c =>({...c,name:event.target.value}));
    }

    function changeYear(event) {
        setCar(c =>({...c, year:event.target.value}));
    }

    function changeModel(event) {
        setCar(c =>({...c, model:event.target.value}));
    }


    return(
    <>
        <p>Your car name is {car.name} , it is {car.model} model and the year is {car.year}</p>

        <input type="name" value={car.name} onChange={changeName}/><br />
        <input type="text" value={car.model} onChange={changeModel}/><br />
        <input type="number" value={car.year} onChange={changeYear}/>
    </>
    );
}

export default objectUpdater;