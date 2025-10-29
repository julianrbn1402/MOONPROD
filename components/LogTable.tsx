import React from 'react';
import { LogEntry } from '../types';

interface LogTableProps {
  data: LogEntry[];
}

const LogTable: React.FC<LogTableProps> = ({ data }) => {
  const handleExport = () => {
    if (data.length === 0) return;

    const headers = [
      "Date Time", "Pit Location", "Unit Loader", "Distance (KM)", "Actual HD (Unit)", 
      "Loading Time (Min)", "Travel Time (Min)", "Plan Speed (KM/H)", "Actual Speed (KM/H)", 
      "CT Plan (Min)", "CT Actual (Min)", "Kebutuhan HD (Unit)", "Jumlah Ritasi", "Match Factor (Mikro)",
      "Prodty Loader (bcm/jam)", "Prodty Hauler (bcm/jam)", "Plan Prodty Loader (bcm/jam)", "Plan Prodty Hauler (bcm/jam)"
    ];

    const formatValue = (value: number | null) => value !== null ? value.toFixed(2) : 'N/A';
    
    const rows = data.map(row => [
      `"${new Date(row.dateTime).toLocaleString()}"`,
      row.pitLocation,
      row.unitLoader,
      row.distance,
      row.actualHD,
      row.loadingTime,
      row.travelTime,
      formatValue(row.planSpeed),
      formatValue(row.actualSpeed),
      formatValue(row.ctPlan),
      formatValue(row.ctActual),
      formatValue(row.kebutuhanHD),
      formatValue(row.jumlahRitasi),
      formatValue(row.matchFactor),
      formatValue(row.prodtyLoader),
      formatValue(row.prodtyHauler),
      formatValue(row.planProdtyLoader),
      formatValue(row.planProdtyHauler)
    ].join(','));

    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `sipintar_log_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (data.length === 0) {
    return null;
  }

  return (
    <div className="mt-10 bg-yellow-100 p-6 sm:p-8 rounded-lg shadow-2xl shadow-yellow-300/50 fade-in-up" style={{ animationDelay: '0.2s' }}>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-stone-800">Logged Data</h2>
        <button
          onClick={handleExport}
          className="text-white bg-stone-700 hover:bg-stone-800 focus:ring-4 focus:outline-none focus:ring-stone-400 font-bold rounded-lg text-sm px-5 py-2.5 text-center transition-all duration-200 hover:scale-105"
        >
          Download as Excel (.csv)
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-stone-700">
          <thead className="text-xs text-stone-600 uppercase bg-yellow-200">
            <tr>
              <th scope="col" className="px-4 py-3">Waktu</th>
              <th scope="col" className="px-4 py-3">Pit</th>
              <th scope="col" className="px-4 py-3">Loader</th>
              <th scope="col" className="px-4 py-3">Jarak</th>
              <th scope="col" className="px-4 py-3">Actual HD</th>
              <th scope="col" className="px-4 py-3">CT Actual</th>
              <th scope="col" className="px-4 py-3">Prodty Loader</th>
              <th scope="col" className="px-4 py-3">Prodty Hauler</th>
            </tr>
          </thead>
          <tbody>
            {data.map((log) => (
              <tr key={log.id} className="border-b border-yellow-200 hover:bg-yellow-200">
                <td className="px-4 py-4">{new Date(log.dateTime).toLocaleTimeString()}</td>
                <td className="px-4 py-4">{log.pitLocation}</td>
                <td className="px-4 py-4">{log.unitLoader}</td>
                <td className="px-4 py-4">{log.distance} km</td>
                <td className="px-4 py-4">{log.actualHD}</td>
                <td className="px-4 py-4">{log.ctActual?.toFixed(2) ?? 'N/A'}</td>
                <td className="px-4 py-4">{log.prodtyLoader?.toFixed(2) ?? 'N/A'}</td>
                <td className="px-4 py-4">{log.prodtyHauler?.toFixed(2) ?? 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LogTable;