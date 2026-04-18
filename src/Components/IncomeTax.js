import { useState } from "react";

function IncomeTaxCalculator() {
    const [income, setIncome] = useState("");
    const [tax, setTax] = useState(0);

    const calculateTax = () => {
        let taxableIncome = Number(income);
        let taxAmount = 0;

        if (taxableIncome <= 300000) {
            taxAmount = 0;
        }
        else if (taxableIncome <= 600000) {
            taxAmount = (taxableIncome - 300000) * 0.05;
        } 
        else if (taxableIncome <= 900000) {
            taxAmount = 300000 * 0.05 + (taxableIncome - 600000) * 0.10;
        } 
        else if (taxableIncome <= 1200000) {
            taxAmount = 300000 * 0.05 + 300000 * 0.10 +(taxableIncome - 900000) * 0.15;
        } 
        else if (taxableIncome <= 1500000) {
            taxAmount = 300000 * 0.05 + 300000 * 0.10 +  300000 * 0.15 + (taxableIncome - 1200000) * 0.20;
        } 
        else {
            taxAmount = 300000 * 0.05 + 300000 * 0.10 + 300000 * 0.15 + 300000 * 0.20 + (taxableIncome - 1500000) * 0.30;
        }

        setTax(taxAmount);
    };

    return (
        <div className="emi-container">
            <h2>Income Tax Estimator</h2>
            <input type="number" placeholder="Enter Annual Income" value={income} onChange={(e) => setIncome(e.target.value)}/>
            <button onClick={calculateTax}>Calculate Tax </button>
            <h3>Estimated Tax: ₹ {tax.toFixed(2)}</h3>
        </div>
    );
}


export default IncomeTaxCalculator;
