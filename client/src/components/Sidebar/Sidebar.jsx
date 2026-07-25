import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/", icon: "🏠" },
    { name: "Portfolio", path: "/portfolio", icon: "💼" },
    { name: "Watchlist", path: "/watchlist", icon: "❤️" },
    { name: "Trading", path: "/trading", icon: "💹" },
    { name: "News", path: "/news", icon: "📰" },
    { name: "Settings", path: "/settings", icon: "⚙️" },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-slate-900 p-6 text-white">
      <h1 className="text-2xl font-bold text-blue-500">
        📈 StockPro
      </h1>

      <nav className="mt-10 space-y-3">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            <span>{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;