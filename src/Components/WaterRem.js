import { useEffect } from "react";

function WaterReminder() {
  useEffect(() => {
    const interval = setInterval(() => {
      alert("Time to drink water! 💧");
    }, 60 * 60 * 1000);   // 1 hour  

    return () => clearInterval(interval);
  }, []);

  return null; 
}

export default WaterReminder;

//   60 seconds
// × 60 minutes
// × 1000 milliseconds
// = 3,600,000 milliseconds
// = 1 hour
