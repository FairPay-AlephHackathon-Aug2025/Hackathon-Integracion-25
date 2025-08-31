import React, { useState, useEffect } from 'react';
import { contractAPI } from '../services/api';
import { RefreshCw, TrendingUp, DollarSign, Users, Database } from 'lucide-react';

const GlobalStats = () => {
  const [statsData, setStatsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await contractAPI.getStats();
      setStatsData(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Error al cargar estadísticas');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-center">
          <RefreshCw className="animate-spin h-6 w-6 text-blue-500" />
          <span className="ml-2">Cargando estadísticas...</span>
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
            onClick={fetchStats}
            className="ml-auto bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Estadísticas Globales</h2>
        <button
          onClick={fetchStats}
          className="bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition-colors"
        >
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Total de Sesiones</p>
              <p className="text-3xl font-bold">{statsData.totalSessions}</p>
            </div>
            <Users className="h-8 w-8 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Ganancias Totales</p>
              <p className="text-3xl font-bold">{statsData.totalEarnings} ETH</p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Balance del Contrato</p>
              <p className="text-3xl font-bold">{statsData.contractBalance} ETH</p>
            </div>
            <Database className="h-8 w-8 text-purple-200" />
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="text-lg font-medium text-gray-800 mb-2">Resumen del Sistema</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
          <div>
            <p><span className="font-medium">Sesiones Activas:</span> {statsData.totalSessions} sesiones han sido creadas</p>
          </div>
          <div>
            <p><span className="font-medium">Volumen Total:</span> {statsData.totalEarnings} ETH en ganancias generadas</p>
          </div>
          <div>
            <p><span className="font-medium">Liquidez Actual:</span> {statsData.contractBalance} ETH disponibles en el contrato</p>
          </div>
          <div>
            <p><span className="font-medium">Estado:</span> Sistema operativo y funcionando correctamente</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalStats;
