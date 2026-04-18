import { useState } from "react";


export default function DailyPlanner() {

    const [Planner, setPlanner] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const add = () => {
        if (!title || !description) {
            alert("Please fill all fields in a Daily Planner");
            return;
        }

        setPlanner([
            ...Planner,
            { title: title, description: description, completed: false }
        ]);
        setTitle("");
        setDescription("");
    }

    const del = (index) => {
        setPlanner(Planner.filter((_, i) => i !== index));
    }
 
    const toggle = (index) => {
        const newPlanner =[...Planner];
        newPlanner[index].completed =  !newPlanner[index].completed ;
        setPlanner(newPlanner);
    }

    return (
        <div className="emi-container">
            <h1>Daily Planner</h1>
            <input type="text" placeholder="Enter title" value={title} onChange={(e) => setTitle(e.target.value)} />
            <input type="text" placeholder="Enter Description" value={description} onChange={(e) => setDescription(e.target.value)} />
            <button onClick={add}>Add</button>

            <ul className="todo-list" id="wrap">
                {Planner.map((plan, index) => (
                    <li key={index}>
                        <input type="checkbox" className="checkbox" onChange={() => { toggle(index) }} />
                        <span style={{ textDecoration: plan.completed ? "line-through" : "none", }}>{plan.title}: {plan.description}</span>
                        <button className="btn" onClick={() => { del(index) }} >Delete</button>
                    </li>
                ))}
            </ul>
        </div>


    )
}
