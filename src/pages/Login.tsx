import {
  IonPage,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  useIonToast
} from "@ionic/react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useHistory } from "react-router-dom";
import logo from "./logo.png";

export default function Login() {
  const [username, setUsername] = useState("");
  const [cedula, setCedula] = useState("");
  const [toast] = useIonToast();
  const { login } = useAuth();
  const history = useHistory();

  const onSubmit = async () => {
    try {
      await login(username, cedula);
      history.replace("/asistencia");
    } catch (err: any) {
      toast({
        message: err?.message || "No se pudo iniciar sesión",
        color: "danger",
        duration: 2000
      });
    }
  };

  return (
    <IonPage>
      <IonContent fullscreen>
        {/* Contenedor centrado */}
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "center",
            padding: 16,
            paddingTop: "12vh",
            boxSizing: "border-box"
          }}
        >
          {/* Card del formulario */}
          <div
            style={{
              width: "100%",
              maxWidth: 380,
              background: "#ffffff",
              borderRadius: 18,
              boxShadow: "0 10px 28px rgba(0,0,0,0.12)",
              padding: "28px 20px"
            }}
          >
            {/* Logo */}
            <img
              src={logo}
              alt="logo"
              style={{
                display: "block",
                margin: "0 auto 24px",
                width: 170,
                height: "auto"
              }}
            />

            <h2
              style={{
                textAlign: "center",
                marginBottom: 18,
                fontSize: 22
              }}
            >
              Inicio de sesión
            </h2>

            {/* Usuario */}
            <IonItem style={{ marginBottom: 12 }}>
              <IonLabel position="floating">Usuario</IonLabel>
              <IonInput
                value={username}
                onIonChange={(e) =>
                  setUsername((e.detail.value || "").trim())
                }
                required
              />
            </IonItem>

            {/* Contraseña (solo números) */}
            <IonItem lines="none" style={{ marginBottom: 16 }}>
              <IonLabel position="floating">Contraseña</IonLabel>
              <IonInput
                type="number" // teclado numérico
                inputmode="numeric"
                value={cedula}
                placeholder="Ingrese su cédula"
                onIonInput={(e) => {
                  const value = e.detail.value || "";
                  // elimina letras y deja solo números
                  setCedula(value.replace(/\D/g, ""));
                }}
                clearInput
                required
              />
            </IonItem>

            {/* Botones */}
            <div style={{ marginTop: 6 }}>
              <IonButton
                expand="block"
                onClick={onSubmit}
                style={{ height: 50, borderRadius: 12, fontSize: 16 }}
              >
                Ingresar
              </IonButton>

              <IonButton
                expand="block"
                fill="clear"
                routerLink="/registro"
                color="medium"
                style={{ marginTop: 8, height: 48, borderRadius: 12 }}
              >
                Registrarse
              </IonButton>
            </div>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
}
