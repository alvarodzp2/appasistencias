import {
  IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonLabel, IonSpinner, IonRefresher, IonRefresherContent,
  IonSearchbar, IonSelect, IonSelectOption, IonToggle, IonGrid, IonRow, IonCol,
  IonBadge, useIonToast
} from "@ionic/react";
import { useEffect, useMemo, useState } from "react";
import { fetchExamen, UserRecord } from "../services/api";
import { useHistory } from "react-router-dom";
import { norm, mailDomain } from "../utils/format";

type OrderKey = "lastnames" | "names" | "user";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState<UserRecord[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Filtros
  const [q, setQ] = useState("");
  const [domain, setDomain] = useState("");
  const [onlyComplete, setOnlyComplete] = useState(false);
  const [order, setOrder] = useState<OrderKey>("lastnames");

  const [toast] = useIonToast();
  const history = useHistory();

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchExamen();
      setRows(Array.isArray(data) ? data : []);
    } catch (e: any) {
      setError(e?.message || "Error al cargar API");
      toast({ message: "No se pudo cargar la API (en web puede ser CORS).", duration: 2500, color: "danger" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const domains = useMemo(() => {
    const s = new Set<string>();
    rows.forEach(r => { const d = mailDomain(r.mail); if (d) s.add(d); });
    return Array.from(s).sort();
  }, [rows]);

  const filtered = useMemo(() => {
    let arr = [...rows];

    if (onlyComplete) arr = arr.filter(r => r.id && r.lastnames && r.names && r.mail && r.user);
    if (domain)       arr = arr.filter(r => mailDomain(r.mail) === domain);

    if (q.trim()) {
      const s = norm(q);
      arr = arr.filter(r =>
        norm(r.record).includes(s) ||
        norm(r.id).includes(s) ||
        norm(r.lastnames).includes(s) ||
        norm(r.names).includes(s) ||
        norm(r.mail).includes(s) ||
        norm(r.phone).includes(s) ||
        norm(r.user).includes(s)
      );
    }

    arr.sort((a, b) => norm(a[order]).localeCompare(norm(b[order])));
    return arr;
  }, [rows, q, domain, onlyComplete, order]);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Directorio PUCE (API)</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonRefresher slot="fixed" onIonRefresh={async (e) => { await load(); e.detail.complete(); }}>
          <IonRefresherContent />
        </IonRefresher>

        {loading && <div className="ion-padding"><IonSpinner /> Cargando…</div>}
        {error && <div className="ion-padding">Error: {error}</div>}

        {!loading && (
          <>
            {/* Filtros */}
            <IonGrid className="ion-padding">
              <IonRow>
                <IonCol size="12" sizeMd="6">
                  <IonSearchbar
                    value={q}
                    onIonInput={(e) => setQ(e.detail.value!)}
                    placeholder="Buscar por nombre, apellido, usuario, correo, teléfono…"
                  />
                </IonCol>
                <IonCol size="12" sizeMd="3">
                  <IonSelect label="Dominio" value={domain} onIonChange={(e) => setDomain(e.detail.value)}>
                    <IonSelectOption value="">Todos los dominios</IonSelectOption>
                    {domains.map(d => <IonSelectOption key={d} value={d}>{d}</IonSelectOption>)}
                  </IonSelect>
                </IonCol>
                <IonCol size="12" sizeMd="3">
                  <IonSelect label="Ordenar por" value={order} onIonChange={(e) => setOrder(e.detail.value)}>
                    <IonSelectOption value="lastnames">Apellidos</IonSelectOption>
                    <IonSelectOption value="names">Nombres</IonSelectOption>
                    <IonSelectOption value="user">Usuario</IonSelectOption>
                  </IonSelect>
                </IonCol>
              </IonRow>

              <IonRow className="ion-align-items-center">
                <IonCol size="6" sizeMd="3">
                  <IonToggle checked={onlyComplete} onIonChange={(e) => setOnlyComplete(e.detail.checked)}>
                    Solo registros completos
                  </IonToggle>
                </IonCol>
                <IonCol size="6" sizeMd="3" className="ion-text-right">
                  <IonBadge color="primary">{filtered.length} resultado(s)</IonBadge>
                </IonCol>
              </IonRow>
            </IonGrid>

            {/* Lista */}
            {filtered.length === 0 ? (
              <div className="ion-text-center ion-padding">Sin resultados. Ajusta los filtros.</div>
            ) : (
              <IonList>
                {filtered.map((r, idx) => (
                  <IonItem
                    key={idx}
                    button
                    detail
                    onClick={() => history.push(`/detalle/${encodeURIComponent(r.record)}`, { row: r })}
                  >
                    <IonLabel>
                      <h2>{r.lastnames || "(Sin apellidos)"} — {r.names || "(Sin nombres)"}</h2>
                      <p>{r.user} · {r.mail} · {r.phone}</p>
                    </IonLabel>
                  </IonItem>
                ))}
              </IonList>
            )}
          </>
        )}
      </IonContent>
    </IonPage>
  );
}
