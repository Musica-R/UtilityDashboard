import React, { useState, useEffect } from "react";

function AutoStepCounterMobile() {
  const [steps, setSteps] = useState(0);
  const [lastPeak, setLastPeak] = useState(0);

  useEffect(() => {
    const handleMotion = (event) => {
      const acc = event.accelerationIncludingGravity;
      if (!acc) return;

      const magnitude = Math.sqrt(acc.x**2 + acc.y**2 + acc.z**2);

      if (magnitude > 15 && Date.now() - lastPeak > 500) {
        setSteps(prev => prev + 1);
        setLastPeak(Date.now());
      }
    };

    // Request permission on iOS
    if (typeof DeviceMotionEvent.requestPermission === 'function') {
      DeviceMotionEvent.requestPermission()
        .then(response => {
          if (response === 'granted') {
            window.addEventListener("devicemotion", handleMotion);
          }
        })
        .catch(console.error);
    } else {
      // Android or other browsers
      window.addEventListener("devicemotion", handleMotion);
    }

    return () => {
      window.removeEventListener("devicemotion", handleMotion);
    };
  }, [lastPeak]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🚶 Auto Step Counter</h1>
      <h2>{steps} steps</h2>
      <p>Walk with your phone to count steps</p>
    </div>
  );
}

export default AutoStepCounterMobile;
