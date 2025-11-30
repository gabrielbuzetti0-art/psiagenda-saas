
import React from 'react';
import { useStore } from '../services/mockStore';
import { UserRole, Page } from '../types';
import { Menu, X, LogOut } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  navigate: (page: Page) => void;
  currentPage: Page;
}

export const Layout: React.FC<LayoutProps> = ({ children, navigate, currentPage }) => {
  const { currentUser, logout } = useStore();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate('home');
  };

  const isPortal = currentPage === 'portalPatient' || currentPage === 'portalPsychologist';

  const NavButton: React.FC<{ target: Page; label: string; primary?: boolean; outline?: boolean }> = ({ target, label, primary, outline }) => {
    const baseClasses = "font-medium transition cursor-pointer";
    let specificClasses = "text-gray-600 hover:text-primary";
    
    if (primary) {
      specificClasses = "px-4 py-2 bg-primary text-white rounded-md hover:bg-teal-700 shadow-sm";
    } else if (outline) {
      specificClasses = "px-4 py-2 bg-white border border-primary text-primary rounded-md hover:bg-gray-50";
    }

    return (
      <button onClick={() => navigate(target)} className={`${baseClasses} ${specificClasses}`}>
        {label}
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${isPortal ? 'w-full' : 'max-w-7xl'}`}>
          <div className="flex justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <button onClick={() => navigate('home')} className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                  P
                </div>
                <span className="text-xl font-bold text-gray-900 tracking-tight">PsiAgenda</span>
              </button>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-6">
              {!currentUser && !isPortal && (
                <>
                  <NavButton target="findPsychologist" label="Encontrar Psicóloga" />
                  <NavButton target="loginPsychologist" label="Sou Psicólogo" />
                  <NavButton target="loginPatient" label="Sou Paciente" outline />
                  <NavButton target="signupPsychologist" label="Criar Conta Profissional" primary />
                </>
              )}

              {currentUser && (
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-600">
                    Olá, <span className="font-semibold">{currentUser.name}</span>
                  </span>
                  
                  {currentUser.role === UserRole.PSYCHOLOGIST && !isPortal && (
                     <button onClick={() => navigate('portalPsychologist')} className="text-sm font-medium text-primary hover:underline">
                        Meu Portal
                     </button>
                  )}
                  {currentUser.role === UserRole.PATIENT && !isPortal && (
                     <button onClick={() => navigate('portalPatient')} className="text-sm font-medium text-primary hover:underline">
                        Meu Portal
                     </button>
                  )}

                  <button 
                    onClick={handleLogout}
                    className="p-2 text-gray-400 hover:text-red-500 transition"
                    title="Sair"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-500 hover:text-gray-700 focus:outline-none"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 py-2">
            <div className="px-4 space-y-2 flex flex-col items-start">
               {!currentUser && (
                <>
                  <button onClick={() => { navigate('findPsychologist'); setIsMenuOpen(false); }} className="block py-2 text-gray-700 font-medium">Encontrar Psicóloga</button>
                  <button onClick={() => { navigate('loginPsychologist'); setIsMenuOpen(false); }} className="block py-2 text-gray-700 font-medium">Sou Psicólogo</button>
                  <button onClick={() => { navigate('loginPatient'); setIsMenuOpen(false); }} className="block py-2 text-primary font-medium">Login Paciente</button>
                  <button onClick={() => { navigate('signupPsychologist'); setIsMenuOpen(false); }} className="block py-2 text-primary font-bold">Criar Conta Profissional</button>
                </>
              )}
              {currentUser && (
                <>
                  {currentUser.role === UserRole.PSYCHOLOGIST && (
                     <button onClick={() => { navigate('portalPsychologist'); setIsMenuOpen(false); }} className="block py-2 text-primary font-medium">Meu Portal</button>
                  )}
                  {currentUser.role === UserRole.PATIENT && (
                     <button onClick={() => { navigate('portalPatient'); setIsMenuOpen(false); }} className="block py-2 text-primary font-medium">Meu Portal</button>
                  )}
                  <button onClick={handleLogout} className="block w-full text-left py-2 text-red-500 font-medium">
                    Sair
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <main className={`flex-grow ${isPortal ? 'h-[calc(100vh-64px)] overflow-hidden' : ''}`}>
        {children}
      </main>

      {!isPortal && (
        <footer className="bg-secondary text-slate-300 py-10 mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-white font-bold text-lg mb-4">PsiAgenda</h3>
              <p className="text-sm text-slate-400">
                Transformando a gestão de consultórios e conectando vidas.
                <br />
                SaaS Multi-tenant para Psicólogos.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Links Úteis</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => navigate('findPsychologist')} className="hover:text-primary">Encontrar Psicóloga</button></li>
                <li><button onClick={() => navigate('loginPsychologist')} className="hover:text-primary">Área do Profissional</button></li>
                <li><button onClick={() => navigate('loginPatient')} className="hover:text-primary">Área do Paciente</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><button className="hover:text-primary">Termos de Uso</button></li>
                <li><button className="hover:text-primary">Privacidade</button></li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-8 border-t border-slate-800 text-xs text-center text-slate-500">
            © {new Date().getFullYear()} PsiAgenda SaaS. Todos os direitos reservados.
          </div>
        </footer>
      )}
    </div>
  );
};
