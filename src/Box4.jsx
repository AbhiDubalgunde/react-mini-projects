import { useContext } from "react";
import { NameContext } from "./Box1";

function Box4() {
    const name = useContext(NameContext);
    return(
    <div className="boxes box4">
            <h1>Box4</h1>
            <h5>{`Bye, ${name} has gone.!`}</h5>
    </div>
    );
}

export default Box4;