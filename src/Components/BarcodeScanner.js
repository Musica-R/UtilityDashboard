// src/BarcodeScanner.js
import React, { useState } from "react";
import BarcodeScanner from "react-qr-barcode-scanner";

const BarcodeScannerComponent = () => {
  const [data, setData] = useState("Not Found");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Barcode/QR Scanner</h2>
      <BarcodeScanner width={300} height={300}
        onUpdate = {(err,result) => {
          if (result) setData(result.text);
          else setData("Not Found");
        }}
      />
      <h3 style={{ marginTop: "20px" }}>Scanned Data: {data}</h3>
    </div>
  );
};

export default BarcodeScannerComponent;

