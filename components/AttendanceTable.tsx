import React, { useState, useMemo } from 'react';
import { AttendanceRecord } from '../types';
import { exportToCsv } from '../utils/csvExporter';

interface AttendanceTableProps {
  records: AttendanceRecord[];
}

const FilterInput: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label: string }> = ({ label, ...props }) => (
    <div>
        <label htmlFor={props.id} className="sr-only">{label}</label>
        <input
            {...props}
            className="w-full bg-gray-700 border border-gray-600 rounded-lg p-2 text-sm text-white placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
        />
    </div>
);


const AttendanceTable: React.FC<AttendanceTableProps> = ({ records }) => {
  const [nameFilter, setNameFilter] = useState('');
  const [idFilter, setIdFilter] = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const filteredRecords = useMemo(() => {
    return records
      .filter(r => r.employeeName.toLowerCase().includes(nameFilter.toLowerCase()))
      .filter(r => r.employeeId.toLowerCase().includes(idFilter.toLowerCase()))
      .filter(r => r.department.toLowerCase().includes(deptFilter.toLowerCase()))
      .filter(r => {
        const recordDate = new Date(r.timestamp);

        if (startDate) {
            // Compare against the start of the selected day
            const filterStartDate = new Date(startDate + 'T00:00:00');
            if (recordDate < filterStartDate) return false;
        }

        if (endDate) {
            // Compare against the end of the selected day
            const filterEndDate = new Date(endDate + 'T23:59:59.999');
            if (recordDate > filterEndDate) return false;
        }

        return true;
      })
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [records, nameFilter, idFilter, deptFilter, startDate, endDate]);
  
  const handleExport = () => {
    exportToCsv(filteredRecords, `relatorio_ponto_${new Date().toISOString().split('T')[0]}`);
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-center text-white">Histórico de Pontos</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 p-4 bg-gray-900/50 rounded-lg">
        <FilterInput label="Filtrar por nome" id="nameFilter" type="text" placeholder="Filtrar por nome..." value={nameFilter} onChange={e => setNameFilter(e.target.value)} />
        <FilterInput label="Filtrar por matrícula" id="idFilter" type="text" placeholder="Filtrar por matrícula..." value={idFilter} onChange={e => setIdFilter(e.target.value)} />
        <FilterInput label="Filtrar por depto" id="deptFilter" type="text" placeholder="Filtrar por depto..." value={deptFilter} onChange={e => setDeptFilter(e.target.value)} />
        <FilterInput label="Data Inicial" id="startDateFilter" type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
        <FilterInput label="Data Final" id="endDateFilter" type="date" value={endDate} onChange={e => setEndDate(e.target.value)} />
      </div>
      
      {filteredRecords.length > 0 && (
          <div className="flex justify-end">
              <button onClick={handleExport} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg text-sm transition-colors">
                  Exportar para CSV
              </button>
          </div>
      )}

      <div className="overflow-x-auto rounded-lg border border-gray-700">
        <table className="min-w-full divide-y divide-gray-700">
          <thead className="bg-gray-700">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Funcionário</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Departamento</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Data e Hora</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Tipo</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Assinatura</th>
            </tr>
          </thead>
          <tbody className="bg-gray-800 divide-y divide-gray-700">
            {filteredRecords.length > 0 ? (
              filteredRecords.map(record => (
                <tr key={record.id} className="hover:bg-gray-700/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-white">{record.employeeName}</div>
                    <div className="text-xs text-gray-400">Matrícula: {record.employeeId}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{record.department}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{new Date(record.timestamp).toLocaleString('pt-BR')}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${record.type === 'Entrada' ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'}`}>
                      {record.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                    {record.signatureData ? 'Sim' : 'Não'}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="text-center py-10 text-gray-400">
                  Nenhum registro encontrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttendanceTable;