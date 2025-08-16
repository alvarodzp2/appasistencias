import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonItem, IonLabel, IonInput, IonButton, IonBadge, IonText,
  IonButtons, useIonToast
} from "@ionic/react";
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useHistory } from "react-router-dom";
import { loadAttendance, saveAttendance } from "../services/storage";
import type { Attendance } from "../services/types";

function pickTwo(len: number) {
  const a = Math.floor(Math.random() * len) + 1;
  let b = Math.floor(Math.random() * len) + 1;
  while (b === a) b = Math.floor(Math.random() * len) + 1;
  return [a, b].sort((x, y) => x - y);
}

export default function Asistencia() {
  const { user, logout } = useAuth();
  const history = useHistory();
  const [toast] = useIonToast();

  // --- Estados para verificación de cédula ---
  const [idx, setIdx] = useState<[number, number]>([1, 2]);
  const [d1, setD1] = useState("");
  const [d2, setD2] = useState("");
  const [verificado, setVerificado] = useState(false);

  const cedula = useMemo(() => (user?.id || "").trim(), [user]);

  useEffect(() => {
    if (!user) return;
    const len = Math.min(10, cedula.length || 10);
    setIdx(pickTwo(len) as [number, number]);
  }, [user, cedula]);

  const validarCedula = () => {
    if (!user) return;
    const c = cedula;
    const ok1 = c[idx[0] - 1] === d1;
    const ok2 = c[idx[1] - 1] === d2;
    if (ok1 && ok2) {
      setVerificado(true);
    } else {
      toast({ message: "Dígitos incorrectos", duration: 2000, color: "danger" });
    }
  };

  // --- Funciones para asistencia ---
  const uid = user?.id || "";
const getEstado = (fecha: Date) => {
  const totalMin = fecha.getHours() * 60 + fecha.getMinutes();

  // Rango puntual de la mañana: 08:00 a 08:15
  const mañanaInicio = 8 * 60;
  const mañanaFin = 8 * 60 + 15;

  // Rango puntual de la tarde: 17:00 a 17:15
  const tardeInicio = 17 * 60;
  const tardeFin = 17 * 60 + 15;

  if ((totalMin >= mañanaInicio && totalMin <= mañanaFin) ||
      (totalMin >= tardeInicio && totalMin <= tardeFin)) {
    return "Puntual";
  }

  return "Atraso";
};


const registrar = async () => {
  if (!user) return;

  const now = new Date();
  const fecha = now.toISOString().slice(0, 10);
  const horaRegistro = now.toTimeString().slice(0, 8);
  const estadoValor = getEstado(now);
  const novedad = estadoValor;

  // Cargar historial local
  const list: Attendance[] = loadAttendance(user.record);

  // Insertar nueva asistencia al inicio
  list.unshift({
    fecha,
    horaRegistro,
    horaEntrada: estadoValor === "Puntual" && now.getHours() < 12 ? "08:00" : "17:00",
    estado: estadoValor,
    novedad,
    usuario: `${user.lastnames} ${user.names}`,
    userId: user.record,
  });

  // Guardar en localStorage
  saveAttendance(user.record, list);

  toast({
    message: `Asistencia registrada: ${estadoValor}`,
    duration: 2000,
    color: estadoValor === "Puntual" ? "success" : "danger",
  });

  history.push("/historial");
};

  if (!user) return null;

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
  <IonTitle>
    {verificado ? "Registrar asistencia" : "Verificación adicional"}
  </IonTitle>
  {verificado && (
    <IonButtons slot="end">
      <IonButton onClick={() => history.push("/historial")}>Historial</IonButton>
      <IonButton onClick={() => history.push("/listar")}>Listar Usuarios</IonButton>
      <IonButton onClick={() => { logout(); history.replace("/login"); }}>Salir</IonButton>
    </IonButtons>
  )}
</IonToolbar>

      </IonHeader>

      <IonContent className="ion-padding" fullscreen>
        {!verificado ? (
          <>
            <p>
              Hola <b>{user.names}</b>. Ingresa los dígitos solicitados de tu
              cédula.
            </p>
            <IonItem>
              <IonLabel position="floating">Dígito #{idx[0]}</IonLabel>
              <IonInput
                value={d1}
                onIonChange={(e) => setD1((e.detail.value || "").trim())}
                maxlength={1}
              />
            </IonItem>
            <IonItem>
              <IonLabel position="floating">Dígito #{idx[1]}</IonLabel>
              <IonInput
                value={d2}
                onIonChange={(e) => setD2((e.detail.value || "").trim())}
                maxlength={1}
              />
            </IonItem>
            <IonButton expand="block" className="ion-margin-top" onClick={validarCedula}>
              Continuar
            </IonButton>
          </>
        ) : (
          <div className="glass-card">
            <p style={{ textAlign: "center", marginTop: 0 }}>
              <b>{user.lastnames} {user.names}</b>
            </p>
            <div className="ion-margin-top" style={{ textAlign: "center" }}>
              Estado actual:&nbsp;
              <IonBadge color={getEstado(new Date()) === "Puntual" ? "success" : "danger"}>
                {getEstado(new Date())}
              </IonBadge>
              <IonText color="medium">
                <small className="ion-padding-start">
                  Puntual: hasta 15 min después de las 08:00 o 17:00.
                </small>
              </IonText>
            </div>
            <div className="form-actions ion-margin-top">
              <IonButton expand="block" onClick={registrar}>
                Registrar ahora
              </IonButton>
              <IonButton expand="block" fill="outline" onClick={() => history.push("/historial")}>
                Ver historial
              </IonButton>
            </div>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
}
