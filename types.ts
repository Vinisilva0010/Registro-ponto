
export enum AttendanceType {
    CLOCK_IN = 'Entrada',
    CLOCK_OUT = 'Saída'
}

export type SignatureType = 'drawn' | 'typed' | null;

export interface AttendanceRecord {
  id: string;
  employeeName: string;
  employeeId: string;
  department: string;
  timestamp: string; // ISO string format
  type: AttendanceType;
  signatureData: string | null;
  signatureType: SignatureType;
}
