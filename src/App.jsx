import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Drivers from "./pages/Drivers";
import DriverDetail from "./pages/DriverDetail";
import Constructors from "./pages/Constructors";
import ConstructorDetail from "./pages/ConstructorDetail";
import Calendar from "./pages/Calendar";
import RaceDetail from "./pages/RaceDetail";

function App() {
  return (
    <div className="min-h-screen bg-slate-200">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/drivers" element={<Drivers />} />
          <Route path="/drivers/:driverId" element={<DriverDetail />} />
          <Route path="/constructors" element={<Constructors />} />
          <Route
            path="/constructors/:constructorId"
            element={<ConstructorDetail />}
          />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/calendar/:round" element={<RaceDetail />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
