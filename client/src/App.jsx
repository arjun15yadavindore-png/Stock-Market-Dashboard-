import "./App.css";
import { useState } from "react";

import Dashboard from "./pages/Dashboard/Dashboard";
import Portfolio from "./pages/Portfolio/Portfolio";
import Watchlist from "./pages/Watchlist/Watchlist";
import Trading from "./pages/Trading/Trading";
import News from "./pages/News/News";
import Settings from "./pages/Settings/Settings";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const menuItems = [
    { name: "Dashboard", icon: "🏠" },
    { name: "Portfolio", icon: "💼" },
    { name: "Watchlist", icon: "⭐" },
    { name: "Trading", icon: "📈" },
    { name: "News", icon: "📰" },
    { name: "Settings", icon: "⚙️" },
  ];

  const renderPage = () => {
    switch (activePage) {
      case "Dashboard":
        return <Dashboard />;

      case "Portfolio":
        return <Portfolio />;

      case "Watchlist":
        return <Watchlist />;

      case "Trading":
        return <Trading />;

      case "News":
        return <News />;

      case "Settings":
        return <Settings />;

      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="logo">📈 StockPro</div>

        <nav className="nav-menu">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <span>{item.icon}</span>
              <span>{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <p>StockPro Dashboard</p>
          <span>Version 1.0.0</span>
        </div>
      </aside>

      <main className="main-content">{renderPage()}</main>
    </div>
  );
}

export default App;