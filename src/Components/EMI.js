import { useState } from "react";


export default function EmiCalculator() {
  const [loan, setLoan] = useState("");
  const [rate, setRate] = useState("");
  const [months, setMonths] = useState("");
  const [emi, setEmi] = useState("");

  const calculateEMI = () => {
    
    if (!loan || !rate || !months) {
      alert("Please fill all fields EMI");
      return;
    }

    const P = Number(loan);
    const R = Number(rate) / 12 / 100;
    const N = Number(months);

    const emiValue = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1); //Formula
    setEmi(emiValue.toFixed(2));
  };

  return (
    <div className="emi-container">
      <h2>EMI Calculator</h2>

      <input type="number"  placeholder="Loan Amount"  value={loan} onChange={(e) => setLoan(e.target.value)}/>
      <input type="number" placeholder="Interest Rate (%)" value={rate} onChange={(e) => setRate(e.target.value)}/>
      <input type="number"  placeholder="Tenure (Months)" value={months} onChange={(e) => setMonths(e.target.value)}/>
      <button onClick={calculateEMI}>Calculate EMI</button>
      {emi && (  <div className="emi-result"> Monthly EMI: ₹{emi} </div>)}

    </div>
  );
}
