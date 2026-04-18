import { useEffect, useState } from "react";

const BatteryChecker = () => {
    const [battery, setBattery] = useState(null);

    useEffect(() => {
        if (!navigator.getBattery) {
            alert("Battery API not supported in this browser"); //Battery Status API - Check battery level and charging status (navigator.getBattery())
            return;
        }

        console.log(navigator.getBattery());

        navigator.getBattery().then((bat) => {

            console.log(bat);

            const updateBattery = () => {
                setBattery({
                    level: Math.round(bat.level * 100),
                    charging: bat.charging,
                    chargingTime: bat.chargingTime,
                    dischargingTime: bat.dischargingTime,
                });
            };

            updateBattery();

            bat.addEventListener("levelchange", updateBattery);
            bat.addEventListener("chargingchange", updateBattery);

            return () => {
                bat.removeEventListener("levelchange", updateBattery);
                bat.removeEventListener("chargingchange", updateBattery);
            };

        });
        
    },[]);

    if (!battery) return <h3>Loading battery info...</h3>;

    return (
        <div className="card">
            <h2 >🔋 Battery Status</h2>
            <p><strong>Level:</strong> {battery.level}%</p>
            <p><strong>Status:</strong> {battery.charging ? "Charging ⚡" : "Not Charging"}</p>
            <p>
                <strong>Estimated Health:</strong>{" "}
                {battery.level > 80 ? "Good 🟢" : battery.level > 40 ? "Average 🟠" : "Low 🔴"}
            </p>
        </div>
    );
};

export default BatteryChecker;
