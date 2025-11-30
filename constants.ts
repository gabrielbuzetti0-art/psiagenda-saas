import { Plan, Psychologist, UserRole, Modality } from './types';

export const PLANS: Plan[] = [
  {
    id: 'basic',
    name: 'Plano Básico',
    price: 99.90,
    features: ['Agenda Simples', 'Prontuário Eletrônico', 'Até 20 pacientes'],
  },
  {
    id: 'pro',
    name: 'Plano Profissional',
    price: 189.90,
    features: ['Agenda Inteligente', 'Financeiro Completo', 'Pacientes Ilimitados', 'IA Assistente', 'Destaque no Marketplace'],
  },
];

export const MOCK_PSYCHOLOGISTS: Psychologist[] = [
  {
    id: 'psy_1',
    role: UserRole.PSYCHOLOGIST,
    name: 'Dra. Ana Silva',
    email: 'ana@psiagenda.com',
    crp: '06/12345',
    city: 'São Paulo',
    state: 'SP',
    phone: '(11) 99999-9999',
    modality: Modality.BOTH,
    specialties: ['Ansiedade', 'TCC', 'Depressão'],
    bio: 'Psicóloga com 10 anos de experiência em Terapia Cognitivo-Comportamental. Foco em ansiedade e desenvolvimento pessoal.',
    avatarUrl: 'https://picsum.photos/200/200?random=1',
    priceStart: 150,
    isPublic: true,
    subscriptionPlan: 'pro',
    availableSlots: [
      new Date(Date.now() + 86400000).toISOString(), // Tomorrow
      new Date(Date.now() + 172800000).toISOString(), // Day after
    ],
  },
  {
    id: 'psy_2',
    role: UserRole.PSYCHOLOGIST,
    name: 'Dr. Carlos Souza',
    email: 'carlos@psiagenda.com',
    crp: '05/54321',
    city: 'Rio de Janeiro',
    state: 'RJ',
    phone: '(21) 98888-8888',
    modality: Modality.ONLINE,
    specialties: ['Psicanálise', 'Luto', 'Relacionamentos'],
    bio: 'Especialista em Psicanálise Clínica. Atendimento acolhedor focado em ressignificação de traumas.',
    avatarUrl: 'https://picsum.photos/200/200?random=2',
    priceStart: 200,
    isPublic: true,
    subscriptionPlan: 'basic',
    availableSlots: [
      new Date(Date.now() + 86400000 * 3).toISOString(),
    ],
  },
  {
    id: 'psy_3',
    role: UserRole.PSYCHOLOGIST,
    name: 'Dra. Beatriz Oliveira',
    email: 'bia@psiagenda.com',
    crp: '04/99887',
    city: 'Belo Horizonte',
    state: 'MG',
    phone: '(31) 97777-7777',
    modality: Modality.PRESENTIAL,
    specialties: ['Infantil', 'Autismo', 'Orientação Parental'],
    bio: 'Focada no desenvolvimento infantil e suporte familiar.',
    avatarUrl: 'https://picsum.photos/200/200?random=3',
    priceStart: 180,
    isPublic: true,
    subscriptionPlan: 'pro',
    availableSlots: [],
  },
];
