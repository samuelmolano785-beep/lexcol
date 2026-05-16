import { useState, useEffect } from "react";
import { ViewState, User } from "./types";
import LoginView from "./views/LoginView";
import Layout from "./components/Layout";
import AsesorView from "./views/AsesorView";
import SentenciasView from "./views/SentenciasView";
import JuezasView from "./views/JuezasView";
import ConstitucionView from "./views/ConstitucionView";
import AjustesView from "./views/AjustesView";
import AlertasView from "./views/AlertasView";
import AbogadosListView from "./views/AbogadosListView";
import DetectorContradiccionesView from "./views/DetectorContradiccionesView";
import DerechosView from "./views/DerechosView";
import CasosView from "./views/CasosView";

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>(() => {
    const saved = sessionStorage.getItem("currentView");
    return (saved as ViewState) || "login";
  });
  const [user, setUser] = useState<User | null>(() => {
    const saved = sessionStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    sessionStorage.setItem("currentView", currentView);
  }, [currentView]);

  useEffect(() => {
    if (user) {
      sessionStorage.setItem("user", JSON.stringify(user));
    } else {
      sessionStorage.removeItem("user");
    }
  }, [user]);

  const handleLogin = (loggedUser: User) => {
    setUser(loggedUser);
    if (loggedUser.role === "ciudadano") {
      setCurrentView("abogados_list");
    } else if (loggedUser.role === "abogado") {
      setCurrentView("sentencias");
    } else {
      setCurrentView("casos");
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView("login");
  };

  const handleUpdateProfile = (updatedData: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updatedData });
    }
  };

  if (currentView === "login" || !user) {
    return <LoginView onLogin={handleLogin} />;
  }

  return (
    <Layout
      currentView={currentView}
      setCurrentView={setCurrentView}
      user={user}
      onLogout={handleLogout}
    >
      {currentView === "casos" && <CasosView user={user} />}
      {currentView === "asesor" && <AsesorView />}
      {currentView === "abogados_list" && <AbogadosListView />}
      {currentView === "derechos" && (
        <DerechosView setCurrentView={setCurrentView} />
      )}
      {currentView === "detector" && <DetectorContradiccionesView />}
      {currentView === "sentencias" && <SentenciasView user={user} />}
      {currentView === "juezas" && <JuezasView />}
      {currentView === "constitucion" && <ConstitucionView />}
      {currentView === "alertas" && <AlertasView user={user} />}
      {currentView === "ajustes" && (
        <AjustesView user={user} onUpdateProfile={handleUpdateProfile} />
      )}
    </Layout>
  );
}
