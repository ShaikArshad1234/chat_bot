import {
  LayoutDashboard,
  MessageSquare,
  BarChart3,
  Settings,
} from "lucide-react";

export default function Sidebar() {
  const menuItems = [
    {
      icon: <LayoutDashboard size={18} />,
      label: "Dashboard",
    },
    {
      icon: <MessageSquare size={18} />,
      label: "Reviews",
    },
    {
      icon: <BarChart3 size={18} />,
      label: "Analytics",
    },
    {
      icon: <Settings size={18} />,
      label: "Settings",
    },
  ];

  return (
    <aside className="w-64 bg-white shadow-lg hidden md:block">
      <div className="p-6 border-b">
        <h1 className="text-2xl font-bold text-blue-600">
          Filesure
        </h1>
      </div>

      <nav className="p-4">
        {menuItems.map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-slate-100"
          >
            {item.icon}
            <span>{item.label}</span>
          </div>
        ))}
      </nav>
    </aside>
  );
}