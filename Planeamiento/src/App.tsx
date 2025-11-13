import { useState } from "react";
import { ReportDashboard } from "./components/ReportDashboard";
import { MonthlyReport } from "./components/MonthlyReport";
import { HistoricalView } from "./components/HistoricalView";
import { MarketingGoals } from "./components/MarketingGoals";
import { 
  LayoutDashboard, 
  FileText, 
  BarChart3, 
  Target,
  Menu,
  X
} from "lucide-react";
import { Button } from "./components/ui/button";
import { Toaster } from "./components/ui/sonner";

type View = "dashboard" | "monthly" | "historical" | "goals";

export default function App() {
  const [currentView, setCurrentView] = useState<View>("dashboard");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: "dashboard" as View, label: "Panel de Control", icon: LayoutDashboard },
    { id: "monthly" as View, label: "Registro Mensual", icon: FileText },
    { id: "historical" as View, label: "Vista Histórica", icon: BarChart3 },
    { id: "goals" as View, label: "Metas de Marketing", icon: Target },
  ];

  const renderView = () => {
    switch (currentView) {
      case "dashboard":
        return <ReportDashboard />;
      case "monthly":
        return <MonthlyReport />;
      case "historical":
        return <HistoricalView />;
      case "goals":
        return <MarketingGoals />;
      default:
        return <ReportDashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Toaster position="top-right" />
      
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex md:flex-col w-72 bg-white border-r border-gray-200 shadow-sm">
        <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-purple-600">
          <h1 className="text-2xl text-white">Sistema de Reportes</h1>
          <p className="text-sm text-blue-100">Gestión Clínica</p>
        </div>
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => setCurrentView(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      currentView === item.id
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="p-4 border-t border-gray-200">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>Mes Actual:</strong> Noviembre 2025
            </p>
            <p className="text-xs text-gray-600 mt-1">
              Última actualización: Hoy
            </p>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)} />
          <aside className="fixed left-0 top-0 bottom-0 w-72 bg-white shadow-xl">
            <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-purple-600 flex justify-between items-center">
              <div>
                <h1 className="text-2xl text-white">Sistema de Reportes</h1>
                <p className="text-sm text-blue-100">Gestión Clínica</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setIsMobileMenuOpen(false)} className="text-white hover:bg-white/20">
                <X className="h-5 w-5" />
              </Button>
            </div>
            <nav className="p-4">
              <ul className="space-y-2">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.id}>
                      <button
                        onClick={() => {
                          setCurrentView(item.id);
                          setIsMobileMenuOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                          currentView === item.id
                            ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                        <span>{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 p-4 md:p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex-1 md:flex-none">
              <h2 className="text-xl md:hidden">
                {menuItems.find((item) => item.id === currentView)?.label}
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:block text-right">
                <p className="text-sm">Bienvenido</p>
                <p className="text-xs text-gray-600">Administrador</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center shadow-md">
                <span className="text-white">A</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
          {renderView()}
        </main>
      </div>
    </div>
  );
}
