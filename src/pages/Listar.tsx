import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonButtons,
  IonGrid,
  IonRow,
  IonCol,
  useIonToast
} from "@ionic/react";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

type UserData = {
  record: string;
  id: string;
  lastnames: string;
  names: string;
  mail: string;
  phone: string;
  user: string;
};

export default function Listar() {
  const { logout } = useAuth();
  const [users, setUsers] = useState<UserData[]>([]);
  const [search, setSearch] = useState("");
  const [toast] = useIonToast();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("https://puce.estudioika.com/api/examen.php");
        if (!res.ok) throw new Error("Error al obtener los datos");
        const data: UserData[] = await res.json();
        setUsers(data);
      } catch (error: any) {
        toast({ message: error.message || "Error al cargar usuarios", duration: 2000, color: "danger" });
      }
    };
    fetchUsers();
  }, [toast]);

  const filteredUsers = users.filter(u =>
    u.names.toLowerCase().includes(search.toLowerCase()) ||
    u.user.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Listar Usuarios</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={() => logout()}>Salir</IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel position="floating">Buscar por nombre o usuario</IonLabel>
          <IonInput value={search} onIonChange={e => setSearch(e.detail.value!)} />
        </IonItem>

        <IonGrid>
          <IonRow>
            <IonCol><b>Record</b></IonCol>
            <IonCol><b>ID</b></IonCol>
            <IonCol><b>Apellidos</b></IonCol>
            <IonCol><b>Nombres</b></IonCol>
            <IonCol><b>Mail</b></IonCol>
            <IonCol><b>Teléfono</b></IonCol>
            <IonCol><b>Usuario</b></IonCol>
          </IonRow>

          {filteredUsers.map((u, i) => (
            <IonRow key={i} style={{ background: i % 2 === 0 ? "#f1f1f1" : "white" }}>
              <IonCol>{u.record}</IonCol>
              <IonCol>{u.id}</IonCol>
              <IonCol>{u.lastnames}</IonCol>
              <IonCol>{u.names}</IonCol>
              <IonCol>{u.mail}</IonCol>
              <IonCol>{u.phone}</IonCol>
              <IonCol>{u.user}</IonCol>
            </IonRow>
          ))}

          {filteredUsers.length === 0 && (
            <IonRow>
              <IonCol>
                <div style={{ textAlign: "center", padding: "10px" }}>
                  No se encontraron resultados
                </div>
              </IonCol>
            </IonRow>
          )}
        </IonGrid>
      </IonContent>
    </IonPage>
  );
}
