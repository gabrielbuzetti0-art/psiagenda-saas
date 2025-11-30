
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Psychologist, Patient, Appointment, UserRole, AppointmentStatus, Document, Task, Modality, ActionPlan, Notification } from '../types';
import { MOCK_PSYCHOLOGISTS } from '../constants';

interface StoreContextType {
  currentUser: User | null;
  psychologists: Psychologist[];
  patients: Patient[];
  appointments: Appointment[];
  documents: Document[];
  tasks: Task[];
  actionPlans: ActionPlan[];
  notifications: Notification[];
  
  login: (email: string, role: UserRole) => boolean;
  logout: () => void;
  registerPatient: (data: Omit<Patient, 'id' | 'role'>) => Patient;
  registerPsychologist: (data: Omit<Psychologist, 'id' | 'role'>) => Psychologist;
  createAppointment: (data: Omit<Appointment, 'id' | 'status'>) => void;
  updateAppointment: (id: string, updates: Partial<Appointment>) => void;
  getPsychologistById: (id: string) => Psychologist | undefined;
  
  // Psychologist Portal helpers
  invitePatient: (data: any) => void;
  addDocument: (doc: Omit<Document, 'id'>) => void;
  addTask: (task: Omit<Task, 'id'>) => void;
  toggleTask: (id: string) => void;

  // Patient Portal helpers
  signDocument: (docId: string) => void;
  completeTask: (taskId: string, comments?: string) => void;
  requestReschedule: (apptId: string, reason: string, newTimePreference: string) => void;
  updatePatientProfile: (patientId: string, data: Partial<Patient>) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [psychologists, setPsychologists] = useState<Psychologist[]>(MOCK_PSYCHOLOGISTS);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [actionPlans, setActionPlans] = useState<ActionPlan[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Simulate persistent login for demo
  useEffect(() => {
    const savedUser = localStorage.getItem('psiagenda_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  // Initialize some mock data for demo purposes when a user logs in
  useEffect(() => {
    if (currentUser?.role === UserRole.PATIENT && actionPlans.length === 0) {
      // Mock Action Plan
      setActionPlans([{
        id: 'plan_1',
        patientId: currentUser.id,
        psychologistId: 'psy_1',
        title: 'Manejo de Ansiedade Social',
        description: 'Plano focado em exposição gradual e reestruturação cognitiva.',
        startDate: new Date().toISOString(),
        status: 'active',
        objectives: ['Identificar gatilhos', 'Praticar respiração diafragmática', 'Exposição social leve']
      }]);
      
      // Mock Tasks linked to plan
      setTasks(prev => [
        ...prev, 
        {
          id: 'task_demo_1',
          psychologistId: 'psy_1',
          patientId: currentUser.id,
          planId: 'plan_1',
          title: 'Diário de Pensamentos',
          description: 'Anotar 3 situações que geraram ansiedade hoje.',
          dueDate: new Date(Date.now() + 86400000).toISOString(),
          completed: false,
          type: 'patient_homework'
        }
      ]);

      // Mock Notifications
      setNotifications([
        {
          id: 'not_1',
          userId: currentUser.id,
          title: 'Sessão Amanhã',
          message: 'Lembre-se da sua sessão amanhã às 14h.',
          date: new Date().toISOString(),
          read: false,
          type: 'system'
        },
        {
          id: 'not_2',
          userId: currentUser.id,
          title: 'Documento Pendente',
          message: 'Você tem um contrato pendente de assinatura.',
          date: new Date().toISOString(),
          read: false,
          type: 'system'
        }
      ]);
    }
  }, [currentUser]);

  const registerPatient = (data: Omit<Patient, 'id' | 'role'>): Patient => {
    const newPatient: Patient = {
      ...data,
      id: `pat_${Date.now()}`,
      role: UserRole.PATIENT,
      status: 'active',
      notifications: { activities: true, documents: true, sessions: true }
    };
    setPatients(prev => [...prev, newPatient]);
    setCurrentUser(newPatient); // Auto login
    localStorage.setItem('psiagenda_user', JSON.stringify(newPatient));
    return newPatient;
  };

  const registerPsychologist = (data: Omit<Psychologist, 'id' | 'role'>): Psychologist => {
    const newPsych: Psychologist = {
      ...data,
      id: `psy_${Date.now()}`,
      role: UserRole.PSYCHOLOGIST,
      availableSlots: [
        new Date(Date.now() + 86400000).toISOString(),
        new Date(Date.now() + 172800000).toISOString(),
      ]
    };
    setPsychologists(prev => [...prev, newPsych]);
    setCurrentUser(newPsych); // Auto login
    localStorage.setItem('psiagenda_user', JSON.stringify(newPsych));
    return newPsych;
  };

  const login = (email: string, role: UserRole): boolean => {
    let user: User | undefined;
    
    // 1. Try to find existing user
    if (role === UserRole.PSYCHOLOGIST) {
      user = psychologists.find(p => p.email.toLowerCase() === email.toLowerCase());
      
      // 2. If not found, AUTO-REGISTER (Mock Auth Requirement)
      if (!user) {
        user = registerPsychologist({
          name: email.split('@')[0] || 'Psicóloga Demo',
          email: email,
          password: 'demo', // Mock password
          crp: '00/00000',
          city: 'São Paulo',
          state: 'SP',
          phone: '(00) 00000-0000',
          modality: Modality.ONLINE,
          specialties: ['Geral'],
          bio: 'Conta de demonstração criada automaticamente.',
          avatarUrl: `https://ui-avatars.com/api/?name=${email}&background=random`,
          priceStart: 150,
          isPublic: false,
          subscriptionPlan: 'basic',
          availableSlots: []
        });
      }
    } else {
      user = patients.find(p => p.email.toLowerCase() === email.toLowerCase());
      
      // 2. If not found, AUTO-REGISTER Patient
      if (!user) {
        // Assign to first psychologist for demo context
        const defaultPsyId = psychologists[0]?.id || 'psy_1';
        user = registerPatient({
           name: email.split('@')[0] || 'Paciente Demo',
           email: email,
           psychologistId: defaultPsyId,
           notifications: { activities: true, documents: true, sessions: true }
        });
      }
    }

    // 3. Set Session
    if (user) {
      setCurrentUser(user);
      localStorage.setItem('psiagenda_user', JSON.stringify(user));
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('psiagenda_user');
  };

  const createAppointment = (data: Omit<Appointment, 'id' | 'status'>) => {
    const newAppt: Appointment = {
      ...data,
      id: `apt_${Date.now()}`,
      status: AppointmentStatus.CONFIRMED,
      paid: false,
      locationLink: 'https://meet.google.com/abc-defg-hij'
    };
    setAppointments(prev => [...prev, newAppt]);
  };

  const updateAppointment = (id: string, updates: Partial<Appointment>) => {
    setAppointments(prev => prev.map(apt => apt.id === id ? { ...apt, ...updates } : apt));
  };

  const getPsychologistById = (id: string) => {
    return psychologists.find(p => p.id === id);
  };

  const invitePatient = (data: any) => {
    const newPatient: Patient = {
      id: `pat_${Date.now()}`,
      role: UserRole.PATIENT,
      name: data.name,
      email: data.email,
      phone: data.phone,
      cpf: data.cpf,
      birthDate: data.birthDate,
      psychologistId: currentUser?.id,
      status: 'active',
      preferences: {
        modality: data.modality,
        notes: data.preferences
      },
      financialConfig: {
        customSessionPrice: data.customPrice
      },
      notifications: { activities: true, documents: true, sessions: true }
    };
    setPatients(prev => [...prev, newPatient]);
  };

  const addDocument = (doc: Omit<Document, 'id'>) => {
    const newDoc: Document = {
      ...doc,
      id: `doc_${Date.now()}`,
    };
    setDocuments(prev => [...prev, newDoc]);
  };

  const addTask = (task: Omit<Task, 'id'>) => {
    const newTask: Task = {
      ...task,
      id: `task_${Date.now()}`,
    };
    setTasks(prev => [...prev, newTask]);
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  // Patient Actions
  const signDocument = (docId: string) => {
    setDocuments(prev => prev.map(d => 
      d.id === docId ? { ...d, status: 'signed', signedDate: new Date().toISOString() } : d
    ));
    // Simulate notification to psychologist
    console.log("Notifying psychologist: Document signed");
  };

  const completeTask = (taskId: string, comments?: string) => {
    setTasks(prev => prev.map(t => 
      t.id === taskId ? { ...t, completed: true, patientComments: comments } : t
    ));
  };

  const requestReschedule = (apptId: string, reason: string, newTimePreference: string) => {
    console.log(`Reschedule request for ${apptId}: ${reason}, prefer: ${newTimePreference}`);
    // In a real app, this would create a 'RescheduleRequest' record
    alert("Solicitação de remarcação enviada para a psicóloga.");
  };

  const updatePatientProfile = (patientId: string, data: Partial<Patient>) => {
    setPatients(prev => prev.map(p => 
      p.id === patientId ? { ...p, ...data } : p
    ));
    if (currentUser?.id === patientId) {
      setCurrentUser(prev => prev ? { ...prev, ...data } : null);
    }
  };

  return (
    <StoreContext.Provider value={{
      currentUser,
      psychologists,
      patients,
      appointments,
      documents,
      tasks,
      actionPlans,
      notifications,
      login,
      logout,
      registerPatient,
      registerPsychologist,
      createAppointment,
      updateAppointment,
      getPsychologistById,
      invitePatient,
      addDocument,
      addTask,
      toggleTask,
      signDocument,
      completeTask,
      requestReschedule,
      updatePatientProfile
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
