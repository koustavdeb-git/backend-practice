
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { setActiveMenu } from "../../features/ui/uiSlice";
import { NavLink } from "react-router-dom";

const menuItems = [
  { id: "dashboard", label: "Dashboard", path: "/dashboard", icon: "🏠" },
  { id: "portal", label: "Portal", path: "/portal", icon: "🌐" },
  { id: "form", label: "Forms", path: "/form", icon: "📝" },
];

const Sidebar = () => {
  const dispatch = useAppDispatch();

  const isSidebarOpen = useAppSelector(
    (state) => state.ui.isSidebarOpen
  );

  const activeMenu = useAppSelector(
    (state) => state.ui.activeMenu
  );

  return (
    <aside
      className={`min-h-screen bg-slate-900 text-white transition-all duration-300 ${
        isSidebarOpen ? "w-64" : "w-20"
      }`}
    >
      <div className="p-5 border-b border-slate-700">
        {isSidebarOpen ? (
          <h2 className="text-xl font-bold">Employee Portal</h2>
        ) : (
          <h2 className="text-xl font-bold">EP</h2>
        )}
      </div>

      <nav className="p-3 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            onClick={() => dispatch(setActiveMenu(item.id))}
            className={`flex items-center gap-3 rounded-lg p-3 transition-colors ${
              activeMenu === item.id
                ? "bg-blue-600 text-white"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            <span>{item.icon}</span>

            {isSidebarOpen && (
              <span>{item.label}</span>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
