
import React, { useState, useMemo } from 'react';
import { useStore } from '../services/mockStore';
import { 
  Home, Calendar, FileText, CheckSquare, Target, DollarSign, User, Settings, 
  LogOut, Clock, MessageSquare, Download, Edit2, ChevronRight, Bell, Video
} from 'lucide-react';
import { RouterProps, AppointmentStatus, Patient, Task, Document } from '../types';

type Section = 'overview' | 'agenda' | 'documents' | 'plans' | 'activities' | 'finance' | 'profile' | 'settings';

export const PortalPatient: React.FC<RouterProps> = ({ navigate }) => {
  const { currentUser, logout, appointments, documents, tasks, actionPlans, notifications, signDocument, completeTask, requestReschedule, updatePatientProfile } = useStore();
  const [activeSection, setActiveSection] = useState<Section>('overview');

  const handleLogout = () => {
    logout();
    navigate('home');
  };

  // Filter data for logged in patient
  const myAppointments = useMemo(() => appointments.filter(a => a.patientId === currentUser?.id).sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime()), [appointments, currentUser?.id]);
  const myDocuments = useMemo(() => documents.filter(d => d.patientId === currentUser?.id), [documents, currentUser?.id]);
  const myTasks = useMemo(() => tasks.filter(t => t.patientId === currentUser?.id), [tasks, currentUser?.id]);
  const myPlans = useMemo(() => actionPlans.filter(p => p.patientId === currentUser?.id), [actionPlans, currentUser?.id]);
  const myNotifications = useMemo(() => notifications.filter(n => n.userId === currentUser?.id), [notifications, currentUser?.id]);

  const renderSection = () => {
    switch (activeSection) {
      case 'overview': return <OverviewSection myAppointments={myAppointments} myTasks={myTasks} myNotifications={myNotifications} navigate={setActiveSection} />;
      case 'agenda': return <AgendaSection myAppointments={myAppointments} requestReschedule={requestReschedule} />;
      case 'documents': return <DocumentsSection myDocuments={myDocuments} signDocument={signDocument} />;
      case 'plans': return <PlansSection myPlans={myPlans} myTasks={myTasks} />;
      case 'activities': return <ActivitiesSection myTasks={myTasks} myPlans={myPlans} completeTask={completeTask} />;
      case 'finance': return <FinanceSection myAppointments={myAppointments} />;
      case 'profile': return <ProfileSection currentUser={currentUser as Patient} updatePatientProfile={updatePatientProfile} />;
      case 'settings': return <SettingsSection currentUser={currentUser as Patient} updatePatientProfile={updatePatientProfile} />;
      default: return <OverviewSection myAppointments={myAppointments} myTasks={myTasks} myNotifications={myNotifications} navigate={setActiveSection} />;
    }
  };

  return (
    <div className="flex h-[calc(100vh-64px)] bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
        <div className="p-6 border-b border-gray-100 flex items-center gap-3">
           <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center text-teal-700 font-bold">
             {currentUser?.name.charAt(0)}
           </div>
           <div className="overflow-hidden">
             <p className="font-bold text-gray-900 truncate">{currentUser?.name}</p>
             <p className="text-xs text-gray-500">Paciente</p>
           </div>
        </div>
        <nav className="p-4 space-y-1 flex-1 overflow-y-auto">
          <NavItem active={activeSection === 'overview'} onClick={() => setActiveSection('overview')} icon={Home} label="Visão Geral" />
          <NavItem active={activeSection === 'agenda'} onClick={() => setActiveSection('agenda')} icon={Calendar} label="Minhas Sessões" />
          <NavItem active={activeSection === 'documents'} onClick={() => setActiveSection('documents')} icon={FileText} label="Documentos" />
          <NavItem active={activeSection === 'plans'} onClick={() => setActiveSection('plans')} icon={Target} label="Planos de Ação" />
          <NavItem active={activeSection === 'activities'} onClick={() => setActiveSection('activities')} icon={CheckSquare} label="Atividades / Tarefas" />
          <NavItem active={activeSection === 'finance'} onClick={() => setActiveSection('finance')} icon={DollarSign} label="Financeiro" />
          <NavItem active={activeSection === 'profile'} onClick={() => setActiveSection('profile')} icon={User} label="Meu Perfil" />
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
const OverviewSection = ({ myAppointments, myTasks, myNotifications, navigate }: any) => {
  const nextSession = myAppointments.find((a: any) => new Date(a.date) > new Date() && a.status !== AppointmentStatus.CANCELED);
  const pendingTasks = myTasks.filter((t: any) => !t.completed).length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Visão Geral</h1>
        <p className="text-gray-500">Bem-vindo à sua área de saúde emocional.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Next Session Card */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 col-span-1 md:col-span-2">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-primary" /> Próxima Sessão
          </h3>
          {nextSession ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-teal-50 p-4 rounded-lg border border-teal-100">
              <div className="mb-4 sm:mb-0">
                <p className="text-lg font-bold text-teal-900">
                  {new Date(nextSession.date).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
                </p>
                <p className="text-teal-700 flex items-center mt-1">
                  <Clock className="w-4 h-4 mr-1" />
                  {new Date(nextSession.date).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })} • {nextSession.locationLink ? 'Online' : 'Presencial'}
                </p>
              </div>
              <button 
                className="px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-teal-700 shadow-sm flex items-center justify-center gap-2"
                onClick={() => navigate('agenda')}
              >
                <Video className="w-4 h-4" /> Entrar na Sala
              </button>
            </div>
          ) : (
            <div className="text-gray-500 italic p-4 bg-gray-50 rounded-lg">Nenhuma sessão agendada.</div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
             <div className="flex items-center justify-between">
                <div>
                   <p className="text-sm text-gray-500">Atividades Pendentes</p>
                   <p className="text-3xl font-bold text-gray-900">{pendingTasks}</p>
                </div>
                <div className="p-3 bg-orange-100 text-orange-600 rounded-lg">
                   <CheckSquare className="w-6 h-6" />
                </div>
             </div>
             <button onClick={() => navigate('activities')} className="text-primary text-sm font-medium mt-3 hover:underline">Ver atividades</button>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div>
        <h3 className="font-bold text-gray-800 mb-4 flex items-center">
           <Bell className="w-5 h-5 mr-2 text-primary" /> Avisos e Mensagens
        </h3>
        <div className="space-y-3">
          {myNotifications.length > 0 ? (
            myNotifications.map((not: any) => (
               <div key={not.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-start gap-4">
                  <div className={`mt-1 w-2 h-2 rounded-full ${not.type === 'system' ? 'bg-blue-500' : 'bg-purple-500'}`}></div>
                  <div>
                     <h4 className="font-bold text-gray-900">{not.title}</h4>
                     <p className="text-gray-600 text-sm">{not.message}</p>
                     <p className="text-xs text-gray-400 mt-1">{new Date(not.date).toLocaleDateString()}</p>
                  </div>
               </div>
            ))
          ) : (
             <p className="text-gray-500">Sem novas notificações.</p>
          )}
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------
// 2. AGENDA SECTION
// ----------------------------------------------------------------------
const AgendaSection = ({ myAppointments, requestReschedule }: any) => {
  const now = new Date();
  const upcoming = myAppointments.filter((a: any) => new Date(a.date) >= now);
  const past = myAppointments.filter((a: any) => new Date(a.date) < now);

  const [rescheduleId, setRescheduleId] = useState<string | null>(null);
  const [reason, setReason] = useState('');
  const [prefTime, setPrefTime] = useState('');

  const handleRescheduleSubmit = () => {
    if (rescheduleId && reason) {
      requestReschedule(rescheduleId, reason, prefTime);
      setRescheduleId(null);
      setReason('');
      setPrefTime('');
    }
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-900">Minhas Sessões</h2>

      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">Próximas Sessões</h3>
        {upcoming.length > 0 ? (
          upcoming.map((appt: any) => (
            <div key={appt.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                   <span className="bg-teal-100 text-teal-800 text-xs font-bold px-2 py-1 rounded uppercase">
                     {appt.type || 'Sessão'}
                   </span>
                   <span className={`text-xs font-bold px-2 py-1 rounded uppercase ${appt.status === AppointmentStatus.CONFIRMED ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                     {appt.status}
                   </span>
                </div>
                <h4 className="text-xl font-bold text-gray-900">
                  {new Date(appt.date).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
                </h4>
                <p className="text-gray-600 flex items-center mt-1">
                  <Clock className="w-4 h-4 mr-1" />
                  {new Date(appt.date).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                </p>
                {appt.locationLink && (
                  <a href={appt.locationLink} target="_blank" rel="noreferrer" className="text-primary text-sm hover:underline mt-2 inline-block">
                    Link da Videochamada
                  </a>
                )}
              </div>
              
              <div className="flex flex-col gap-2 w-full md:w-auto">
                 {appt.status !== AppointmentStatus.CANCELED && (
                    <button 
                      onClick={() => setRescheduleId(appt.id)}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50"
                    >
                      Solicitar Remarcação
                    </button>
                 )}
                 <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-teal-700">
                   Confirmar Presença
                 </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 italic">Nenhuma sessão agendada.</p>
        )}
      </div>

      <div className="space-y-6 opacity-80">
        <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">Histórico</h3>
        {past.map((appt: any) => (
           <div key={appt.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200 flex justify-between items-center">
              <div>
                 <p className="font-bold text-gray-700">{new Date(appt.date).toLocaleDateString('pt-BR')}</p>
                 <p className="text-sm text-gray-500">{new Date(appt.date).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
              <span className="text-sm font-medium px-2 py-1 bg-gray-200 rounded text-gray-600">{appt.status}</span>
           </div>
        ))}
      </div>

      {/* Reschedule Modal */}
      {rescheduleId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
           <div className="bg-white p-6 rounded-xl w-full max-w-md">
              <h3 className="text-lg font-bold mb-4">Solicitar Remarcação</h3>
              <div className="space-y-4">
                 <div>
                    <label className="text-sm font-medium text-gray-700">Motivo</label>
                    <textarea 
                      className="w-full p-2 border rounded mt-1" 
                      rows={3}
                      value={reason}
                      onChange={e => setReason(e.target.value)}
                      placeholder="Imprevisto no trabalho..."
                    />
                 </div>
                 <div>
                    <label className="text-sm font-medium text-gray-700">Sugestão de novo horário</label>
                    <input 
                      type="text" 
                      className="w-full p-2 border rounded mt-1" 
                      value={prefTime}
                      onChange={e => setPrefTime(e.target.value)}
                      placeholder="Terça à tarde ou Quarta pela manhã"
                    />
                 </div>
                 <div className="flex justify-end gap-3 pt-2">
                    <button onClick={() => setRescheduleId(null)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Cancelar</button>
                    <button onClick={handleRescheduleSubmit} className="px-4 py-2 bg-primary text-white rounded hover:bg-teal-700">Enviar Solicitação</button>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

// ----------------------------------------------------------------------
// 3. DOCUMENTS SECTION
// ----------------------------------------------------------------------
const DocumentsSection = ({ myDocuments, signDocument }: any) => {
  const [signId, setSignId] = useState<string | null>(null);

  const handleSign = () => {
    if (signId) {
      signDocument(signId);
      setSignId(null);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Documentos</h2>
      <p className="text-gray-500">Contratos, relatórios e termos compartilhados pela sua psicóloga.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {myDocuments.map((doc: Document) => (
          <div key={doc.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
             <div>
                <div className="flex justify-between items-start mb-4">
                   <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                      <FileText className="w-6 h-6" />
                   </div>
                   <span className={`px-2 py-1 text-xs font-bold rounded uppercase ${
                      doc.status === 'signed' ? 'bg-green-100 text-green-800' : 
                      doc.status === 'sent' ? 'bg-orange-100 text-orange-800' : 'bg-gray-100'
                   }`}>
                      {doc.status === 'sent' ? 'Pendente Assinatura' : doc.status === 'signed' ? 'Assinado' : 'Leitura'}
                   </span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{doc.title}</h3>
                <p className="text-sm text-gray-500 mb-4">Enviado em: {new Date(doc.date).toLocaleDateString()}</p>
             </div>

             <div className="flex gap-2 mt-4 pt-4 border-t border-gray-50">
                <button className="flex-1 py-2 border border-gray-200 rounded text-gray-700 text-sm font-medium hover:bg-gray-50 flex items-center justify-center gap-2">
                   <Download className="w-4 h-4" /> Baixar PDF
                </button>
                {doc.status === 'sent' && (
                   <button 
                     onClick={() => setSignId(doc.id)}
                     className="flex-1 py-2 bg-primary text-white rounded text-sm font-medium hover:bg-teal-700 flex items-center justify-center gap-2"
                   >
                     <Edit2 className="w-4 h-4" /> Assinar
                   </button>
                )}
             </div>
          </div>
        ))}

        {myDocuments.length === 0 && (
           <div className="col-span-full p-10 text-center text-gray-400 border-2 border-dashed border-gray-200 rounded-xl">
             Nenhum documento recebido.
           </div>
        )}
      </div>

      {/* Signature Modal */}
      {signId && (
         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
            <div className="bg-white p-6 rounded-xl w-full max-w-lg">
               <h3 className="text-lg font-bold mb-4">Assinar Documento</h3>
               <p className="text-sm text-gray-600 mb-4">
                  Por favor, desenhe sua assinatura abaixo ou confirme para usar sua assinatura digital baseada no seu nome.
               </p>
               
               <div className="h-40 bg-gray-50 border-2 border-dashed border-gray-300 rounded mb-6 flex items-center justify-center text-gray-400">
                  (Área de assinatura digital simulada)
               </div>

               <div className="flex justify-end gap-3">
                  <button onClick={() => setSignId(null)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Cancelar</button>
                  <button onClick={handleSign} className="px-4 py-2 bg-primary text-white rounded hover:bg-teal-700">Confirmar Assinatura</button>
               </div>
            </div>
         </div>
      )}
    </div>
  );
};

// ----------------------------------------------------------------------
// 4. PLANS SECTION
// ----------------------------------------------------------------------
const PlansSection = ({ myPlans, myTasks }: any) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Planos de Ação</h2>
      
      {myPlans.map((plan: any) => {
         const planTasks = myTasks.filter((t: any) => t.planId === plan.id);
         const completedTasks = planTasks.filter((t: any) => t.completed).length;
         const progress = planTasks.length > 0 ? Math.round((completedTasks / planTasks.length) * 100) : 0;

         return (
            <div key={plan.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
               <div className="p-6 border-b border-gray-50">
                  <div className="flex justify-between items-start mb-4">
                     <div>
                        <h3 className="text-xl font-bold text-gray-900">{plan.title}</h3>
                        <p className="text-gray-500 text-sm mt-1">{plan.description}</p>
                     </div>
                     <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold uppercase">
                        {plan.status === 'active' ? 'Em andamento' : 'Concluído'}
                     </span>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="mt-4">
                     <div className="flex justify-between text-xs font-medium text-gray-600 mb-1">
                        <span>Progresso</span>
                        <span>{progress}%</span>
                     </div>
                     <div className="w-full bg-gray-100 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
                     </div>
                  </div>
               </div>

               <div className="p-6 bg-gray-50">
                  <h4 className="font-bold text-gray-800 mb-3 text-sm uppercase tracking-wide">Objetivos</h4>
                  <ul className="space-y-2">
                     {plan.objectives.map((obj: string, i: number) => (
                        <li key={i} className="flex items-start text-sm text-gray-600">
                           <Target className="w-4 h-4 text-primary mr-2 mt-0.5" />
                           {obj}
                        </li>
                     ))}
                  </ul>
               </div>
            </div>
         );
      })}

      {myPlans.length === 0 && (
         <div className="p-10 text-center text-gray-400 border-2 border-dashed border-gray-200 rounded-xl">
           Você ainda não possui planos de ação ativos.
         </div>
      )}
    </div>
  );
};

// ----------------------------------------------------------------------
// 5. ACTIVITIES SECTION
// ----------------------------------------------------------------------
const ActivitiesSection = ({ myTasks, myPlans, completeTask }: any) => {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [comment, setComment] = useState('');

  const handleComplete = () => {
    if (selectedTask) {
       completeTask(selectedTask.id, comment);
       setSelectedTask(null);
       setComment('');
    }
  };

  return (
    <div className="space-y-6">
       <h2 className="text-2xl font-bold text-gray-900">Atividades & Tarefas</h2>

       <div className="grid gap-4">
         {myTasks.map((task: Task) => {
            const plan = myPlans.find((p: any) => p.id === task.planId);
            return (
               <div key={task.id} className={`bg-white p-6 rounded-xl shadow-sm border-l-4 ${task.completed ? 'border-l-green-500 opacity-70' : 'border-l-orange-500'} flex justify-between items-center`}>
                  <div>
                     <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-gray-900">{task.title}</h3>
                        {plan && <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{plan.title}</span>}
                     </div>
                     <p className="text-sm text-gray-500 mb-2">{task.description}</p>
                     <p className="text-xs text-gray-400">Vencimento: {new Date(task.dueDate).toLocaleDateString()}</p>
                     
                     {task.completed && task.patientComments && (
                        <div className="mt-3 text-sm bg-gray-50 p-2 rounded text-gray-600 italic border-l-2 border-gray-300">
                           " {task.patientComments} "
                        </div>
                     )}
                  </div>

                  {!task.completed ? (
                     <button 
                        onClick={() => setSelectedTask(task)}
                        className="px-4 py-2 border border-primary text-primary rounded-lg text-sm font-medium hover:bg-teal-50"
                     >
                        Concluir
                     </button>
                  ) : (
                     <div className="flex items-center text-green-600 font-bold text-sm">
                        <CheckSquare className="w-5 h-5 mr-1" /> Concluída
                     </div>
                  )}
               </div>
            );
         })}
       </div>

       {/* Complete Task Modal */}
       {selectedTask && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
             <div className="bg-white p-6 rounded-xl w-full max-w-md">
                <h3 className="text-lg font-bold mb-4">Concluir Atividade</h3>
                <p className="text-gray-900 font-medium mb-4">{selectedTask.title}</p>
                
                <div className="mb-4">
                   <label className="text-sm text-gray-600 block mb-1">Como foi realizar essa atividade? (Opcional)</label>
                   <textarea 
                     className="w-full p-2 border rounded" 
                     rows={3}
                     value={comment}
                     onChange={e => setComment(e.target.value)}
                     placeholder="Escreva seus comentários aqui..."
                   />
                </div>

                <div className="flex justify-end gap-3">
                   <button onClick={() => setSelectedTask(null)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Cancelar</button>
                   <button onClick={handleComplete} className="px-4 py-2 bg-primary text-white rounded hover:bg-teal-700">Marcar como Concluída</button>
                </div>
             </div>
          </div>
       )}
    </div>
  );
};

// ----------------------------------------------------------------------
// 6. FINANCE SECTION
// ----------------------------------------------------------------------
const FinanceSection = ({ myAppointments }: any) => {
  return (
    <div className="space-y-6">
       <h2 className="text-2xl font-bold text-gray-900">Financeiro</h2>
       
       <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-100 font-bold bg-gray-50 text-gray-700">Histórico de Pagamentos</div>
          <table className="w-full text-left text-sm">
             <thead className="bg-white text-gray-500 border-b border-gray-100">
               <tr>
                 <th className="px-6 py-3">Data</th>
                 <th className="px-6 py-3">Descrição</th>
                 <th className="px-6 py-3">Valor</th>
                 <th className="px-6 py-3">Status</th>
                 <th className="px-6 py-3 text-right">Recibo</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-gray-100">
               {myAppointments
                 .filter((a: any) => a.status === AppointmentStatus.COMPLETED)
                 .map((appt: any) => (
                   <tr key={appt.id}>
                     <td className="px-6 py-4">{new Date(appt.date).toLocaleDateString()}</td>
                     <td className="px-6 py-4">{appt.type || 'Sessão de Terapia'}</td>
                     <td className="px-6 py-4">R$ {appt.value.toFixed(2)}</td>
                     <td className="px-6 py-4">
                        {appt.paid ? (
                           <span className="text-green-600 font-bold">Pago</span>
                        ) : (
                           <span className="text-orange-500 font-bold">Pendente</span>
                        )}
                     </td>
                     <td className="px-6 py-4 text-right">
                        {appt.paid && (
                           <button className="text-primary hover:underline flex items-center justify-end w-full">
                              <Download className="w-3 h-3 mr-1" /> PDF
                           </button>
                        )}
                     </td>
                   </tr>
                 ))}
               {myAppointments.filter((a: any) => a.status === AppointmentStatus.COMPLETED).length === 0 && (
                  <tr><td colSpan={5} className="p-6 text-center text-gray-500">Nenhum registro financeiro disponível.</td></tr>
               )}
             </tbody>
          </table>
       </div>
    </div>
  );
};

// ----------------------------------------------------------------------
// 7. PROFILE SECTION
// ----------------------------------------------------------------------
const ProfileSection = ({ currentUser, updatePatientProfile }: { currentUser: Patient, updatePatientProfile: any }) => {
  const [formData, setFormData] = useState({
     name: currentUser.name,
     email: currentUser.email,
     phone: currentUser.phone || '',
     address: currentUser.address || ''
  });

  const handleSave = () => {
    updatePatientProfile(currentUser.id, formData);
    alert("Perfil atualizado com sucesso!");
  };

  return (
    <div className="space-y-6 max-w-2xl">
       <h2 className="text-2xl font-bold text-gray-900">Meu Perfil</h2>
       
       <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-700">Nome Completo</label>
                <input type="text" className="w-full p-2 border rounded mt-1" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
             </div>
             <div>
                <label className="text-sm font-medium text-gray-700">Email</label>
                <input type="email" className="w-full p-2 border rounded mt-1 bg-gray-50" value={formData.email} disabled />
             </div>
             <div>
                <label className="text-sm font-medium text-gray-700">Telefone</label>
                <input type="text" className="w-full p-2 border rounded mt-1" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
             </div>
             <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-700">Endereço (Para Recibos)</label>
                <input type="text" className="w-full p-2 border rounded mt-1" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
             </div>
          </div>
          <div className="pt-4 flex justify-end">
             <button onClick={handleSave} className="px-6 py-2 bg-primary text-white rounded-lg font-medium hover:bg-teal-700">Salvar Alterações</button>
          </div>
       </div>
    </div>
  );
};

// ----------------------------------------------------------------------
// 8. SETTINGS SECTION
// ----------------------------------------------------------------------
const SettingsSection = ({ currentUser, updatePatientProfile }: { currentUser: Patient, updatePatientProfile: any }) => {
  const [notifications, setNotifications] = useState(currentUser.notifications || { activities: true, documents: true, sessions: true });

  const handleToggle = (key: keyof typeof notifications) => {
     const newState = { ...notifications, [key]: !notifications[key] };
     setNotifications(newState);
     updatePatientProfile(currentUser.id, { notifications: newState });
  };

  return (
    <div className="space-y-6 max-w-2xl">
       <h2 className="text-2xl font-bold text-gray-900">Configurações</h2>
       
       <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
          <h3 className="font-bold text-gray-800 border-b pb-2">Notificações</h3>
          <div className="space-y-4">
             <div className="flex items-center justify-between">
                <span>Receber avisos de atividades</span>
                <button 
                  onClick={() => handleToggle('activities')}
                  className={`w-12 h-6 rounded-full transition-colors ${notifications.activities ? 'bg-primary' : 'bg-gray-300'} relative`}
                >
                   <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${notifications.activities ? 'left-7' : 'left-1'}`}></div>
                </button>
             </div>
             <div className="flex items-center justify-between">
                <span>Receber avisos de documentos</span>
                <button 
                  onClick={() => handleToggle('documents')}
                  className={`w-12 h-6 rounded-full transition-colors ${notifications.documents ? 'bg-primary' : 'bg-gray-300'} relative`}
                >
                   <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${notifications.documents ? 'left-7' : 'left-1'}`}></div>
                </button>
             </div>
             <div className="flex items-center justify-between">
                <span>Lembretes de sessão</span>
                <button 
                  onClick={() => handleToggle('sessions')}
                  className={`w-12 h-6 rounded-full transition-colors ${notifications.sessions ? 'bg-primary' : 'bg-gray-300'} relative`}
                >
                   <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${notifications.sessions ? 'left-7' : 'left-1'}`}></div>
                </button>
             </div>
          </div>
       </div>

       <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-4">
          <h3 className="font-bold text-gray-800 border-b pb-2">Segurança</h3>
          <button className="w-full text-left py-2 text-gray-700 hover:text-primary transition font-medium">Alterar Senha</button>
          <button className="w-full text-left py-2 text-red-600 hover:text-red-700 transition font-medium">Solicitar Exclusão de Conta</button>
       </div>
    </div>
  );
};
