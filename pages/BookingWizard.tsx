
import React, { useState } from 'react';
import { useStore } from '../services/mockStore';
import { CheckCircle, Calendar, CreditCard, User, Loader2 } from 'lucide-react';
import { UserRole, RouterProps } from '../types';

export const BookingWizard: React.FC<RouterProps> = ({ navigate, params }) => {
  const { id } = params || {};
  const { getPsychologistById, currentUser, login, registerPatient, createAppointment } = useStore();
  
  const psychologist = getPsychologistById(id || '');

  const [step, setStep] = useState(1);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  
  // Inline Auth State
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [authError, setAuthError] = useState('');

  // Payment State
  const [isProcessing, setIsProcessing] = useState(false);

  if (!psychologist) return <div className="p-10">Profissional não encontrado.</div>;

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    
    if (isRegistering) {
      if (!authName || !authEmail || !authPassword) {
        setAuthError('Preencha todos os campos.');
        return;
      }
      registerPatient({ 
        name: authName, 
        email: authEmail, 
        password: authPassword, 
        psychologistId: psychologist.id 
      });
      setStep(3);
    } else {
      const success = login(authEmail, UserRole.PATIENT);
      if (success) {
        setStep(3);
      } else {
        setAuthError('Credenciais inválidas.');
      }
    }
  };

  const handlePayment = () => {
    if (!selectedSlot || !currentUser) return;
    
    setIsProcessing(true);
    
    setTimeout(() => {
      createAppointment({
        psychologistId: psychologist.id,
        patientId: currentUser.id,
        date: selectedSlot,
        value: psychologist.priceStart,
      });
      setIsProcessing(false);
      setStep(4); // Success
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4">
        {/* Progress Steps */}
        <div className="mb-8">
           <div className="flex items-center justify-between relative">
              <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-gray-200 -z-10"></div>
              {[1, 2, 3].map((s) => (
                <div key={s} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= s ? 'bg-primary text-white' : 'bg-white text-gray-400 border border-gray-200'}`}>
                  {step > s ? <CheckCircle className="w-6 h-6" /> : s}
                </div>
              ))}
           </div>
           <div className="flex justify-between text-xs text-gray-500 mt-2 font-medium">
             <span>Horário</span>
             <span>Identificação</span>
             <span>Pagamento</span>
           </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Header Summary */}
          <div className="bg-slate-900 text-white p-6 flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Agendando com</p>
              <h2 className="text-xl font-bold">{psychologist.name}</h2>
            </div>
            <div className="text-right">
              <p className="text-slate-400 text-sm">Valor</p>
              <p className="text-xl font-bold text-teal-400">R$ {psychologist.priceStart}</p>
            </div>
          </div>

          <div className="p-8">
            {/* STEP 1: Select Slot */}
            {step === 1 && (
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <Calendar className="w-5 h-5 mr-2 text-primary" /> Escolha o horário
                </h3>
                {psychologist.availableSlots.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {psychologist.availableSlots.map(slot => (
                      <button
                        key={slot}
                        onClick={() => setSelectedSlot(slot)}
                        className={`p-4 rounded-lg border-2 text-center transition ${
                          selectedSlot === slot 
                            ? 'border-primary bg-teal-50 text-primary font-bold' 
                            : 'border-gray-200 hover:border-teal-200 text-gray-700'
                        }`}
                      >
                        <div className="text-lg font-semibold">{new Date(slot).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}</div>
                        <div className="text-sm">{new Date(slot).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</div>
                      </button>
                    ))}
                  </div>
                ) : (
                   <p className="text-center text-gray-500 py-10">Não há horários disponíveis no momento.</p>
                )}
                
                <div className="mt-8 flex justify-end">
                   <button 
                    disabled={!selectedSlot}
                    onClick={() => {
                      if (currentUser && currentUser.role === UserRole.PATIENT) {
                        setStep(3);
                      } else {
                        setStep(2);
                      }
                    }}
                    className="px-8 py-3 bg-primary text-white rounded-lg font-bold disabled:opacity-50 hover:bg-teal-700 transition"
                   >
                     Continuar
                   </button>
                </div>
              </div>
            )}

            {/* STEP 2: Identification */}
            {step === 2 && (
              <div>
                 <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <User className="w-5 h-5 mr-2 text-primary" /> Identificação
                </h3>
                
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 max-w-md mx-auto">
                   <div className="flex border-b border-gray-200 mb-6">
                      <button 
                        className={`flex-1 py-2 text-sm font-bold ${!isRegistering ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}
                        onClick={() => setIsRegistering(false)}
                      >
                        Já tenho conta
                      </button>
                      <button 
                        className={`flex-1 py-2 text-sm font-bold ${isRegistering ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}
                        onClick={() => setIsRegistering(true)}
                      >
                        Criar conta rápida
                      </button>
                   </div>

                   <form onSubmit={handleAuth} className="space-y-4">
                      {isRegistering && (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                          <input 
                            type="text" 
                            className="w-full p-2 border border-gray-300 rounded"
                            value={authName}
                            onChange={(e) => setAuthName(e.target.value)}
                            required
                          />
                        </div>
                      )}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
                        <input 
                          type="email" 
                          className="w-full p-2 border border-gray-300 rounded"
                          value={authEmail}
                          onChange={(e) => setAuthEmail(e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
                        <input 
                          type="password" 
                          className="w-full p-2 border border-gray-300 rounded"
                          value={authPassword}
                          onChange={(e) => setAuthPassword(e.target.value)}
                          required
                        />
                      </div>

                      {authError && <p className="text-red-500 text-sm">{authError}</p>}

                      <button type="submit" className="w-full py-3 bg-primary text-white font-bold rounded-lg hover:bg-teal-700 mt-4">
                        {isRegistering ? 'Criar conta e Continuar' : 'Entrar e Continuar'}
                      </button>
                   </form>
                </div>
                <div className="mt-6 flex justify-start">
                   <button onClick={() => setStep(1)} className="text-gray-500 hover:text-gray-900 text-sm">Voltar</button>
                </div>
              </div>
            )}

            {/* STEP 3: Payment */}
            {step === 3 && (
              <div>
                 <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <CreditCard className="w-5 h-5 mr-2 text-primary" /> Pagamento da Sessão
                </h3>
                
                <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg mb-6">
                   <p className="text-sm text-yellow-800">
                     <strong>Resumo:</strong> Consulta com {psychologist.name} dia {selectedSlot && new Date(selectedSlot).toLocaleDateString()} às {selectedSlot && new Date(selectedSlot).toLocaleTimeString()}.
                   </p>
                </div>

                <div className="border border-gray-200 rounded-xl p-4 space-y-4">
                   <div className="flex items-center gap-4 p-4 border rounded-lg cursor-pointer hover:border-primary bg-white">
                      <div className="w-6 h-6 rounded-full border-2 border-primary flex items-center justify-center">
                        <div className="w-3 h-3 bg-primary rounded-full"></div>
                      </div>
                      <span className="font-medium">Cartão de Crédito (Mock)</span>
                   </div>
                   <div className="flex items-center gap-4 p-4 border rounded-lg cursor-pointer hover:border-primary bg-white opacity-60">
                      <div className="w-6 h-6 rounded-full border-2 border-gray-300"></div>
                      <span className="font-medium">PIX (Indisponível na demo)</span>
                   </div>
                </div>

                <div className="mt-8 flex justify-between items-center">
                   <button onClick={() => setStep(2)} className="text-gray-500 hover:text-gray-900">Voltar</button>
                   <button 
                    onClick={handlePayment}
                    disabled={isProcessing}
                    className="px-8 py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition flex items-center"
                   >
                     {isProcessing && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                     Pagar e Confirmar R$ {psychologist.priceStart}
                   </button>
                </div>
              </div>
            )}

            {/* STEP 4: Success */}
            {step === 4 && (
              <div className="text-center py-10">
                 <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10" />
                 </div>
                 <h2 className="text-3xl font-bold text-gray-900 mb-4">Agendamento Confirmado!</h2>
                 <p className="text-gray-600 mb-8 max-w-md mx-auto">
                   Sua consulta foi agendada com sucesso. Você pode acessar os detalhes e o link da videochamada no seu portal.
                 </p>
                 <button 
                   onClick={() => navigate('portalPatient')}
                   className="px-8 py-3 bg-primary text-white rounded-lg font-bold hover:bg-teal-700 transition"
                 >
                   Acessar Portal do Paciente
                 </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
