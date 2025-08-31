import React, { useState } from 'react';
import { contractAPI } from '../services/api';
import { Play, Plus, Activity, X, CheckCircle, Calculator, Eye } from 'lucide-react';

const SessionActions = ({ onActionComplete }) => {
  const [activeTab, setActiveTab] = useState('start');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Form states
  const [startForm, setStartForm] = useState({ unitPrice: '', deposit: '' });
  const [usageForm, setUsageForm] = useState({ units: '' });
  const [depositForm, setDepositForm] = useState({ amount: '' });
  const [calculateForm, setCalculateForm] = useState({ units: '' });
  const [consumeForm, setConsumeForm] = useState({ units: '' });

  // Results states
  const [costResult, setCostResult] = useState(null);
  const [consumeResult, setConsumeResult] = useState(null);

  const handleAction = async (action, data = null) => {
    try {
      setLoading(true);
      setError(null);
      setSuccess(null);

      let response;
      switch (action) {
        case 'start':
          response = await contractAPI.startSession(startForm.unitPrice, startForm.deposit);
          break;
        case 'usage':
          response = await contractAPI.reportUsage(usageForm.units);
          break;
        case 'deposit':
          response = await contractAPI.addDeposit(depositForm.amount);
          break;
        case 'close':
          response = await contractAPI.closeSession();
          break;
        case 'cancel':
          response = await contractAPI.cancelSession();
          break;
        case 'calculate':
          response = await contractAPI.calculateCost(calculateForm.units);
          setCostResult(response.data);
          break;
        case 'consume':
          response = await contractAPI.canConsumeUnits(consumeForm.units);
          setConsumeResult(response.data);
          break;
        default:
          throw new Error('Acción no válida');
      }

      if (action !== 'calculate' && action !== 'consume') {
        setSuccess(`Operación completada exitosamente. Hash: ${response.data.txHash || response.data.result}`);
        if (onActionComplete) onActionComplete();
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Error en la operación');
    } finally {
      setLoading(false);
    }
  };

  const resetForms = () => {
    setStartForm({ unitPrice: '', deposit: '' });
    setUsageForm({ units: '' });
    setDepositForm({ amount: '' });
    setCalculateForm({ units: '' });
    setConsumeForm({ units: '' });
    setCostResult(null);
    setConsumeResult(null);
  };

  const tabs = [
    { id: 'start', label: 'Iniciar Sesión', icon: Play },
    { id: 'usage', label: 'Reportar Uso', icon: Activity },
    { id: 'deposit', label: 'Agregar Depósito', icon: Plus },
    { id: 'close', label: 'Cerrar Sesión', icon: CheckCircle },
    { id: 'cancel', label: 'Cancelar Sesión', icon: X },
    { id: 'calculate', label: 'Calcular Costo', icon: Calculator },
    { id: 'consume', label: 'Verificar Consumo', icon: Eye },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md">
      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8 px-6" aria-label="Tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                resetForms();
              }}
              className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="p-6">
        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="text-red-600">{error}</div>
          </div>
        )}

        {success && (
          <div className="mb-4 bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="text-green-600">{success}</div>
          </div>
        )}

        {/* Start Session Form */}
        {activeTab === 'start' && (
          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-4">Iniciar Nueva Sesión</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Precio Unitario (ETH)
                </label>
                <input
                  type="number"
                  step="0.0001"
                  value={startForm.unitPrice}
                  onChange={(e) => setStartForm({ ...startForm, unitPrice: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="0.001"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Depósito (ETH)
                </label>
                <input
                  type="number"
                  step="0.0001"
                  value={startForm.deposit}
                  onChange={(e) => setStartForm({ ...startForm, deposit: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="0.01"
                />
              </div>
            </div>
            <button
              onClick={() => handleAction('start')}
              disabled={loading || !startForm.unitPrice || !startForm.deposit}
              className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Iniciando...' : 'Iniciar Sesión'}
            </button>
          </div>
        )}

        {/* Report Usage Form */}
        {activeTab === 'usage' && (
          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-4">Reportar Uso de Unidades</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Unidades Consumidas
              </label>
              <input
                type="number"
                value={usageForm.units}
                onChange={(e) => setUsageForm({ units: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="10"
              />
            </div>
            <button
              onClick={() => handleAction('usage')}
              disabled={loading || !usageForm.units}
              className="mt-4 bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Reportando...' : 'Reportar Uso'}
            </button>
          </div>
        )}

        {/* Add Deposit Form */}
        {activeTab === 'deposit' && (
          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-4">Agregar Depósito</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cantidad (ETH)
              </label>
              <input
                type="number"
                step="0.0001"
                value={depositForm.amount}
                onChange={(e) => setDepositForm({ amount: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0.01"
              />
            </div>
            <button
              onClick={() => handleAction('deposit')}
              disabled={loading || !depositForm.amount}
              className="mt-4 bg-purple-500 text-white px-4 py-2 rounded-md hover:bg-purple-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Agregando...' : 'Agregar Depósito'}
            </button>
          </div>
        )}

        {/* Close Session */}
        {activeTab === 'close' && (
          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-4">Cerrar Sesión</h3>
            <p className="text-gray-600 mb-4">
              Esta acción cerrará la sesión actual y liquidará los fondos disponibles.
            </p>
            <button
              onClick={() => handleAction('close')}
              disabled={loading}
              className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Cerrando...' : 'Cerrar Sesión'}
            </button>
          </div>
        )}

        {/* Cancel Session */}
        {activeTab === 'cancel' && (
          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-4">Cancelar Sesión</h3>
            <p className="text-gray-600 mb-4">
              Esta acción cancelará la sesión actual y devolverá todos los fondos.
            </p>
            <button
              onClick={() => handleAction('cancel')}
              disabled={loading}
              className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Cancelando...' : 'Cancelar Sesión'}
            </button>
          </div>
        )}

        {/* Calculate Cost */}
        {activeTab === 'calculate' && (
          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-4">Calcular Costo</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Unidades
              </label>
              <input
                type="number"
                value={calculateForm.units}
                onChange={(e) => setCalculateForm({ units: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="10"
              />
            </div>
            <button
              onClick={() => handleAction('calculate')}
              disabled={loading || !calculateForm.units}
              className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Calculando...' : 'Calcular Costo'}
            </button>

            {costResult && (
              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-medium text-blue-800 mb-2">Resultado del Cálculo:</h4>
                <div className="space-y-1 text-sm">
                  <p><span className="font-medium">Unidades:</span> {costResult.units}</p>
                  <p><span className="font-medium">Costo (Wei):</span> {costResult.costWei}</p>
                  <p><span className="font-medium">Costo (ETH):</span> {costResult.costEth} ETH</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Check Can Consume */}
        {activeTab === 'consume' && (
          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-4">Verificar Si Se Pueden Consumir Unidades</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Unidades
              </label>
              <input
                type="number"
                value={consumeForm.units}
                onChange={(e) => setConsumeForm({ units: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="10"
              />
            </div>
            <button
              onClick={() => handleAction('consume')}
              disabled={loading || !consumeForm.units}
              className="mt-4 bg-indigo-500 text-white px-4 py-2 rounded-md hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Verificando...' : 'Verificar'}
            </button>

            {consumeResult && (
              <div className="mt-4 p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                <h4 className="font-medium text-indigo-800 mb-2">Resultado de la Verificación:</h4>
                <div className="space-y-1 text-sm">
                  <p><span className="font-medium">Unidades:</span> {consumeResult.units}</p>
                  <p><span className="font-medium">Puede Consumir:</span> 
                    <span className={`ml-2 font-bold ${consumeResult.canConsume ? 'text-green-600' : 'text-red-600'}`}>
                      {consumeResult.canConsume ? 'SÍ' : 'NO'}
                    </span>
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SessionActions;
