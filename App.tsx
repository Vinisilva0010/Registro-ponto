
import React, { useState } from 'react';
import { AttendanceRecord } from './types';
import { LOCAL_STORAGE_KEY } from './constants';
import { useLocalStorage } from './hooks/useLocalStorage';
import Header from './components/Header';
import Footer from './components/Footer';
import AttendanceForm from './components/AttendanceForm';
import AttendanceTable from './components/AttendanceTable';

type View = 'form' | 'history';

function App() {
  const [view, setView] = useState<View>('form');
  const [records, setRecords] = useLocalStorage<AttendanceRecord[]>(LOCAL_STORAGE_KEY, []);

  const addRecord = (newRecord: Omit<AttendanceRecord, 'id'>) => {
    const recordWithId: AttendanceRecord = {
      ...newRecord,
      id: crypto.randomUUID(),
    };
    setRecords(prevRecords => [...prevRecords, recordWithId]);
  };

  const NavButton: React.FC<{
    label: string;
    active: boolean;
    onClick: () => void;
  }> = ({ label, active, onClick }) => (
    <button
      onClick={onClick}
      className={`px-6 py-3 text-lg font-bold rounded-t-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 ${
        active
          ? 'bg-gray-800 text-white'
          : 'bg-gray-900 text-gray-400 hover:bg-gray-700 hover:text-white'
      }`}
    >
      {label}
    </button>
  );
  
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="border-b border-gray-700">
            <nav className="-mb-px flex space-x-2" aria-label="Tabs">
              <NavButton label="Registrar Ponto" active={view === 'form'} onClick={() => setView('form')} />
              <NavButton label="Histórico" active={view === 'history'} onClick={() => setView('history')} />
            </nav>
          </div>
          <div className="mt-8 bg-gray-800 shadow-2xl rounded-b-lg rounded-tr-lg p-6 sm:p-8">
            {view === 'form' && <AttendanceForm records={records} addRecord={addRecord} />}
            {view === 'history' && <AttendanceTable records={records} />}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
