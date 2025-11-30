
import React, { useState, useMemo } from 'react';
import { useStore } from '../services/mockStore';
import { Modality, RouterProps } from '../types';
import { MapPin, Search, DollarSign, Calendar } from 'lucide-react';

export const FindPsychologist: React.FC<RouterProps> = ({ navigate }) => {
  const { psychologists } = useStore();
  
  // Filters State
  const [searchName, setSearchName] = useState('');
  const [selectedModality, setSelectedModality] = useState<string>('all');
  
  // Filter Logic
  const filteredPsychologists = useMemo(() => {
    return psychologists.filter(psy => {
      if (!psy.isPublic) return false;
      
      const matchesName = psy.name.toLowerCase().includes(searchName.toLowerCase()) || 
                          psy.specialties.some(s => s.toLowerCase().includes(searchName.toLowerCase()));
      
      const matchesModality = selectedModality === 'all' || 
                              psy.modality === Modality.BOTH || 
                              psy.modality === selectedModality;

      return matchesName && matchesModality;
    });
  }, [psychologists, searchName, selectedModality]);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header / Search Bar */}
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Encontre sua Psicóloga</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Nome, especialidade ou abordagem..." 
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
              />
            </div>
            <div>
              <select 
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                value={selectedModality}
                onChange={(e) => setSelectedModality(e.target.value)}
              >
                <option value="all">Todas as modalidades</option>
                <option value={Modality.ONLINE}>Online</option>
                <option value={Modality.PRESENTIAL}>Presencial</option>
                <option value={Modality.BOTH}>Ambos</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPsychologists.map((psy) => (
            <div key={psy.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition duration-300 overflow-hidden border border-gray-100 flex flex-col">
              <div className="p-6 flex-grow">
                <div className="flex items-start gap-4 mb-4">
                  <img src={psy.avatarUrl} alt={psy.name} className="w-16 h-16 rounded-full object-cover border-2 border-teal-100" />
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{psy.name}</h3>
                    <p className="text-xs text-gray-500">CRP: {psy.crp}</p>
                    <div className="flex items-center text-sm text-gray-600 mt-1">
                      <MapPin className="w-3 h-3 mr-1" />
                      {psy.city}/{psy.state}
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {psy.specialties.slice(0, 3).map((spec, i) => (
                      <span key={i} className="px-2 py-1 bg-teal-50 text-teal-700 text-xs font-medium rounded-md">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-sm text-gray-600 line-clamp-3 mb-4">
                  {psy.bio}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-700 border-t pt-4 border-gray-100">
                  <div className="flex items-center">
                    <DollarSign className="w-4 h-4 text-green-600" />
                    <span className="font-semibold ml-1">R$ {psy.priceStart}</span>
                    <span className="text-xs text-gray-400 ml-1">/sessão</span>
                  </div>
                  <div className="flex items-center text-primary">
                     <Calendar className="w-4 h-4 mr-1" />
                     <span>Agenda aberta</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gray-50 border-t border-gray-100">
                <button 
                  onClick={() => navigate('psychologistProfile', { id: psy.id })}
                  className="block w-full py-2.5 text-center bg-white border border-primary text-primary hover:bg-primary hover:text-white rounded-lg font-medium transition cursor-pointer"
                >
                  Ver Perfil
                </button>
              </div>
            </div>
          ))}
          
          {filteredPsychologists.length === 0 && (
            <div className="col-span-full text-center py-20">
              <p className="text-gray-500 text-lg">Nenhum profissional encontrado com os filtros selecionados.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
