import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Database, Activity, Settings, BarChart3 } from 'lucide-react';
import SessionInfo from './components/SessionInfo';
import GlobalStats from './components/GlobalStats';
import SessionActions from './components/SessionActions';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleActionComplete = () => {
    setRefreshTrigger(prev => prev + 1);
    toast.success('Operación completada exitosamente!');
  };

  const sections = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'session', label: 'Información de Sesión', icon: Activity },
    { id: 'actions', label: 'Acciones', icon: Settings },
    { id: 'stats', label: 'Estadísticas', icon: Database },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Database className="h-8 w-8 text-blue-600" />
              <h1 className="ml-3 text-2xl font-bold text-gray-900">
                Blockchain Contract Manager
              </h1>
            </div>
            <div className="text-sm text-gray-500">
              Sistema de Gestión de Contratos Inteligentes
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeSection === section.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <section.icon className="h-4 w-4" />
                <span>{section.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {activeSection === 'dashboard' && (
            <div className="space-y-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h2 className="text-xl font-semibold text-blue-800 mb-4">
                  Bienvenido al Gestor de Contratos Blockchain
                </h2>
                <p className="text-blue-700 mb-4">
                  Esta aplicación te permite gestionar sesiones de contratos inteligentes en la blockchain.
                  Aquí puedes:
                </p>
                <ul className="list-disc list-inside text-blue-700 space-y-2">
                  <li>Iniciar nuevas sesiones con depósitos y precios unitarios</li>
                  <li>Reportar el uso de unidades y calcular costos</li>
                  <li>Agregar depósitos adicionales a sesiones existentes</li>
                  <li>Cerrar o cancelar sesiones y liquidar fondos</li>
                  <li>Verificar si se pueden consumir unidades</li>
                  <li>Monitorear estadísticas globales del contrato</li>
                </ul>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <SessionInfo onRefresh={refreshTrigger} />
                <GlobalStats />
              </div>
            </div>
          )}

          {activeSection === 'session' && (
            <SessionInfo onRefresh={refreshTrigger} />
          )}

          {activeSection === 'actions' && (
            <SessionActions onActionComplete={handleActionComplete} />
          )}

          {activeSection === 'stats' && (
            <GlobalStats />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="text-center text-sm text-gray-500">
            <p>Blockchain Contract Manager - Sistema de Gestión de Contratos Inteligentes</p>
            <p className="mt-1">Desarrollado para interacción con contratos en Ethereum</p>
          </div>
        </div>
      </footer>

      {/* Toast Notifications */}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
}

export default App;
