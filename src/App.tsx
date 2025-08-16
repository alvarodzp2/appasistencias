import {
  IonApp,
  IonRouterOutlet,
  IonFab,
  IonFabButton,
  IonIcon,
  IonMenu,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
} from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";
import { Route, Redirect, Switch, useHistory } from "react-router-dom";
import { moon, sunny } from "ionicons/icons";
import { useState, useEffect } from "react";

import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Asistencia from "./pages/Asistencia";
import Historial from "./pages/Historial";
import Listar from "./pages/Listar";
import Registro from "./pages/Registro";
import { AuthProvider, useAuth } from "./context/AuthContext";

function Routes() {
  const { user, logout } = useAuth();
  const history = useHistory();

  const handleLogout = () => {
    logout();
    history.push("/login");
  };

  return (
    <>
      {user && (
        <IonMenu contentId="main-content">
          <IonHeader>
            <IonToolbar color="primary">
              <IonTitle>Menú</IonTitle>
            </IonToolbar>
          </IonHeader>
          <IonContent>
            <IonList>
              <IonItem routerLink="/asistencia">
                <IonLabel>Asistencia</IonLabel>
              </IonItem>
              <IonItem routerLink="/historial">
                <IonLabel>Historial</IonLabel>
              </IonItem>
              <IonItem routerLink="/listar">
                <IonLabel>Listar Usuarios</IonLabel>
              </IonItem>
              <IonItem button onClick={handleLogout}>
                <IonLabel>Salir</IonLabel>
              </IonItem>
            </IonList>
          </IonContent>
        </IonMenu>
      )}

      <IonRouterOutlet id="main-content">
        <Switch>
          <Route exact path="/login" component={Login} />
          <Route exact path="/registro" component={Registro} />
          <ProtectedRoute exact path="/asistencia" component={Asistencia} />
          <ProtectedRoute exact path="/historial" component={Historial} />
          <ProtectedRoute exact path="/listar" component={Listar} />
          <Route exact path="/">
            <Redirect to={user ? "/asistencia" : "/login"} />
          </Route>
        </Switch>
      </IonRouterOutlet>
    </>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Cargar preferencia al iniciar o detectar sistema
  useEffect(() => {
    const saved = localStorage.getItem("darkMode");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = saved ? saved === "true" : prefersDark;
    setDarkMode(initial);

    document.documentElement.classList.toggle("dark", initial);
  }, []);

  // Aplicar/remover clase "dark" y guardar preferencia
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("darkMode", darkMode.toString());
  }, [darkMode]);

  return (
    <IonApp>
      <AuthProvider>
        <IonReactRouter>
          <Routes />
          {/* Botón flotante para cambiar el modo */}
          <IonFab vertical="bottom" horizontal="end" slot="fixed" style={{ margin: 20 }}>
            <IonFabButton onClick={() => setDarkMode(!darkMode)}>
              <IonIcon icon={darkMode ? sunny : moon} />
            </IonFabButton>
          </IonFab>
        </IonReactRouter>
      </AuthProvider>
    </IonApp>
  );
}
