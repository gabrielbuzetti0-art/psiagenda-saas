
export enum UserRole {
  PSYCHOLOGIST = 'psychologist',
  PATIENT = 'patient',
}

export enum AppointmentStatus {
  CONFIRMED = 'Confirmada',
  PENDING = 'Pendente',
  CANCELED = 'Cancelada',
  MISSED = 'Não compareceu',
  COMPLETED = 'Realizada',
}

export enum Modality {
  ONLINE = 'Online',
  PRESENTIAL = 'Presencial',
  BOTH = 'Ambos',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  password?: string; // In a real app, this would be hashed
}

export interface Psychologist extends User {
  crp: string;
  city: string;
  state: string;
  phone: string;
  modality: Modality;
  specialties: string[];
  bio: string;
  avatarUrl: string;
  priceStart: number;
  isPublic: boolean; // "Quero aparecer em Encontrar Psicóloga"
  subscriptionPlan: string;
  availableSlots: string[]; // ISO date strings
  
  // Settings
  receiptInfo?: {
    cpfCnpj: string;
    address: string;
  };
  scheduleConfig?: {
    sessionDuration: number; // minutes
    breakDuration: number; // minutes
  };
}

export interface Patient extends User {
  psychologistId?: string; // The primary psychologist they are linked to
  phone?: string;
  cpf?: string;
  birthDate?: string;
  status?: 'active' | 'inactive' | 'treatment' | 'discharged';
  address?: string;
  preferences?: {
    modality: Modality;
    notes?: string;
    preferredTimes?: string;
  };
  financialConfig?: {
    customSessionPrice?: number;
  };
  // Portal Settings
  notifications?: {
    activities: boolean;
    documents: boolean;
    sessions: boolean;
  };
  theme?: 'light' | 'dark';
}

export interface Appointment {
  id: string;
  psychologistId: string;
  patientId: string;
  date: string; // ISO String
  value: number;
  status: AppointmentStatus;
  notes?: string; // Clinical notes (internal)
  sharedNotes?: string; // Notes visible to patient
  type?: 'session' | 'evaluation' | 'package';
  paid?: boolean;
  paymentMethod?: string;
  locationLink?: string; // Google Meet link or physical address
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  features: string[];
}

export interface Document {
  id: string;
  psychologistId: string;
  patientId: string;
  title: string;
  type: 'contract' | 'report' | 'certificate' | 'declaration' | 'other';
  content: string;
  date: string;
  status: 'draft' | 'sent' | 'signed';
  signedDate?: string;
}

export interface DocumentTemplate {
  id: string;
  title: string;
  content: string;
  type: string;
}

export interface ActionPlan {
  id: string;
  psychologistId: string;
  patientId: string;
  title: string;
  description: string;
  startDate: string;
  endDate?: string;
  status: 'active' | 'completed';
  objectives: string[];
}

export interface Task {
  id: string;
  psychologistId: string;
  patientId?: string;
  planId?: string; // Link to an action plan
  title: string;
  description?: string;
  dueDate: string;
  completed: boolean;
  type: 'psychologist_task' | 'patient_homework';
  patientComments?: string; // Feedback from patient
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'system' | 'message';
}

// Navigation Types
export type Page =
  | 'home'
  | 'loginPatient'
  | 'loginPsychologist'
  | 'signupPsychologist'
  | 'findPsychologist'
  | 'psychologistProfile'
  | 'booking'
  | 'portalPatient'
  | 'portalPsychologist';

export interface RouterProps {
  navigate: (page: Page, params?: Record<string, string>) => void;
  params?: Record<string, string>;
}
