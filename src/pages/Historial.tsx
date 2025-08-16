import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonGrid,
  IonRow,
  IonCol,
  IonButton,
  IonButtons,
  IonBadge,
  IonIcon
} from "@ionic/react";
import { moon, sunny } from "ionicons/icons";
import { useAuth } from "../context/AuthContext";
import { loadAllAttendance, loadAttendance } from "../services/storage";
import type { Attendance } from "../services/types";
import { diaSemanaES } from "../utils/time";
import { useHistory } from "react-router-dom";
import { useState } from "react";

type Row = Attendance & { userKey?: string };

export default function Historial() {
  const { user, logout, isAdmin } = useAuth();
  const history = useHistory();
  const uid = user?.id || "";

  const base: Row[] = isAdmin ? loadAllAttendance() : loadAttendance(uid);

  // Conteos
  const total = base.length;
  const puntuales = base.filter((r) => r.estado === "Puntual").length;
  const atrasos = base.filter((r) => r.estado === "Atraso").length;


  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
          </IonButtons>

          <IonTitle>
            {isAdmin ? "Historial — Admin" : "Historial de asistencias"}
          </IonTitle>

          <IonButtons slot="end">
            <IonButton onClick={() => history.push("/asistencia")}>
              Asistencia
            </IonButton>
            <IonButton
              onClick={() => {
                logout();
                history.replace("/login");
              }}
            >
              Salir
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonGrid>
          <IonRow className="ion-align-items-center">
            <IonCol size="12" className="ion-text-right">
              <IonBadge color="primary">{total} registro(s)</IonBadge>
              <IonBadge color="success" className="ion-margin-start">
                Puntuales: {puntuales}
              </IonBadge>
              <IonBadge color="danger" className="ion-margin-start">
                Atrasos: {atrasos}
              </IonBadge>
            </IonCol>
          </IonRow>
        </IonGrid>

        {/* Tabla simple responsive */}
        <div style={{ overflowX: "auto" }}>
          <table
            className="ion-padding"
            style={{ width: "100%", borderCollapse: "collapse" }}
          >
            <thead>
              <tr
                style={{
                  textAlign: "left",
                  borderBottom: "1px solid #e5e5e5"
                }}
              >
                {isAdmin && <th style={{ padding: "8px" }}>Usuario</th>}
                <th style={{ padding: "8px" }}>Día</th>
                <th style={{ padding: "8px" }}>Fecha</th>
                <th style={{ padding: "8px" }}>Hora de Registro</th>
                <th style={{ padding: "8px" }}>Hora de Entrada</th>
                <th style={{ padding: "8px" }}>Novedad</th>
              </tr>
            </thead>
            <tbody>
              {base.length === 0 ? (
                <tr>
                  <td style={{ padding: "12px" }} colSpan={isAdmin ? 6 : 5}>
                    Sin resultados
                  </td>
                </tr>
              ) : (
                base.map((r, i) => {
                  const esAtraso = r.estado === "Atraso";
                  return (
                    <tr
                      key={i}
                      style={{
                        background: esAtraso ? "#ffd6d6" : "#e7ffe7"
                      }}
                    >
                      {isAdmin && (
                        <td style={{ padding: "8px" }}>
                          {r.usuario || r.userId || "-"}
                        </td>
                      )}
                      <td style={{ padding: "8px" }}>
                        {diaSemanaES(r.fecha)}
                      </td>
                      <td style={{ padding: "8px" }}>{r.fecha}</td>
                      <td style={{ padding: "8px" }}>{r.horaRegistro}</td>
                      <td style={{ padding: "8px" }}>{r.horaEntrada}</td>
                      <td style={{ padding: "8px" }}>{r.novedad}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </IonContent>
    </IonPage>
  );
}
