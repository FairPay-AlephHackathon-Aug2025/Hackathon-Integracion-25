import React, { useState, useEffect } from 'react';
import { contractAPI } from '../services/api';
import { RefreshCw, User, Clock, DollarSign, Activity, Wallet } from 'lucide-react';

const SessionInfo = ({ onRefresh }) => {
  const [sessionData, setSessionData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSessionInfo = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await contractAPI.getSession();
      setSessionData(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Error al cargar información de sesión');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessionInfo();
  }, []);

  useEffect(() => {
    if (onRefresh) {
      fetchSessionInfo();
    }
  }, [onRefresh]);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-center">
          <RefreshCw className="animate-spin h-6 w-6 text-blue-500" />
          <span className="ml-2">Cargando información de sesión...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-center">
          <div className="text-red-600">
            <span className="font-medium">Error:</span> {error}
          </div>
          <button
            onClick={fetchSessionInfo}
            className="ml-auto bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  if (!sessionData) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="text-yellow-800">
          No hay sesión activa. Inicia una nueva sesión para comenzar.
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Información de Sesión</h2>
        <button
          onClick={fetchSessionInfo}
          className="bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition-colors"
        >
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
          <User className="h-5 w-5 text-blue-500" />
          <div>
            <p className="text-sm text-gray-600">Usuario</p>
            <p className="font-medium text-gray-800 truncate">{sessionData.user}</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
          <Activity className="h-5 w-5 text-green-500" />
          <div>
            <p className="text-sm text-gray-600">Estado</p>
            <p className={`font-medium ${sessionData.isActive ? 'text-green-600' : 'text-red-600'}`}>
              {sessionData.isActive ? 'Activa' : 'Inactiva'}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
          <Wallet className="h-5 w-5 text-purple-500" />
          <div>
            <p className="text-sm text-gray-600">Depósito</p>
            <p className="font-medium text-gray-800">{sessionData.deposit} ETH</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
          <DollarSign className="h-5 w-5 text-yellow-500" />
          <div>
            <p className="text-sm text-gray-600">Precio Unitario</p>
            <p className="font-medium text-gray-800">{sessionData.unitPrice} ETH</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
          <Activity className="h-5 w-5 text-indigo-500" />
          <div>
            <p className="text-sm text-gray-600">Unidades Consumidas</p>
            <p className="font-medium text-gray-800">{sessionData.unitsConsumed}</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
          <DollarSign className="h-5 w-5 text-red-500" />
          <div>
            <p className="text-sm text-gray-600">Costo Total</p>
            <p className="font-medium text-gray-800">{sessionData.totalCost} ETH</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
          <Wallet className="h-5 w-5 text-green-500" />
          <div>
            <p className="text-sm text-gray-600">Reembolso Disponible</p>
            <p className="font-medium text-gray-800">{sessionData.availableRefund} ETH</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
          <Clock className="h-5 w-5 text-gray-500" />
          <div>
            <p className="text-sm text-gray-600">Inicio de Sesión</p>
            <p className="font-medium text-gray-800">
              {new Date(sessionData.startTime).toLocaleString('es-AR')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SessionInfo;
