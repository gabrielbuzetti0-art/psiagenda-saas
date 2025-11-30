
import React from 'react';
import { ArrowRight, Calendar, Users, Shield } from 'lucide-react';
import { RouterProps } from '../types';

export const Home: React.FC<RouterProps> = ({ navigate }) => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-600 to-teal-800 text-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2 space-y-6 text-center lg:text-left">
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
              Gestão completa para <span className="text-teal-200">Psicólogos</span> e acolhimento para <span className="text-teal-200">Pacientes</span>.
            </h1>
            <p className="text-lg text-teal-50 max-w-xl mx-auto lg:mx-0">
              O software tudo-em-um que organiza sua agenda, finanças e prontuários, enquanto facilita a jornada de terapia dos seus pacientes.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <button 
                onClick={() => navigate('signupPsychologist')} 
                className="px-8 py-4 bg-white text-teal-700 font-bold rounded-lg hover:bg-teal-50 shadow-lg transition transform hover:-translate-y-1"
              >
                Criar Conta Profissional
              </button>
              <button 
                onClick={() => navigate('loginPsychologist')} 
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition"
              >
                Sou Psicólogo
              </button>
            </div>
          </div>
          <div className="lg:w-1/2 relative">
             <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-2xl">
                {/* Abstract UI Mockup */}
                <div className="space-y-4">
                   <div className="h-8 w-32 bg-white/30 rounded"></div>
                   <div className="flex gap-4">
                      <div className="h-32 w-full bg-white/20 rounded-lg"></div>
                      <div className="h-32 w-full bg-white/20 rounded-lg"></div>
                   </div>
                   <div className="h-48 w-full bg-white/20 rounded-lg"></div>
                </div>
                <div className="absolute -bottom-6 -right-6 bg-yellow-400 text-teal-900 p-4 rounded-lg shadow-xl font-bold">
                   ⚡ +200% Produtividade
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Patient Callout */}
      <section className="bg-white py-16 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Você busca atendimento psicológico?</h2>
          <p className="text-gray-600 mb-8 text-lg">
            Encontre profissionais qualificados na nossa rede e agende sua consulta em minutos.
          </p>
          <div className="flex justify-center gap-4">
            <button onClick={() => navigate('findPsychologist')} className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full font-semibold hover:bg-teal-700 transition">
               Encontrar Psicóloga <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={() => navigate('loginPatient')} className="flex items-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-full font-semibold hover:bg-gray-50 transition">
               Já sou paciente
            </button>
          </div>
        </div>
      </section>

      {/* Features for Psychologists */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary font-semibold tracking-wider uppercase">Para Profissionais</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2">Sua clínica, simplificada.</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 bg-teal-100 text-teal-600 rounded-lg flex items-center justify-center mb-6">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Gestão de Agenda</h3>
              <p className="text-gray-600">Controle total dos seus horários. Permita que seus pacientes agendem online nos slots que você definir.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-6">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Portal do Paciente</h3>
              <p className="text-gray-600">Uma área exclusiva para seus pacientes acessarem documentos, tarefas e links de videochamada.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mb-6">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Segurança Total</h3>
              <p className="text-gray-600">Dados criptografados e conformidade com as normas de proteção de dados (LGPD) e conselhos de classe.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
