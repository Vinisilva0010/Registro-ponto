
import React, { useState, useRef, useEffect } from 'react';
import { SignatureType } from '../types';

interface SignaturePadProps {
  onSignatureChange: (data: string | null, type: SignatureType) => void;
}

const SignaturePad: React.FC<SignaturePadProps> = ({ onSignatureChange }) => {
  const [mode, setMode] = useState<'draw' | 'type'>('draw');
  const [typedSignature, setTypedSignature] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false);

  // Effect to handle canvas drawing logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || mode !== 'draw') return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Set initial canvas styles
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';

    const getCoords = (e: MouseEvent | TouchEvent): { x: number; y: number } => {
        const rect = canvas.getBoundingClientRect();
        if (e instanceof MouseEvent) {
            return { x: e.clientX - rect.left, y: e.clientY - rect.top };
        }
        return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
    }

    const startDrawing = (e: MouseEvent | TouchEvent) => {
      e.preventDefault();
      isDrawing.current = true;
      const { x, y } = getCoords(e);
      ctx.beginPath();
      ctx.moveTo(x, y);
    };

    const draw = (e: MouseEvent | TouchEvent) => {
      if (!isDrawing.current) return;
      e.preventDefault();
      const { x, y } = getCoords(e);
      ctx.lineTo(x, y);
      ctx.stroke();
    };

    const stopDrawing = () => {
      if (!isDrawing.current) return;
      isDrawing.current = false;
      ctx.closePath();
      onSignatureChange(canvas.toDataURL(), 'drawn');
    };

    // Event Listeners for mouse and touch
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseleave', stopDrawing);
    canvas.addEventListener('touchstart', startDrawing);
    canvas.addEventListener('touchmove', draw);
    canvas.addEventListener('touchend', stopDrawing);

    return () => {
      canvas.removeEventListener('mousedown', startDrawing);
      canvas.removeEventListener('mousemove', draw);
      canvas.removeEventListener('mouseup', stopDrawing);
      canvas.removeEventListener('mouseleave', stopDrawing);
      canvas.removeEventListener('touchstart', startDrawing);
      canvas.removeEventListener('touchmove', draw);
      canvas.removeEventListener('touchend', stopDrawing);
    };
  }, [mode, onSignatureChange]);

  const handleClear = () => {
    if (mode === 'draw') {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (canvas && ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        onSignatureChange(null, null);
      }
    } else {
      setTypedSignature('');
      onSignatureChange(null, null);
    }
  };
  
  const handleTypedSignatureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setTypedSignature(e.target.value);
      onSignatureChange(e.target.value || null, e.target.value ? 'typed' : null);
  }

  const TabButton: React.FC<{ label: string, currentMode: 'draw' | 'type', targetMode: 'draw' | 'type'}> = ({label, currentMode, targetMode}) => (
     <button
        type="button"
        onClick={() => { setMode(targetMode); handleClear(); }}
        className={`px-4 py-2 text-sm font-medium rounded-md transition ${currentMode === targetMode ? 'bg-indigo-600 text-white' : 'bg-gray-600 hover:bg-gray-500 text-gray-200'}`}
    >
        {label}
    </button>
  );

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
            <TabButton label="Desenhar" currentMode={mode} targetMode='draw' />
            <TabButton label="Digitar" currentMode={mode} targetMode='type' />
        </div>
        <button type="button" onClick={handleClear} className="text-sm text-indigo-400 hover:text-indigo-300 font-medium">Limpar</button>
      </div>
      {mode === 'draw' ? (
        <canvas
          ref={canvasRef}
          width="500"
          height="150"
          className="bg-gray-700 rounded-lg w-full cursor-crosshair border border-gray-600"
        ></canvas>
      ) : (
        <input
          type="text"
          value={typedSignature}
          onChange={handleTypedSignatureChange}
          placeholder="Digite seu nome"
          className="w-full bg-gray-700 border border-gray-600 rounded-lg p-4 text-3xl font-signature text-white focus:ring-indigo-500 focus:border-indigo-500"
        />
      )}
    </div>
  );
};

export default SignaturePad;
