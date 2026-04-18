import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

export default function QrGenerator() {
  const [value, setValue] = useState("");

  return (
    <div  className="emi-container">
      <h2>QR Code Generator</h2>
      <input type="text" placeholder="Enter text"  value={value} onChange={(e) => setValue(e.target.value)}/>
      <div>{value && <QRCodeCanvas value={value} size={200} />} </div>
    </div>
  );
}
