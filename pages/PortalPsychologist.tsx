
import React, { useState } from 'react';
import { useStore } from '../services/mockStore';
import { 
  Users, Calendar, DollarSign, FileText, Settings, 
  LayoutDashboard, BrainCircuit, Plus, Search, 
  Check, X, Clock, Edit, Trash2, Download, Send, CreditCard, LogOut 
} from 'lucide-react';
import { RouterProps, AppointmentStatus, Modality, Appointment, Patient } from '../types';

type Section = 'overview' | 'agenda' | 'patients' | 'finance' | 'documents' | 'ai' | 'settings';

export const PortalPsychologist: React.FC<RouterProps> = ({ navigate }) => {
  const { currentUser, appointments, patients, documents, tasks, invitePatient, updateAppointment, createAppointment, addDocument, logout } = useStore();
  const [activeSection, setActiveSection] = useState<Section>('overview');

  // Filter data for current psychologist
  const myPatients = patients.filter(p => p.psychologistId === currentUser?.id);
  const myAppointments = appointments.filter(a => a.psychologistId === currentUser?.id);
  const myDocuments = documents.filter(d => d.psychologistId === currentUser?.id);

  const handleLogout = () => {
    logout();
    navigate('home');
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'overview': return <OverviewSection myAppointments={myAppointments} myPatients={myPatients} myDocuments={myDocuments} navigate={setActiveSection} />;
      case 'agenda': return <AgendaSection myAppointments={myAppointments} myPatients={myPatients} updateAppointment={updateAppointment} createAppointment={createAppointment} currentUserId={currentUser?.id} />;
      case 'patients': return <PatientsSection myPatients={myPatients} myAppointments={myAppointments} invitePatient={invitePatient} />;
      case 'finance': return <FinanceSection myAppointments={myAppointments} myPatients={myPatients} updateAppointment={updateAppointment} />;
      case 'documents': return <DocumentsSection myDocuments={myDocuments} myPatients={myPatients} addDocument={addDocument} currentUserId={currentUser?.id} />;
      case 'ai': return <AiAssistantSection />;
      case 'settings': return <SettingsSection currentUser={currentUser} />;
      default: return <OverviewSection myAppointments={myAppointments} myPatients={myPatients} myDocuments={myDocuments} navigate={setActiveSection} />;
    }
  };

  return (
    <div className="flex h-[calc(100vh-64px)] bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col justify-between">
        <nav className="p-4 space-y-1">
          <NavItem active={activeSection === 'overview'} onClick={() => setActiveSection('overview')} icon={LayoutDashboard} label="Visão Geral" />
          <NavItem active={activeSection === 'agenda'} onClick={() => setActiveSection('agenda')} icon={Calendar} label="Agenda" />
          <NavItem active={activeSection === 'patients'} onClick={() => setActiveSection('patients')} icon={Users} label="Meus Pacientes" />
          <NavItem active={activeSection === 'finance'} onClick={() => setActiveSection('finance')} icon={DollarSign} label="Financeiro" />
          <NavItem active={activeSection === 'documents'} onClick={() => setActiveSection('documents')} icon={FileText} label="Documentos" />
          <NavItem active={activeSection === 'ai'} onClick={() => setActiveSection('ai')} icon={BrainCircuit} label="IA Assistente" />
          <NavItem active={activeSection === 'settings'} onClick={() => setActiveSection('settings')} icon={Settings} label="Configurações" />
        </nav>

        <div className="p-4 border-t border-gray-100">
           <button 
             onClick={handleLogout}
             className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
           >
             <LogOut className="w-5 h-5" />
             <span>Sair</span>
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        {renderSection()}
      </main>
    </div>
  );
};

const NavItem = ({ active, onClick, icon: Icon, label }: any) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
      active ? 'bg-teal-50 text-teal-700' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
    }`}
  >
    <Icon className="w-5 h-5" />
    <span>{label}</span>
  </button>
);

// ----------------------------------------------------------------------
// 1. OVERVIEW SECTION
// ----------------------------------------------------------------------
const OverviewSection = ({ myAppointments, myPatients, myDocuments, navigate }: any) => {
  const today = new Date().toISOString().split('T')[0];
  const upcomingToday = myAppointments.filter((a: any) => a.date.startsWith(today) && a.status !== AppointmentStatus.CANCELED);
  
  // Calculate Monthly Revenue (Completed sessions only)
  const currentMonth = new Date().getMonth();
  const revenue = myAppointments
    .filter((a: any) => new Date(a.date).getMonth() === currentMonth && a.status === AppointmentStatus.COMPLETED)
    .reduce((acc: number, curr: any) => acc + curr.value, 0);

  const completedMonth = myAppointments.filter((a: any) => new Date(a.date).getMonth() === currentMonth && a.status === AppointmentStatus.COMPLETED).length;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Visão Geral</h2>
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <KPICard title="Total de Pacientes" value={myPatients.length} icon={Users} color="blue" />
        <KPICard title="Agendados (Total)" value={myAppointments.filter((a: any) => a.status === AppointmentStatus.CONFIRMED).length} icon={Calendar} color="purple" />
        <KPICard title="Receita (Est. Mês)" value={`R$ ${revenue}`} icon={DollarSign} color="green" />
        <KPICard title="Concluídos (Mês)" value={completedMonth} icon={Check} color="teal" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
           {/* Alerts & Shortcuts */}
           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
             <h3 className="font-bold text-gray-800 mb-4">Ações Rápidas</h3>
             <div className="flex flex-wrap gap-3">
               <button onClick={() => navigate('documents')} className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-100">Gerar Documento</button>
               <button onClick={() => navigate('patients')} className="px-4 py-2 bg-teal-50 text-teal-700 rounded-lg text-sm font-medium hover:bg-teal-100">Novo Paciente</button>
               <button onClick={() => navigate('agenda')} className="px-4 py-2 bg-pink-50 text-pink-700 rounded-lg text-sm font-medium hover:bg-pink-100">Agendar Sessão</button>
             </div>
             
             <div className="mt-6 space-y-2">
                <div className="flex items-center text-sm text-amber-600 bg-amber-50 p-3 rounded-md">
                   <Clock className="w-4 h-4 mr-2" />
                   3 Sessões recentes sem prontuário preenchido
                </div>
                <div className="flex items-center text-sm text-blue-600 bg-blue-50 p-3 rounded-md">
                   <FileText className="w-4 h-4 mr-2" />
                   {myDocuments.filter((d: any) => d.status === 'sent').length} Documentos pendentes de assinatura
                </div>
             </div>
           </div>

           {/* Today's Schedule */}
           <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
             <div className="p-6 border-b border-gray-100">
               <h3 className="font-bold text-gray-800">Próximos Hoje</h3>
             </div>
             <div className="divide-y divide-gray-100">
               {upcomingToday.length === 0 ? (
                 <p className="p-6 text-gray-500 text-sm">Nenhum agendamento restante para hoje.</p>
               ) : (
                 upcomingToday.map((appt: any) => (
                   <div key={appt.id} className="p-4 flex items-center justify-between hover:bg-gray-50">
                     <div className="flex items-center">
                       <div className="w-2 h-10 bg-teal-500 rounded-l mr-4"></div>
                       <div>
                         <p className="font-bold text-gray-900">{new Date(appt.date).toLocaleTimeString('pt-BR', {hour:'2-digit', minute:'2-digit'})}</p>
                         <p className="text-sm text-gray-600">Paciente ID: {appt.patientId}</p>
                       </div>
                     </div>
                     <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-bold">{appt.status}</span>
                   </div>
                 ))
               )}
             </div>
           </div>
        </div>

        {/* Right Column - Stats/Activity */}
        <div className="space-y-6">
           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full">
              <h3 className="font-bold text-gray-800 mb-4">Atividade Semanal</h3>
              <div className="space-y-4">
                 <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">Segunda</span>
                    <div className="flex-1 mx-3 h-2 bg-gray-100 rounded-full"><div className="w-3/4 h-full bg-teal-400 rounded-full"></div></div>
                    <span className="font-bold">6</span>
                 </div>
                 <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">Terça</span>
                    <div className="flex-1 mx-3 h-2 bg-gray-100 rounded-full"><div className="w-1/2 h-full bg-teal-400 rounded-full"></div></div>
                    <span className="font-bold">4</span>
                 </div>
                 <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">Quarta</span>
                    <div className="flex-1 mx-3 h-2 bg-gray-100 rounded-full"><div className="w-full h-full bg-teal-400 rounded-full"></div></div>
                    <span className="font-bold">8</span>
                 </div>
                 <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">Quinta</span>
                    <div className="flex-1 mx-3 h-2 bg-gray-100 rounded-full"><div className="w-2/3 h-full bg-teal-400 rounded-full"></div></div>
                    <span className="font-bold">5</span>
                 </div>
                 <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">Sexta</span>
                    <div className="flex-1 mx-3 h-2 bg-gray-100 rounded-full"><div className="w-1/2 h-full bg-teal-400 rounded-full"></div></div>
                    <span className="font-bold">4</span>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const KPICard = ({ title, value, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
    <div className={`p-3 rounded-lg mr-4 bg-${color}-50 text-${color}-600`}>
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <p className="text-sm text-gray-500 font-medium">{title}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  </div>
);

// ----------------------------------------------------------------------
// 2. AGENDA SECTION
// ----------------------------------------------------------------------
const AgendaSection = ({ myAppointments, myPatients, updateAppointment, createAppointment, currentUserId }: any) => {
  const [view, setView] = useState<'day' | 'week' | 'month'>('week');
  const [showNewModal, setShowNewModal] = useState(false);
  
  // New Appointment State
  const [newApptData, setNewApptData] = useState({ patientId: '', date: '', time: '' });

  const handleSaveAppt = () => {
    if(!newApptData.patientId || !newApptData.date || !newApptData.time) return;
    
    createAppointment({
      psychologistId: currentUserId,
      patientId: newApptData.patientId,
      date: new Date(`${newApptData.date}T${newApptData.time}`).toISOString(),
      value: 150, // Default mock value
    });
    setShowNewModal(false);
  };

  const sortedAppts = [...myAppointments].sort((a: any,b: any) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Agenda</h2>
        <div className="flex gap-2">
           <button onClick={() => setShowNewModal(true)} className="flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-teal-700">
             <Plus className="w-4 h-4 mr-2" /> Nova Sessão
           </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex gap-4">
           <button onClick={() => setView('day')} className={`px-4 py-1.5 rounded-full text-sm font-medium ${view === 'day' ? 'bg-gray-100 text-gray-900' : 'text-gray-500'}`}>Dia</button>
           <button onClick={() => setView('week')} className={`px-4 py-1.5 rounded-full text-sm font-medium ${view === 'week' ? 'bg-gray-100 text-gray-900' : 'text-gray-500'}`}>Semana</button>
           <button onClick={() => setView('month')} className={`px-4 py-1.5 rounded-full text-sm font-medium ${view === 'month' ? 'bg-gray-100 text-gray-900' : 'text-gray-500'}`}>Mês</button>
        </div>
        
        <div className="p-4 overflow-x-auto">
           {/* Mock Calendar View - represented as list for simplicity/robustness in this prompt */}
           <table className="w-full text-left">
             <thead>
               <tr className="text-gray-500 text-sm border-b">
                 <th className="pb-3 font-medium">Data / Hora</th>
                 <th className="pb-3 font-medium">Paciente</th>
                 <th className="pb-3 font-medium">Status</th>
                 <th className="pb-3 font-medium text-right">Ações</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-gray-100">
               {sortedAppts.map((appt: any) => {
                 const patient = myPatients.find((p: any) => p.id === appt.patientId);
                 return (
                   <tr key={appt.id} className="group hover:bg-gray-50">
                     <td className="py-4">
                       <div className="font-bold text-gray-900">{new Date(appt.date).toLocaleDateString()}</div>
                       <div className="text-sm text-gray-500">{new Date(appt.date).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}</div>
                     </td>
                     <td className="py-4">
                       <div className="font-medium text-gray-900">{patient ? patient.name : 'Paciente Removido'}</div>
                     </td>
                     <td className="py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-bold 
                          ${appt.status === AppointmentStatus.CONFIRMED ? 'bg-blue-100 text-blue-800' : 
                            appt.status === AppointmentStatus.COMPLETED ? 'bg-green-100 text-green-800' :
                            appt.status === AppointmentStatus.CANCELED ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}>
                          {appt.status}
                        </span>
                     </td>
                     <td className="py-4 text-right">
                       <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         {appt.status !== AppointmentStatus.COMPLETED && appt.status !== AppointmentStatus.CANCELED && (
                           <>
                            <button onClick={() => updateAppointment(appt.id, { status: AppointmentStatus.COMPLETED })} title="Concluir" className="p-1.5 bg-green-50 text-green-600 rounded hover:bg-green-100"><Check className="w-4 h-4" /></button>
                            <button onClick={() => updateAppointment(appt.id, { status: AppointmentStatus.CANCELED })} title="Cancelar" className="p-1.5 bg-red-50 text-red-600 rounded hover:bg-red-100"><X className="w-4 h-4" /></button>
                           </>
                         )}
                       </div>
                     </td>
                   </tr>
                 );
               })}
             </tbody>
           </table>
        </div>
      </div>

      {/* New Session Modal */}
      {showNewModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-md">
            <h3 className="text-xl font-bold mb-4">Agendar Sessão</h3>
            <div className="space-y-4">
               <select 
                className="w-full p-2 border rounded"
                value={newApptData.patientId}
                onChange={e => setNewApptData({...newApptData, patientId: e.target.value})}
               >
                 <option value="">Selecione o paciente</option>
                 {myPatients.map((p: any) => <option key={p.id} value={p.id}>{p.name}</option>)}
               </select>
               <input type="date" className="w-full p-2 border rounded" onChange={e => setNewApptData({...newApptData, date: e.target.value})} />
               <input type="time" className="w-full p-2 border rounded" onChange={e => setNewApptData({...newApptData, time: e.target.value})} />
               
               <div className="flex justify-end gap-3 pt-4">
                 <button onClick={() => setShowNewModal(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Cancelar</button>
                 <button onClick={handleSaveAppt} className="px-4 py-2 bg-primary text-white rounded hover:bg-teal-700">Agendar</button>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ----------------------------------------------------------------------
// 3. PATIENTS SECTION
// ----------------------------------------------------------------------
const PatientsSection = ({ myPatients, invitePatient }: any) => {
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', modality: 'Online', customPrice: 150 });

  const handleInvite = () => {
    invitePatient(formData);
    setIsInviteOpen(false);
    setFormData({ name: '', email: '', phone: '', modality: 'Online', customPrice: 150 });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Meus Pacientes</h2>
        <button onClick={() => setIsInviteOpen(true)} className="flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-teal-700">
           <Plus className="w-4 h-4 mr-2" /> Novo Paciente
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100">
           <div className="relative max-w-sm">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
             <input type="text" placeholder="Buscar por nome, email..." className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" />
           </div>
        </div>
        <table className="w-full text-left">
           <thead className="bg-gray-50 text-xs uppercase text-gray-500">
             <tr>
               <th className="px-6 py-3">Nome / Contato</th>
               <th className="px-6 py-3">Status</th>
               <th className="px-6 py-3">Modalidade</th>
               <th className="px-6 py-3 text-right">Ações</th>
             </tr>
           </thead>
           <tbody className="divide-y divide-gray-100">
             {myPatients.map((p: any) => (
               <tr key={p.id} className="hover:bg-gray-50">
                 <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{p.name}</div>
                    <div className="text-sm text-gray-500">{p.email}</div>
                 </td>
                 <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-bold">{p.status || 'Ativo'}</span>
                 </td>
                 <td className="px-6 py-4 text-sm text-gray-600">{p.preferences?.modality || 'Não definido'}</td>
                 <td className="px-6 py-4 text-right text-sm">
                    <button className="text-primary hover:underline font-medium">Ver Prontuário</button>
                 </td>
               </tr>
             ))}
           </tbody>
        </table>
      </div>

      {/* Invite Modal */}
      {isInviteOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-lg">
             <h3 className="text-xl font-bold mb-4">Novo Paciente (Convidado)</h3>
             <div className="grid grid-cols-2 gap-4">
               <div className="col-span-2">
                 <label className="text-sm font-medium">Nome Completo</label>
                 <input type="text" className="w-full p-2 border rounded mt-1" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
               </div>
               <div>
                 <label className="text-sm font-medium">E-mail</label>
                 <input type="email" className="w-full p-2 border rounded mt-1" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
               </div>
               <div>
                 <label className="text-sm font-medium">Telefone</label>
                 <input type="text" className="w-full p-2 border rounded mt-1" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
               </div>
               <div>
                 <label className="text-sm font-medium">Atendimento</label>
                 <select className="w-full p-2 border rounded mt-1" value={formData.modality} onChange={e => setFormData({...formData, modality: e.target.value})}>
                    <option value="Online">Online</option>
                    <option value="Presencial">Presencial</option>
                 </select>
               </div>
               <div>
                 <label className="text-sm font-medium">Valor Sessão (R$)</label>
                 <input type="number" className="w-full p-2 border rounded mt-1" value={formData.customPrice} onChange={e => setFormData({...formData, customPrice: Number(e.target.value)})} />
               </div>
             </div>
             <p className="text-xs text-gray-500 mt-4 bg-blue-50 p-2 rounded">
                O paciente receberá um e-mail para criar senha e acessar o Portal do Paciente gratuitamente.
             </p>
             <div className="flex justify-end gap-3 pt-6">
                 <button onClick={() => setIsInviteOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Cancelar</button>
                 <button onClick={handleInvite} className="px-4 py-2 bg-primary text-white rounded hover:bg-teal-700">Salvar e Convidar</button>
               </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ----------------------------------------------------------------------
// 4. FINANCE SECTION
// ----------------------------------------------------------------------
const FinanceSection = ({ myAppointments, myPatients, updateAppointment }: any) => {
  // Revenue Rule: Sum of all COMPLETED sessions
  const revenue = myAppointments
    .filter((a: any) => a.status === AppointmentStatus.COMPLETED)
    .reduce((acc: number, curr: any) => acc + curr.value, 0);

  const pendingAmount = myAppointments
    .filter((a: any) => a.status === AppointmentStatus.COMPLETED && !a.paid)
    .reduce((acc: number, curr: any) => acc + curr.value, 0);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Financeiro</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
           <p className="text-sm text-gray-500">Receita Total (Realizada)</p>
           <p className="text-3xl font-bold text-gray-900">R$ {revenue.toFixed(2)}</p>
         </div>
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
           <p className="text-sm text-gray-500">A Receber (Pendentes)</p>
           <p className="text-3xl font-bold text-orange-500">R$ {pendingAmount.toFixed(2)}</p>
         </div>
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
           <button className="w-full py-2 bg-gray-900 text-white rounded-lg text-sm font-bold mb-2">Exportar Relatório</button>
           <button className="w-full py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-bold">Relatório IR/Contador</button>
         </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
         <div className="p-4 border-b border-gray-100 font-bold">Lançamentos Recentes</div>
         <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="px-6 py-3">Data</th>
                <th className="px-6 py-3">Paciente</th>
                <th className="px-6 py-3">Valor</th>
                <th className="px-6 py-3">Status Pagamento</th>
                <th className="px-6 py-3 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
               {myAppointments
                 .filter((a: any) => a.status === AppointmentStatus.COMPLETED)
                 .map((appt: any) => {
                   const patient = myPatients.find((p: any) => p.id === appt.patientId);
                   return (
                     <tr key={appt.id}>
                       <td className="px-6 py-4">{new Date(appt.date).toLocaleDateString()}</td>
                       <td className="px-6 py-4 font-medium">{patient?.name}</td>
                       <td className="px-6 py-4">R$ {appt.value}</td>
                       <td className="px-6 py-4">
                          {appt.paid ? (
                             <span className="text-green-600 font-bold flex items-center"><Check className="w-4 h-4 mr-1"/> Pago</span>
                          ) : (
                             <span className="text-orange-500 font-bold">Pendente</span>
                          )}
                       </td>
                       <td className="px-6 py-4 text-right">
                          {!appt.paid && (
                             <button onClick={() => updateAppointment(appt.id, { paid: true })} className="text-primary hover:underline font-medium">
                               Registrar Pagto
                             </button>
                          )}
                       </td>
                     </tr>
                   );
                 })}
            </tbody>
         </table>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------
// 5. DOCUMENTS SECTION
// ----------------------------------------------------------------------
const DocumentsSection = ({ myDocuments, myPatients, addDocument, currentUserId }: any) => {
  const [activeTab, setActiveTab] = useState<'templates' | 'generated'>('generated');
  
  const templates = [
    { title: 'Contrato Terapêutico', type: 'contract' },
    { title: 'Relatório Psicológico', type: 'report' },
    { title: 'Atestado de Comparecimento', type: 'certificate' },
    { title: 'Termo de Consentimento', type: 'declaration' },
  ];

  const handleGenerate = (template: any) => {
    // Simulating generation
    const patientId = myPatients[0]?.id; // Just picking first for demo
    if(!patientId) return alert("Cadastre um paciente primeiro");

    addDocument({
      psychologistId: currentUserId,
      patientId: patientId,
      title: `${template.title} - ${myPatients[0].name}`,
      type: template.type,
      content: "Conteúdo gerado...",
      date: new Date().toISOString(),
      status: 'draft'
    });
    setActiveTab('generated');
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Documentos</h2>
      
      <div className="flex space-x-4 border-b border-gray-200">
         <button onClick={() => setActiveTab('generated')} className={`pb-2 px-1 ${activeTab === 'generated' ? 'border-b-2 border-primary font-bold text-primary' : 'text-gray-500'}`}>Gerados</button>
         <button onClick={() => setActiveTab('templates')} className={`pb-2 px-1 ${activeTab === 'templates' ? 'border-b-2 border-primary font-bold text-primary' : 'text-gray-500'}`}>Modelos</button>
      </div>

      {activeTab === 'templates' && (
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {templates.map((t, i) => (
               <div key={i} className="bg-white p-6 rounded-xl border border-gray-200 hover:border-primary cursor-pointer transition" onClick={() => handleGenerate(t)}>
                  <div className="flex items-center mb-3">
                     <FileText className="w-6 h-6 text-gray-400 mr-3" />
                     <h3 className="font-bold text-gray-900">{t.title}</h3>
                  </div>
                  <p className="text-sm text-gray-500">Clique para gerar um novo documento usando este modelo.</p>
               </div>
            ))}
         </div>
      )}

      {activeTab === 'generated' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
           <table className="w-full text-left text-sm">
             <thead className="bg-gray-50 text-gray-500">
               <tr>
                 <th className="px-6 py-3">Documento</th>
                 <th className="px-6 py-3">Paciente</th>
                 <th className="px-6 py-3">Data</th>
                 <th className="px-6 py-3">Status</th>
                 <th className="px-6 py-3 text-right">Ações</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-gray-100">
                {myDocuments.length === 0 ? (
                  <tr><td colSpan={5} className="p-6 text-center text-gray-500">Nenhum documento gerado ainda.</td></tr>
                ) : (
                  myDocuments.map((doc: any) => {
                     const patient = myPatients.find((p: any) => p.id === doc.patientId);
                     return (
                        <tr key={doc.id}>
                           <td className="px-6 py-4 font-medium">{doc.title}</td>
                           <td className="px-6 py-4">{patient?.name || 'Unknown'}</td>
                           <td className="px-6 py-4">{new Date(doc.date).toLocaleDateString()}</td>
                           <td className="px-6 py-4">
                             <span className={`px-2 py-1 rounded text-xs font-bold ${doc.status === 'signed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                               {doc.status === 'draft' ? 'Rascunho' : doc.status === 'sent' ? 'Enviado' : 'Assinado'}
                             </span>
                           </td>
                           <td className="px-6 py-4 text-right space-x-2">
                             <button className="text-gray-500 hover:text-primary"><Download className="w-4 h-4" /></button>
                             <button className="text-gray-500 hover:text-primary"><Send className="w-4 h-4" /></button>
                           </td>
                        </tr>
                     );
                  })
                )}
             </tbody>
           </table>
        </div>
      )}
    </div>
  );
};

// ----------------------------------------------------------------------
// 6. AI ASSISTANT SECTION
// ----------------------------------------------------------------------
const AiAssistantSection = () => {
   return (
      <div className="h-full flex flex-col">
         <h2 className="text-2xl font-bold text-gray-900 mb-6">IA Assistente</h2>
         <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col overflow-hidden">
            <div className="flex-1 p-6 space-y-4 overflow-y-auto">
               <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-bold">IA</div>
                  <div className="bg-gray-100 p-3 rounded-r-xl rounded-bl-xl max-w-lg text-sm">
                     Olá! Sou sua assistente virtual. Posso te ajudar a redigir documentos, sugerir melhorias na agenda ou criar mensagens para pacientes. Como posso ajudar hoje?
                  </div>
               </div>
               
               <div className="flex items-start gap-3 flex-row-reverse">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">Psi</div>
                  <div className="bg-indigo-50 p-3 rounded-l-xl rounded-br-xl max-w-lg text-sm">
                     Gostaria de uma sugestão de cláusula para contrato sobre faltas e cancelamentos.
                  </div>
               </div>

               <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-bold">IA</div>
                  <div className="bg-gray-100 p-3 rounded-r-xl rounded-bl-xl max-w-lg text-sm space-y-2">
                     <p>Claro! Aqui está uma sugestão formal:</p>
                     <p className="italic text-gray-600 border-l-2 border-gray-300 pl-2">
                        "O cancelamento ou reagendamento de sessões deve ser comunicado com antecedência mínima de 24 horas. Em caso de não comparecimento ou cancelamento fora deste prazo, a sessão será cobrada integralmente, visto que o horário permaneceu reservado exclusivamente para o paciente."
                     </p>
                  </div>
               </div>
            </div>

            <div className="p-4 border-t border-gray-100 bg-gray-50">
               <div className="flex gap-2 mb-3 overflow-x-auto pb-2">
                  <button className="whitespace-nowrap px-3 py-1 bg-white border border-gray-300 rounded-full text-xs text-gray-600 hover:bg-gray-100">Sugerir texto relatório</button>
                  <button className="whitespace-nowrap px-3 py-1 bg-white border border-gray-300 rounded-full text-xs text-gray-600 hover:bg-gray-100">Criar lembrete cobrança</button>
                  <button className="whitespace-nowrap px-3 py-1 bg-white border border-gray-300 rounded-full text-xs text-gray-600 hover:bg-gray-100">Como cadastrar paciente?</button>
               </div>
               <div className="flex gap-2">
                  <input type="text" placeholder="Digite sua dúvida ou comando..." className="flex-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary" />
                  <button className="p-2 bg-primary text-white rounded-lg hover:bg-teal-700"><Send className="w-5 h-5" /></button>
               </div>
            </div>
         </div>
      </div>
   );
};

// ----------------------------------------------------------------------
// 7. SETTINGS SECTION
// ----------------------------------------------------------------------
const SettingsSection = ({ currentUser }: any) => {
   return (
      <div className="space-y-6 max-w-3xl">
         <h2 className="text-2xl font-bold text-gray-900">Configurações</h2>
         
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-6">
            <h3 className="font-bold text-gray-800 border-b border-gray-100 pb-2">Perfil Profissional</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div>
                  <label className="text-sm font-medium text-gray-700">Nome Completo</label>
                  <input type="text" className="w-full p-2 border rounded mt-1 bg-gray-50" defaultValue={currentUser?.name} />
               </div>
               <div>
                  <label className="text-sm font-medium text-gray-700">CRP</label>
                  <input type="text" className="w-full p-2 border rounded mt-1 bg-gray-50" defaultValue={currentUser?.crp} />
               </div>
               <div>
                  <label className="text-sm font-medium text-gray-700">Email Login</label>
                  <input type="text" className="w-full p-2 border rounded mt-1 bg-gray-50" defaultValue={currentUser?.email} disabled />
               </div>
            </div>
         </div>

         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-6">
            <h3 className="font-bold text-gray-800 border-b border-gray-100 pb-2">Configuração da Agenda</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div>
                  <label className="text-sm font-medium text-gray-700">Duração da Sessão (minutos)</label>
                  <input type="number" className="w-full p-2 border rounded mt-1" defaultValue={50} />
               </div>
               <div>
                  <label className="text-sm font-medium text-gray-700">Intervalo entre sessões (minutos)</label>
                  <input type="number" className="w-full p-2 border rounded mt-1" defaultValue={10} />
               </div>
            </div>
         </div>

         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-6">
            <h3 className="font-bold text-gray-800 border-b border-gray-100 pb-2">Assinatura PsiAgenda</h3>
            <div className="flex justify-between items-center">
               <div>
                  <p className="font-medium text-gray-900">Plano Atual</p>
                  <p className="text-sm text-gray-500">{currentUser?.subscriptionPlan === 'pro' ? 'Profissional' : 'Básico'}</p>
               </div>
               <button className="text-primary hover:underline text-sm font-medium">Gerenciar Assinatura</button>
            </div>
         </div>
      </div>
   );
};
