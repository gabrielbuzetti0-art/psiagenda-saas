
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { LoginPatient } from './pages/LoginPatient';
import { LoginPsychologist } from './pages/LoginPsychologist';
import { FindPsychologist } from './pages/FindPsychologist';
import { PsychologistProfile } from './pages/PsychologistProfile';
import { BookingWizard } from './pages/BookingWizard';
import { SaaSSignup } from './pages/SaaSSignup';
import { PortalPatient } from './pages/PortalPatient';
import { PortalPsychologist } from './pages/PortalPsychologist';
import { StoreProvider, useStore } from './services/mockStore';
import { UserRole, Page } from './types';

// Protected Route Logic
const ProtectedContent: React.FC<{ 
  children: React.ReactNode, 
  role: UserRole, 
  navigate: (page: Page) => void 
}> = ({ children, role, navigate }) => {
  const { currentUser } = useStore();
  
  // Effect to handle redirect if not logged in
  React.useEffect(() => {
    if (!currentUser) {
      navigate(role === UserRole.PSYCHOLOGIST ? 'loginPsychologist' : 'loginPatient');
    } else if (currentUser.role !== role) {
      navigate('home');
    }
  }, [currentUser, role, navigate]);

  if (!currentUser || currentUser.role !== role) {
    return null; 
  }

  return <>{children}</>;
};

const AppContent = () => {
  const [page, setPage] = useState<Page>('home');
  const [params, setParams] = useState<Record<string, string>>({});

  const navigate = (nextPage: Page, newParams?: Record<string, string>) => {
    window.scrollTo(0,0);
    setPage(nextPage);
    if (newParams) {
      setParams(newParams);
    } else {
      setParams({});
    }
  };

  return (
    <Layout navigate={navigate} currentPage={page}>
      {page === 'home' && <Home navigate={navigate} />}
      
      {page === 'loginPatient' && <LoginPatient navigate={navigate} />}
      
      {page === 'loginPsychologist' && <LoginPsychologist navigate={navigate} />}
      
      {page === 'signupPsychologist' && <SaaSSignup navigate={navigate} />}
      
      {page === 'findPsychologist' && <FindPsychologist navigate={navigate} />}
      
      {page === 'psychologistProfile' && <PsychologistProfile navigate={navigate} params={params} />}
      
      {page === 'booking' && <BookingWizard navigate={navigate} params={params} />}

      {/* Protected Routes */}
      {page === 'portalPatient' && (
        <ProtectedContent role={UserRole.PATIENT} navigate={navigate}>
          <PortalPatient navigate={navigate} />
        </ProtectedContent>
      )}

      {page === 'portalPsychologist' && (
        <ProtectedContent role={UserRole.PSYCHOLOGIST} navigate={navigate}>
          <PortalPsychologist navigate={navigate} />
        </ProtectedContent>
      )}
    </Layout>
  );
};

function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}

export default App;
