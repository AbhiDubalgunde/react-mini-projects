import { useState } from "react";
import "./ToDoList.css"

function ToDoList() {
    
    const [tasks, setTasks] = useState(["Go to gym", "Go to swim"]);
    const [newTasks, setNewTasks] = useState("");
    
    function handleInputChnages(event) {
        setNewTasks(event.target.value);
    }

    function addTaskHandler() {
        if (newTasks.trim() !== "") {
            setTasks([...tasks, newTasks]);
            setNewTasks("");
        }
    }

    function removeTaskHandler(index) {
        const updateAfterDelete = 
            tasks.filter((_,i) => 
                i !== index //0 !== 1 (0 is not equals to index 1: true--display this if false skip it)
        );

        setTasks(updateAfterDelete);
    }

    function moveTaskUpside(index) {
        if (index === 0) {
            return //retun nothing if index is 0 and close the function
        }

        const newUpdate = [...tasks];

        [newUpdate[index], newUpdate[index-1]] = [newUpdate[index -1], newUpdate[index]];

        setTasks(newUpdate);
    }

    function moveTaskDownside(index) {
        if (index === tasks.length-1) {
            return;
        }

        const newUpdate = [...tasks];

        [newUpdate[index], newUpdate[index+1]] = [newUpdate[index +1], newUpdate[index]];

        setTasks(newUpdate);
    }

    return(<>
    <div id="to-do-list">
        <h3 id="headingToDo">To-Do-List</h3>

        <ol>
            <input 
                type="text" 
                value={newTasks}
                onChange={handleInputChnages} 
                placeholder="Enter the task..."
            />
            <button id="add-task-btn" onClick={addTaskHandler}>Add</button>

            {tasks.map((task, index) =>
               <li key={index}>
                    {task}

                    <button 
                        onClick={() => 
                            removeTaskHandler(index)}>
                        Delete
                    </button>

                    <button 
                        onClick={() => moveTaskUpside(index)}>
                        Move Up
                    </button>

                    <button 
                        onClick={() => moveTaskDownside(index)}>
                        Move Down
                    </button>
               </li>
            )}
        </ol>
    </div>
    </>);
}

export default ToDoList;