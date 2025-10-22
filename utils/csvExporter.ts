
import { AttendanceRecord, SignatureType } from '../types';

function formatSignatureForCsv(data: string | null, type: SignatureType): string {
    if (!data) return '';
    if (type === 'drawn') return '[Assinatura Desenhada]';
    if (type === 'typed') return data;
    return '';
}

export function exportToCsv(records: AttendanceRecord[], filename: string): void {
  const headers = [
    'ID do Registro',
    'Nome do Funcionário',
    'Matrícula',
    'Departamento',
    'Data e Hora',
    'Tipo',
    'Assinatura'
  ];

  const csvRows = [headers.join(',')];

  records.forEach(record => {
    const timestamp = new Date(record.timestamp).toLocaleString('pt-BR');
    const signature = formatSignatureForCsv(record.signatureData, record.signatureType);
    const row = [
      `"${record.id}"`,
      `"${record.employeeName}"`,
      `"${record.employeeId}"`,
      `"${record.department}"`,
      `"${timestamp}"`,
      `"${record.type}"`,
      `"${signature}"`
    ];
    csvRows.push(row.join(','));
  });

  const csvString = csvRows.join('\n');
  const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
