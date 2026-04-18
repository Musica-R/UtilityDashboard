import { useState } from "react";

export default function BmiCalculator() {

    const [height, setHeight] = useState("");
    const [weight, setWeight] = useState("");
    const [bmi, setBmi] = useState(null);
    const [status, setStatus] = useState("");

    const calculateBMI = () => {

        if (!height || !weight) {
            alert("Please fill all fields BMI");
            return;
        }

        const heightInMeters = height / 100; // cm → m
        const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(2); // weight / height(m^2)
        setBmi(bmiValue);

        if (bmiValue < 18.5) setStatus("Underweight");
        else if (bmiValue >= 18.5 && bmiValue <= 24.9) setStatus("Normal");
        else if (bmiValue >= 25 && bmiValue <= 29.9) setStatus("Overweight");
        else setStatus("Obese");
    }



    return (
        <div className="emi-container">
            <h2>BMI Calculator</h2>
            <input type="number" placeholder="Height (cm)" value={height} onChange={(e) => setHeight(e.target.value)} />
            <input type="number" placeholder="Weight (kg)" value={weight} onChange={(e) => setWeight(e.target.value)} />
            <button onClick={calculateBMI}>Calculate BMI</button>
            {bmi && (<div className="bmi-result"> <h3>Your BMI: {bmi} </h3>  <p>Status: <span>{status}</span></p></div>)}
        </div>
    )
}
