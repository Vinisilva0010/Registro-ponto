import React, { useState, useMemo, useCallback } from 'react';
import { AttendanceRecord, AttendanceType, SignatureType } from '../types';
import SignaturePad from './SignaturePad';
import ConfirmationDialog from './ConfirmationDialog';

interface AttendanceFormProps {
  records: AttendanceRecord[];
  addRecord: (record: Omit<AttendanceRecord, 'id'>) => void;
}

const InputField: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label: string }> = ({ label, ...props }) => (
    <div>
        <label htmlFor={props.id} className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
        <input
            {...props}
            className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-lg text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
        />
    </div>
);

const AttendanceForm: React.FC<AttendanceFormProps> = ({ records, addRecord }) => {
  const [employeeName, setEmployeeName] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [department, setDepartment] = useState('');
  const [signatureData, setSignatureData] = useState<string | null>(null);
  const [signatureType, setSignatureType] = useState<SignatureType>(null);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [signaturePadKey, setSignaturePadKey] = useState(0);

  // State for confirmation dialog
  const [isConfirming, setIsConfirming] = useState(false);
  const [pendingRecord, setPendingRecord] = useState<Omit<AttendanceRecord, 'id'> | null>(null);

  const nextActionType = useMemo(() => {
    if (!employeeId) return null;
    const lastRecord = records
      .filter(r => r.employeeId === employeeId)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())[0];

    return !lastRecord || lastRecord.type === AttendanceType.CLOCK_OUT
      ? AttendanceType.CLOCK_IN
      : AttendanceType.CLOCK_OUT;
  }, [employeeId, records]);

  const handleSignatureChange = useCallback((data: string | null, type: SignatureType) => {
    setSignatureData(data);
    setSignatureType(type);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!employeeName || !employeeId || !department) {
      setError('Por favor, preencha todos os campos obrigatórios.');
      return;
    }
    if (!nextActionType) {
        setError('Não foi possível determinar a ação. Verifique a matrícula.');
        return;
    }
    
    const recordToConfirm = {
      employeeName,
      employeeId,
      department,
      timestamp: new Date().toISOString(),
      type: nextActionType,
      signatureData,
      signatureType,
    };

    setPendingRecord(recordToConfirm);
    setIsConfirming(true);
  };

  const handleConfirmSubmit = () => {
    if (!pendingRecord) return;

    addRecord(pendingRecord);

    setSuccessMessage(`Ponto de ${pendingRecord.type} registrado com sucesso!`);
    
    // Reset form
    setEmployeeName('');
    setEmployeeId('');
    setDepartment('');
    setSignatureData(null);
    setSignatureType(null);
    setSignaturePadKey(k => k + 1); // Force SignaturePad to re-mount and clear
    
    setIsConfirming(false);
    setPendingRecord(null);

    // Clear success message after a few seconds
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  const handleCancelSubmit = () => {
    setIsConfirming(false);
    setPendingRecord(null);
  };

  const actionText = nextActionType === AttendanceType.CLOCK_IN ? "Entrada" : "Saída";

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-6">
        <h2 className="text-3xl font-bold text-center text-white">Registrar Ponto</h2>
        {error && <p className="text-center text-red-400 bg-red-900/50 p-3 rounded-lg">{error}</p>}
        {successMessage && <p className="text-center text-green-400 bg-green-900/50 p-3 rounded-lg">{successMessage}</p>}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField label="Nome Completo" id="employeeName" type="text" value={employeeName} onChange={e => setEmployeeName(e.target.value)} required />
          <InputField label="Matrícula" id="employeeId" type="text" value={employeeId} onChange={e => setEmployeeId(e.target.value)} required />
        </div>
        <InputField label="Departamento" id="department" type="text" value={department} onChange={e => setDepartment(e.target.value)} required />
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Assinatura (Opcional)</label>
          <SignaturePad key={signaturePadKey} onSignatureChange={handleSignatureChange} />
        </div>

        <div className="pt-4">
          <button 
              type="submit" 
              disabled={!employeeId || !employeeName || !department}
              className="w-full text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-600 disabled:cursor-not-allowed focus:ring-4 focus:outline-none focus:ring-indigo-500 font-bold rounded-lg text-xl px-5 py-4 text-center transition-all duration-300 ease-in-out transform hover:scale-105"
          >
              {nextActionType ? `Registrar ${actionText}` : 'Preencha os campos'}
          </button>
        </div>
      </form>

      <ConfirmationDialog
        isOpen={isConfirming}
        onClose={handleCancelSubmit}
        onConfirm={handleConfirmSubmit}
        title="Confirmar Registro de Ponto"
      >
        {pendingRecord && (
          <div className="space-y-3 text-lg">
            <p><span className="font-semibold text-gray-400">Funcionário:</span><br/>{pendingRecord.employeeName}</p>
            <p><span className="font-semibold text-gray-400">Ação:</span><br/>
              <span className={`font-bold ${pendingRecord.type === AttendanceType.CLOCK_IN ? 'text-green-400' : 'text-red-400'}`}>
                {pendingRecord.type}
              </span>
            </p>
            <p><span className="font-semibold text-gray-400">Data e Hora:</span><br/>{new Date(pendingRecord.timestamp).toLocaleString('pt-BR')}</p>
            <p className="pt-4 text-base">Você confirma o registro deste ponto?</p>
          </div>
        )}
      </ConfirmationDialog>
    </>
  );
};

export default AttendanceForm;