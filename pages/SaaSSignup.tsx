
import React, { useState } from 'react';
import { useStore } from '../services/mockStore';
import { PLANS } from '../constants';
import { Modality, RouterProps } from '../types';
import { Check, ShieldCheck, Loader2 } from 'lucide-react';

export const SaaSSignup: React.FC<RouterProps> = ({ navigate }) => {
  const { registerPsychologist } = useStore();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    crp: '',
    city: '',
    state: '',
    phone: '',
    modality: Modality.ONLINE,
    specialties: '',
    isPublic: true,
    planId: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
       registerPsychologist({
         name: formData.name,
         email: formData.email,
         password: formData.password,
         crp: formData.crp,
         city: formData.city,
         state: formData.state,
         phone: formData.phone,
         modality: formData.modality as Modality,
         specialties: formData.specialties.split(',').map(s => s.trim()),
         bio: "Olá, sou novo na plataforma PsiAgenda.",
         avatarUrl: `https://ui-avatars.com/api/?name=${formData.name}&background=random`,
         priceStart: 150,
         isPublic: formData.isPublic,
         subscriptionPlan: formData.planId,
         availableSlots: []
       });
       setIsLoading(false);
       navigate('portalPsychologist');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center pt-10 pb-20">
      <div className="w-full max-w-4xl px-4">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900">Junte-se à PsiAgenda</h1>
          <p className="text-gray-600 mt-2">Comece a gerenciar seu consultório de forma profissional.</p>
        </div>

        {/* Wizard Steps Indicator */}
        <div className="flex justify-center mb-8">
           <div className="flex items-center gap-2">
              <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 1 ? 'bg-primary text-white' : 'bg-gray-200'}`}>1</span>
              <div className="w-12 h-1 bg-gray-200">
                <div className={`h-full bg-primary transition-all ${step > 1 ? 'w-full' : 'w-0'}`}></div>
              </div>
              <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 2 ? 'bg-primary text-white' : 'bg-gray-200'}`}>2</span>
              <div className="w-12 h-1 bg-gray-200">
                <div className={`h-full bg-primary transition-all ${step > 2 ? 'w-full' : 'w-0'}`}></div>
              </div>
              <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 3 ? 'bg-primary text-white' : 'bg-gray-200'}`}>3</span>
           </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          
          {/* STEP 1: Account Info */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">Dados da Conta</h2>
              <div className="grid grid-cols-1 gap-6">
                <div>
                   <label className="block text-sm font-medium text-gray-700">Nome Completo</label>
                   <input name="name" value={formData.name} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary p-3 border" placeholder="Ex: Dra. Maria" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700">E-mail</label>
                   <input name="email" value={formData.email} onChange={handleChange} type="email" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary p-3 border" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700">Senha</label>
                   <input name="password" value={formData.password} onChange={handleChange} type="password" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary p-3 border" />
                </div>
              </div>
              <div className="flex justify-end pt-4">
                <button 
                  onClick={() => setStep(2)}
                  disabled={!formData.name || !formData.email || !formData.password}
                  className="px-8 py-3 bg-primary text-white rounded-lg font-bold hover:bg-teal-700 disabled:opacity-50"
                >
                  Continuar
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Professional Info */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">Dados Profissionais</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                   <label className="block text-sm font-medium text-gray-700">CRP</label>
                   <input name="crp" value={formData.crp} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary p-3 border" placeholder="00/00000" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700">Telefone</label>
                   <input name="phone" value={formData.phone} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary p-3 border" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700">Cidade</label>
                   <input name="city" value={formData.city} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary p-3 border" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700">Estado</label>
                   <input name="state" value={formData.state} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary p-3 border" />
                </div>
                <div className="md:col-span-2">
                   <label className="block text-sm font-medium text-gray-700">Especialidades (separadas por vírgula)</label>
                   <input name="specialties" value={formData.specialties} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary p-3 border" placeholder="Ansiedade, TCC, Infantil..." />
                </div>
                <div className="md:col-span-2">
                   <label className="block text-sm font-medium text-gray-700">Modalidade</label>
                   <select name="modality" value={formData.modality} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary p-3 border bg-white">
                      <option value={Modality.ONLINE}>Online</option>
                      <option value={Modality.PRESENTIAL}>Presencial</option>
                      <option value={Modality.BOTH}>Híbrido (Ambos)</option>
                   </select>
                </div>
              </div>
              <div className="flex justify-between pt-4">
                <button onClick={() => setStep(1)} className="text-gray-500 hover:text-gray-900">Voltar</button>
                <button 
                  onClick={() => setStep(3)}
                  disabled={!formData.crp || !formData.city}
                  className="px-8 py-3 bg-primary text-white rounded-lg font-bold hover:bg-teal-700 disabled:opacity-50"
                >
                  Ver Planos
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Plan & Payment */}
          {step === 3 && (
            <div className="space-y-8">
              <h2 className="text-2xl font-bold text-center text-gray-900">Escolha seu Plano</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                {PLANS.map(plan => (
                  <div 
                    key={plan.id}
                    onClick={() => setFormData(p => ({ ...p, planId: plan.id }))}
                    className={`border-2 rounded-xl p-6 cursor-pointer transition ${formData.planId === plan.id ? 'border-primary bg-teal-50 shadow-md' : 'border-gray-200 hover:border-gray-300'}`}
                  >
                    <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                    <p className="text-2xl font-bold text-primary mt-2">R$ {plan.price.toFixed(2)}<span className="text-sm font-normal text-gray-500">/mês</span></p>
                    <ul className="mt-4 space-y-2">
                       {plan.features.map((feat, i) => (
                         <li key={i} className="flex items-center text-sm text-gray-600">
                           <Check className="w-4 h-4 text-green-500 mr-2" />
                           {feat}
                         </li>
                       ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="bg-gray-50 p-4 rounded-lg flex items-start gap-3">
                 <input 
                  type="checkbox" 
                  checked={formData.isPublic}
                  onChange={(e) => setFormData(p => ({ ...p, isPublic: e.target.checked }))}
                  className="mt-1 h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                 />
                 <label className="text-sm text-gray-700">
                   <strong>Quero aparecer no "Encontrar Psicóloga".</strong> Isso permite que pacientes encontrem seu perfil publicamente na nossa plataforma.
                 </label>
              </div>

              <div className="pt-4 border-t border-gray-100">
                 <h4 className="font-bold text-gray-900 mb-4 flex items-center"><ShieldCheck className="w-5 h-5 mr-2" />Pagamento Seguro (Simulação)</h4>
                 <p className="text-sm text-gray-500 mb-4">Para fins de demonstração, nenhum valor será cobrado.</p>
                 
                 <div className="flex justify-between items-center">
                    <button onClick={() => setStep(2)} className="text-gray-500 hover:text-gray-900">Voltar</button>
                    <button 
                      onClick={handleSubmit}
                      disabled={!formData.planId || isLoading}
                      className="px-8 py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 disabled:opacity-50 flex items-center"
                    >
                      {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                      Finalizar Assinatura
                    </button>
                 </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
