import './App.css';
import BatteryChecker from './Components/Battery';
// import BarcodeScanner from './Components/BarcodeScanner';
import BmiCalculator from './Components/BMI';
import BudgetPlanner from './Components/BudgetPlanner';
import DailyPlanner from './Components/DailyPlanner';
import EmiCalculator from './Components/EMI';
// import Filecleaner from './Components/Filecleaner';
import GSTCalculator from './Components/GST';
// import HabitTracker from './Components/HabitTracker';
import IncomeTaxCalculator from './Components/IncomeTax';
import QrGenerator from './Components/QRgenerator';
import AutoStepCounterMobile from './Components/StepsCounter';
import Todolist from './Components/TodoList';
import WaterReminder from './Components/WaterRem';


function App() {

  return (
    <div className="App">
      <EmiCalculator />
      <BmiCalculator />
      <GSTCalculator />
      <QrGenerator />
      <Todolist />
      <IncomeTaxCalculator />
      <WaterReminder />
      <BatteryChecker />
      <AutoStepCounterMobile />
      <DailyPlanner />
      <BudgetPlanner />
      {/* <Filecleaner /> */}
      {/* <HabitTracker /> */}
      {/* <BarcodeScanner /> */}
    </div>
  )
}
export default App;
