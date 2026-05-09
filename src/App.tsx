import { useState } from 'react';
import { ViewState, User } from './types';
import LoginView from './views/LoginView';
import Layout from './components/Layout';
import AsesorView from './views/AsesorView';
import SentenciasView from './views/SentenciasView';
import JuezasView from './views/JuezasView';
import ConstitucionView from './views/ConstitucionView';
import AjustesView from './views/AjustesView';
import AlertasView from './views/AlertasView';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('login');
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (loggedUser: User) => {
    setUser(loggedUser);
    setCurrentView('asesor');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('login');
  };

  const handleUpdateProfile = (updatedData: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updatedData });
    }
  };

  if (currentView === 'login' || !user) {
    return <LoginView onLogin={handleLogin} />;
  }

  return (
    <Layout 
      currentView={currentView} 
      setCurrentView={setCurrentView} 
      user={user}
      onLogout={handleLogout}
    >
      {currentView === 'asesor' && <AsesorView />}
      {currentView === 'sentencias' && <SentenciasView />}
      {currentView === 'juezas' && <JuezasView />}
      {currentView === 'constitucion' && <ConstitucionView />}
      {currentView === 'alertas' && <AlertasView />}
      {currentView === 'ajustes' && <AjustesView user={user} onUpdateProfile={handleUpdateProfile} />}
    </Layout>
  );
}
