import { useState } from "react";

export default function GSTCalculator() {

    const [price, setPrice] = useState("");
    const [gst, setGst] = useState("");
    const [totvalue, settotValue] = useState(null);
    const [gstamt,setGstamt] =useState(null);

    const calculateGST = () => {
        if (!price || !gst) {
            alert("Please fill all fields GST");
            return;
        }

        const priceNum = Number(price);
        const gstNum = Number(gst);

        const gstamout = (priceNum * gstNum) / 100;
        const total = priceNum + gstamout;

        setGstamt(gstamout.toFixed(2));
        settotValue(total.toFixed(2));
    }

    return (
        <div className="emi-container">
            <h2>GST Calculator</h2>
            <input type="number" placeholder="Enter price" value={price} onChange={(e) => {console.log(e); setPrice(e.target.value)} } />
            <input type="number" placeholder="Enter GST %" value={gst} onChange={(e) => setGst(e.target.value)} />
            <button onClick={calculateGST}>Calculate GST</button>
           {totvalue &&  ( <div>
                <p>GST Amount: ₹{gstamt}</p>
                <p>Total Price: ₹{totvalue}</p>
            </div> )
           }
        </div>
    )
}
