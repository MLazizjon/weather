import { useState } from "react";
import Header from "./components/header/Header";
import Sidebar from "./components/sidebar/SideBar";
import Weather from "./pages/utils/weather";
import "./App.css";

function App() {
  const [city, setCity] = useState("Samarqand");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app">
      <Sidebar setCity={setCity} open={sidebarOpen} close={() => setSidebarOpen(false)} />
      <Header setCity={setCity} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} /> {/* toggle yuborildi */}

      <div className="main">
        <Weather city={city} />
      </div>
    </div>
  );
}

export default App;
