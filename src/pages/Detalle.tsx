import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent
} from "@ionic/react";
import { useLocation, useParams } from "react-router-dom";

export default function Detalle() {
  const { record } = useParams<{ record: string }>();
  const location = useLocation() as { state?: { row?: any } };
  const row = location.state?.row;

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar><IonTitle>Detalle</IonTitle></IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        {!row ? (
          <p>No se recibió el objeto completo. Record: {record}</p>
        ) : (
          <IonCard>
            <IonCardHeader>
              <IonCardTitle>{row.lastnames} — {row.names}</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <pre style={{ whiteSpace: "pre-wrap", wordBreak: "break-word", margin: 0 }}>
                {JSON.stringify(row, null, 2)}
              </pre>
            </IonCardContent>
          </IonCard>
        )}
      </IonContent>
    </IonPage>
  );
}
