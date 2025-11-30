
import React from 'react';
import { useStore } from '../services/mockStore';
import { MapPin, Award, BookOpen, Clock, Calendar } from 'lucide-react';
import { RouterProps } from '../types';

export const PsychologistProfile: React.FC<RouterProps> = ({ navigate, params }) => {
  const { id } = params || {};
  const { getPsychologistById } = useStore();
  
  const psychologist = getPsychologistById(id || '');

  if (!psychologist) {
    return (
      <div className="p-10 text-center">
        <p className="text-gray-600 mb-4">Profissional não encontrado.</p>
        <button onClick={() => navigate('findPsychologist')} className="text-primary hover:underline">
          Voltar para busca
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Profile Header Card */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6">
          <div className="h-32 bg-gradient-to-r from-teal-600 to-teal-400"></div>
          <div className="px-8 pb-8 relative">
            <div className="flex flex-col md:flex-row items-end md:items-center -mt-12 mb-6">
              <img 
                src={psychologist.avatarUrl} 
                alt={psychologist.name} 
                className="w-32 h-32 rounded-full border-4 border-white shadow-md"
              />
              <div className="mt-4 md:mt-0 md:ml-6 flex-grow">
                <h1 className="text-3xl font-bold text-gray-900">{psychologist.name}</h1>
                <p className="text-gray-600">CRP: {psychologist.crp} • {psychologist.modality}</p>
              </div>
              <div className="mt-6 md:mt-0">
                <button 
                  onClick={() => navigate('booking', { id: psychologist.id })}
                  className="inline-flex items-center px-6 py-3 bg-primary text-white text-lg font-bold rounded-lg hover:bg-teal-700 transition shadow-lg"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Agendar Consulta
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-gray-100">
               <div>
                 <div className="flex items-center text-gray-500 mb-2">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span className="text-sm font-semibold uppercase tracking-wide">Localização</span>
                 </div>
                 <p className="text-gray-900">{psychologist.city}, {psychologist.state}</p>
               </div>
               <div>
                 <div className="flex items-center text-gray-500 mb-2">
                    <Clock className="w-4 h-4 mr-2" />
                    <span className="text-sm font-semibold uppercase tracking-wide">Sessão</span>
                 </div>
                 <p className="text-gray-900">50 minutos</p>
               </div>
               <div>
                 <div className="flex items-center text-gray-500 mb-2">
                    <Award className="w-4 h-4 mr-2" />
                    <span className="text-sm font-semibold uppercase tracking-wide">Valor</span>
                 </div>
                 <p className="text-gray-900 font-bold text-lg">A partir de R$ {psychologist.priceStart}</p>
               </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left Column: Info */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white p-8 rounded-xl shadow-sm">
               <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                 <BookOpen className="w-5 h-5 mr-2 text-primary" />
                 Sobre
               </h2>
               <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                 {psychologist.bio}
               </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm">
               <h2 className="text-xl font-bold text-gray-900 mb-4">Especialidades</h2>
               <div className="flex flex-wrap gap-2">
                 {psychologist.specialties.map((spec, i) => (
                   <span key={i} className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                     {spec}
                   </span>
                 ))}
               </div>
            </div>
          </div>

          {/* Right Column: Quick Availability Preview */}
          <div className="md:col-span-1">
             <div className="bg-white p-6 rounded-xl shadow-sm sticky top-24">
                <h3 className="font-bold text-gray-900 mb-4">Próximos horários livres</h3>
                {psychologist.availableSlots.length > 0 ? (
                  <div className="space-y-2">
                    {psychologist.availableSlots.slice(0, 3).map((slot, i) => (
                      <div key={i} className="p-3 border border-teal-100 bg-teal-50 rounded-lg text-center text-teal-800 font-medium text-sm">
                        {new Date(slot).toLocaleDateString('pt-BR')} às {new Date(slot).toLocaleTimeString('pt-BR', {hour: '2-digit', minute:'2-digit'})}
                      </div>
                    ))}
                    <button 
                      onClick={() => navigate('booking', { id: psychologist.id })}
                      className="block w-full text-center py-2 text-primary text-sm hover:underline mt-2"
                    >
                      Ver todos horários
                    </button>
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">Agenda sem horários próximos. Entre em contato.</p>
                )}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
